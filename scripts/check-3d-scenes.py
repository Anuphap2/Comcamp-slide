"""Inspect the exported teaching scene in a clean process.
blender -b --factory-startup --python-exit-code 1 --python scripts/check-3d-scenes.py -- uno-bell
"""
import json
import math
import re
import struct
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'src' / 'board3d'
BELL = dict(LINK_GND='GND2', LCD_GND='RN_LCD', LCD_VCC='5V', LCD_SDA='A4', LCD_SCL='A5',
            BTN1_A='D2', BTN1_B='RN_BTN1', BTN2_A='D3', BTN2_B='RN_BTN2',
            BZ_P='D8', BZ_N='RN_BZ', LEDG_A='D5', LEDG_K='RN_LEDG', LEDR_A='A2', LEDR_K='RN_LEDR')
# Independent baseline, including every rail pin in the original scenePins block.
OLD = set('BTN1_A BTN1_B BTN2_A BTN2_B BZ_N BZ_P LCD_GND LCD_SCL LCD_SDA LCD_VCC LEDG_A LEDG_K '
          'LEDR_A LEDR_K LINK_GND RN_BTN1 RN_BTN2 RN_BZ RN_LCD RN_LEDG RN_LEDR'.split())
HOLES = dict(BTN1_A='a12', BTN1_B='j14', BTN2_A='a20', BTN2_B='j22',
             BZ_P='j27', BZ_N='j30', LEDG_A='j15', LEDG_K='j18', LEDR_A='j11', LEDR_K='j8')


def pins(filename, name):
    text = (SRC / filename).read_text(encoding='utf8').split(f'  {name}: {{')[1].split('\n  },')[0]
    return {k: Vector((x, -z, y)) for k, coords in re.findall(r'^\s*"?(\w+)"?: \[([^\]]+)\]', text, re.M)
            for x, y, z in [json.loads('[' + coords + ']')]}


def vertices(obj):
    transform = obj.matrix_world
    return [transform @ v.co for v in obj.data.vertices]


def tube(obj):
    # Draco reorders vertices. Walk concentric cross sections from an open end
    # using mesh adjacency, independent of vertex indices or bend resolution.
    vs = vertices(obj)
    edges = Counter(e for f in obj.data.polygons for e in f.edge_keys)
    graph = defaultdict(set)
    rim = defaultdict(set)
    for (a, b), count in edges.items():
        graph[a].add(b)
        graph[b].add(a)
        if count == 1:
            rim[a].add(b)
            rim[b].add(a)
    ring = {next(iter(rim))}
    while True:
        bigger = ring.union(*(rim[i] for i in ring))
        if bigger == ring:
            break
        ring = bigger
    size = len(ring)
    seen, points = set(), []
    while ring:
        assert len(ring) == size, (obj.name, 'incomplete section', len(ring), size)
        p = sum((vs[i] for i in ring), Vector()) / size
        assert all(abs((vs[i] - p).length - 0.06) < 0.005 for i in ring), obj.name
        points.append(p)
        seen.update(ring)
        ring = set().union(*(graph[i] for i in ring)) - seen
    assert len(seen) == len(vs) and len(points) > 2, obj.name
    return points


def samples(path):
    yield path[0]
    for a, b in zip(path, path[1:]):
        n = max(1, math.ceil((a - b).length / 0.01))
        for i in range(1, n + 1):
            yield a.lerp(b, i / n)


def geometry(paths, objects, esp=False):
    # Include other plugs, and check even inside the 1.6-unit end allowance.
    vs, faces, owners = [], [], []
    tubes = {k + ' wire' for k in paths}
    for o in objects.values():
        if o.type != 'MESH' or o.name in tubes:
            continue
        start = len(vs)
        vs.extend(vertices(o))
        faces.extend(tuple(start + i for i in f.vertices) for f in o.data.polygons)
        owners.extend([o.name] * len(o.data.polygons))
    tree = BVHTree.FromPolygons(vs, faces, all_triangles=True)
    clouds = {k: list(samples(path)) for k, path in paths.items()}
    peak = max(p.z for k in paths for p in vertices(objects[k + ' wire']))
    failures = []
    for key, points in clouds.items():
        for p in points:
            if not esp and -1.5 <= p.x <= 2.6 and -1.9 <= p.y <= 1.9:
                failures.append(f'{key} above chip at {p}')
                break
            # Half a sampling interval of extra clearance covers the gaps between samples.
            for _, _, i, distance in tree.find_nearest_range(p, 0.065):
                if owners[i] not in (key + ' A plug', key + ' B plug'):
                    failures.append(f'{key} near {owners[i]} at {p}: {distance:.4f}')
                    break
    minimum = math.inf
    for key, points in clouds.items():
        tree = KDTree(len(points))
        for i, p in enumerate(points):
            tree.insert(p, i)
        tree.balance()
        for other, pts in clouds.items():
            if other <= key:
                continue
            gap, i = min((tree.find(p)[2], i) for i, p in enumerate(pts))
            minimum = min(minimum, gap)
            if gap < (0.13 if esp else 0.17):  # include both half-interval errors
                failures.append(f'{key}/{other} gap {gap:.4f} at {pts[i]}')
    print(f'Peak wire surface {peak:.4f}, minimum sampled wire separation {minimum:.4f}')
    assert (esp or peak <= 2.8) and not failures, failures


def check_board(table, objects):
    block = objects['Terminal block']
    center = block.matrix_world.translation
    surface = center.z + block.dimensions.z / 2
    grid = {f'{row}{c}': Vector((center.x + (15.5 - c) * 0.254, center.y + dy, surface))
            for row, dy in zip('abcdefghij', [1.397, 1.143, .889, .635, .381, -.381, -.635, -.889, -1.143, -1.397])
            for c in range(1, 31)}
    grid.update({f'-{j}': Vector((center.x + (j - 14) * .254, center.y - 2.286, surface))
                 for j in range(29) if j not in (5, 11, 17, 23)})
    used, nets = set(), defaultdict(set)

    def occupy(p, terminal, tolerance=.05):
        hole = min(grid, key=lambda h: (grid[h] - p).length)
        assert (grid[hole] - p).length <= tolerance and hole not in used, (terminal, hole, p)
        used.add(hole)
        row, col = hole[0], int(hole[1:])
        # Each switch permanently bridges e to f within each of its two columns.
        node = 'rail-' if row == '-' else (col, row <= 'e' or col in (12, 14, 20, 22))
        nets[node].add(terminal)
        return hole

    for k, expected in HOLES.items():
        assert occupy(table[k], BELL[k] if not BELL[k].startswith('RN') else k) == expected, k
    for k in OLD:
        if k.startswith('RN_') or k == 'LINK_GND':
            assert occupy(table[k], k).startswith('-'), k
    for name, holes in [('Switch leg', 'f12 f14 e12 e14 f20 f22 e20 e22'),
                        ('Buzzer lead', 'g27 g30'), ('LED lead', 'h19 h18 h7 h8'),
                        ('Resistor lead', 'i15 i19 i7 i11')]:
        legs = sorted((o for o in objects if o.name.startswith(name)), key=lambda o: o.name)
        assert len(legs) == len(holes.split()), name
        for o, hole in zip(legs, holes.split()):
            vs = vertices(o)
            z = min(v.z for v in vs)
            assert z < surface < max(v.z for v in vs), o.name
            tip = [v for v in vs if v.z < z + .005]
            p = sum(tip, Vector()) / len(tip)
            p.z = surface
            actual = occupy(p, hole)
            assert actual == hole, (o.name, actual, hole)
    expected = ['D2 e12 f12', 'BTN1_B e14 f14', 'D3 e20 f20', 'BTN2_B e22 f22',
                'D8 g27', 'BZ_N g30', 'D5 i15', 'i19 h19', 'LEDG_K h18', 'A2 i11', 'i7 h7', 'LEDR_K h8',
                'LINK_GND RN_LCD RN_BTN1 RN_BTN2 RN_BZ RN_LEDG RN_LEDR']
    assert {frozenset(g.split()) for g in expected} == set(map(frozenset, nets.values())), nets
    assert sum(o.name.startswith('Resistor body') and '220' in o.active_material.name for o in objects) == 2
    print(f'{len(used)} distinct breadboard contacts, {len(nets)} breadboard nets')


# Original generated keys, independent of the data being checked.
BASELINE = {
    'uno-bell': 'BTN1_A BTN1_B BTN2_A BTN2_B BZ_N BZ_P LCD_GND LCD_SCL LCD_SDA LCD_VCC LEDG_A LEDG_K LEDR_A LEDR_K LINK_GND RN_BTN1 RN_BTN2 RN_BZ RN_LCD RN_LEDG RN_LEDR',
    'uno-rfid': 'BTN1_A BTN1_B BZ_N BZ_P LEDG_A LEDG_K LEDR_A LEDR_K LINK_5V LINK_GND RC_33 RC_GND RC_MISO RC_MOSI RC_RST RC_SCK RC_SDA RN_BZ RN_LEDG RN_LEDR RN_RC RN_SV RP_SV SV_GND SV_SIG SV_VCC',
    'uno-curtain': 'BTN1_A BTN1_B BTN2_A BTN2_B BZ_N BZ_P DHT_G DHT_S DHT_V LDR_A LDR_J LEDG_A LEDG_K LEDR_A LEDR_K LINK_5V LINK_GND R10_B RN_BTN2 RN_BZ RN_DHT RN_LEDG RN_LEDR RN_R10 RN_SV RP_DHT RP_LDR RP_SV SV_GND SV_SIG SV_VCC',
    'uno-security': 'BTN2_A BTN2_B BZ_N BZ_P LEDG_A LEDG_K LEDR_A LEDR_K LINK_5V LINK_GND RN_BTN2 RN_BZ RN_LEDG RN_LEDR RN_SENS RP_SENS SENS_G SENS_S SENS_V',
    'esp-room': '3V3 A0 BB_RN BB_RP D1 D2 D5 D6 DHT_G DHT_S DHT_V GND J_C16 LDR_C12 RGB_B RGB_G RGB_K RGB_R RN_DHT RN_R RN_RGB RP_DHT RP_LDR R_C20',
}


def check_lab(model):
    esp = model == 'esp-room'
    file = ROOT / 'images' / '3d' / (model + '.glb')
    assert file.stat().st_size <= 1100000
    scene = pins('scenePins.js', repr(model))
    assert set(BASELINE[model].split()) <= scene.keys()
    raw = file.read_bytes()
    doc = json.loads(raw[20:20 + struct.unpack_from('<I', raw, 12)[0]])
    assert all('KHR_draco_mesh_compression' in p['extensions'] for m in doc['meshes'] for p in m['primitives'])
    assert doc['images'] and all(i['mimeType'] == 'image/webp' for i in doc['images'])
    table = {**pins('pins3d.js', 'esp' if esp else 'uno'), **scene}
    js = """import { wiring } from './src/companion/content/wiring.js';
    console.log(JSON.stringify(Object.values(wiring).filter(v => v.model === process.argv[1])
      .flatMap(v => v.steps.map(s => [s.end, s.pin3 ?? s.pin, s.kind]))));"""
    links = {}
    static = set()
    for end, pin, kind in json.loads(subprocess.check_output(['node','--input-type=module','-e',js,model],cwd=ROOT)):
        assert not pin or pin in table, pin
        if end:
            assert end in scene, end
            links[end] = pin
            if kind == 'check':
                static.add(end)
    if 'BTN1_A' in static:
        links['BTN1_B'] = 'GND2'
        static.add('BTN1_B')
    if 'LINK_GND' in static:
        links.update(LINK_5V='5V', LEDR_K='RN_LEDR', LEDG_K='RN_LEDG', BZ_N='RN_BZ')
        if 'SV_SIG' in static:
            links.update(SV_GND='RN_SV', SV_VCC='RP_SV')
        if 'BTN2_A' in static:
            static.add('BTN2_B')
            links['BTN2_B'] = 'RN_BTN2'
        static.update(k for k in links if k.startswith(('LED','BZ','SV','LINK')))
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(file),merge_vertices=True)
    objects = {o.name:o for o in bpy.data.objects if o not in before}
    paths, used = {}, []
    for key, dest in links.items():
        material = ('Jumper ' if key in static else 'Wire ') + key
        wire = objects[key + ' wire']
        assert wire.active_material.name == material, material
        paths[key] = tube(wire)
        for side, pin in zip('AB', [dest,key] if esp and dest in ('3V3','GND','D1','D2','D5','D6','A0') else [key,dest]):
            plug = objects[key+' '+side+' plug']
            assert plug.active_material.name == material + ' plug'
            axis = plug.matrix_world.to_3x3().col[2].normalized()
            female = pin.startswith(('DHT_', 'SENS_', 'RC_')) or axis.z < -.99
            seat = plug.matrix_world.translation - axis * (.1 if female else .7)
            expected = table[pin].copy()
            if axis.z < -.99:
                expected.z = .4253
            assert (seat - expected).length < .05, (pin, seat, expected)
            assert all((seat-p).length > .1 for p in used), pin
            used.append(seat)
    assert set(scene) == set(links) | (set(links.values()) & scene.keys()), set(scene)-set(links)-set(links.values())
    if esp:
        feet = [o for o in objects.values() if o.name.startswith('Foam foot')]
        assert len(feet) == 2
        for foot in feet:
            vs = vertices(foot)
            assert abs(min(p.z for p in vs) + .8747) < .001
            assert abs(max(p.z for p in vs) - 1.30) < .001
            assert all(2.1 < abs(p.x) < 2.9 for p in vs)
    # Reserve both legs of each passive component on its terminal strips.
    # A row group is common only within a column. Switch pairs bridge the gap.
    if esp:
        holes = dict(LDR_C12='c12', J_C16='c16', R_C20='c20', RGB_R='d30',
                     RGB_K='d29', RGB_G='d28', RGB_B='d27')
        parts = 'a12 a16 b16 b20 a27 a28 a29 a30'.split()
        expected = dict(LDR_C12='RP_LDR', J_C16='A0', R_C20='RN_R', RGB_R='D1',
                        RGB_K='RN_RGB', RGB_G='D2', RGB_B='D5', BB_RP='3V3', BB_RN='GND')
        cx, cy = 0, -5.65
    else:
        holes = {**HOLES, 'LDR_A':'j1', 'LDR_J':'j3', 'R10_B':'j6'}
        parts = 'g27 g30 h19 h18 i19 i15 h7 h8 i7 i11'.split()
        expected = dict(BELL, LDR_A='RP_LDR', LDR_J='A0', R10_B='RN_R10', LINK_5V='5V',
                        RC_33='3V3', RC_RST='D9', RC_SDA='D10', RC_MOSI='D11', RC_MISO='D12',
                        RC_SCK='D13', SV_SIG='D6', SENS_S='A1')
        if 'LDR_A' in links:
            parts.extend('f1 f3 g3 g6'.split())
        if 'BTN1_A' in links:
            expected.update(BTN1_B='GND2', LINK_GND='GND')
        cx, cy = .6, 6.6
    bridge = set()
    for key, col in [('BTN1_A',12), ('BTN2_A',20)]:
        if key in links:
            bridge.update((col, col+2))
            parts.extend(f'{r}{c}' for r in 'ef' for c in (col, col+2))
    rows = dict(zip('abcdefghij',[1.397,1.143,.889,.635,.381,-.381,-.635,-.889,-1.143,-1.397]))
    nets = defaultdict(set)
    for key, hole in holes.items():
        if key not in links:
            continue
        p = table[key]
        c = int(hole[1:])
        assert abs(p.x-cx-(15.5-c)*.254)<.05 and abs(p.y-cy-rows[hole[0]])<.05, key
        assert hole not in parts
        parts.append(hole)
        nets[c, c in bridge or hole[0] <= 'e'].add(links[key])
    # Check the actual exported feet against the occupied grid, independently of hotspots.
    grid = {hole:Vector((cx + (15.5-int(hole[1:]))*.254, cy + rows[hole[0]]))
            for hole in parts if hole not in holes.values()}
    leads = [o for o in objects.values() if o.name.startswith(
        ('Switch leg', 'Buzzer lead', 'Resistor lead', 'LED lead', 'LDR lead'))]
    for leg in leads:
        vs = vertices(leg)
        low = min(v.z for v in vs)
        tips = [v.xy for v in vs if v.z < low+.005]
        pos = sum(tips, Vector((0,0))) / len(tips)
        match = min(grid, key=lambda k:(pos-grid[k]).length)
        assert (grid.pop(match)-pos).length < .05, (leg.name, pos, match)
    assert not grid, grid
    assert all(len(pins)==1 for pins in nets.values())
    for key, dest in links.items():
        assert dest == expected.get(key, dest), key
    for key, p in scene.items():
        if key.startswith(('RN_', 'RP_', 'LINK_', 'BB_')):
            positive = key.startswith('RP_') or key in ('LINK_5V','BB_RP')
            dy = (2.286 if positive else 2.032) if esp else (-2.032 if positive else -2.286)
            assert abs(p.y-cy-dy)<.05 and min(abs(p.x-cx-j*.254) for j in range(-14,15)
                                                if abs(j) not in (3,9))<.05, key
    print(model,len(scene),'pins',len(paths),'wires',file.stat().st_size,'bytes')
    geometry(paths, objects, esp)


def check(model):
    if model != 'uno-bell':
        return check_lab(model)
    source = ROOT / 'images' / '3d' / (model + '.glb')
    raw = source.read_bytes()
    assert len(raw) <= 1_100_000
    doc = json.loads(raw[20:20 + struct.unpack_from('<I', raw, 12)[0]])
    assert all('KHR_draco_mesh_compression' in p['extensions'] for m in doc['meshes'] for p in m['primitives'])
    assert doc['images'] and all(i['mimeType'] == 'image/webp' for i in doc['images'])
    scene = pins('scenePins.js', repr(model))
    assert OLD <= scene.keys(), OLD - scene.keys()
    table = {**pins('pins3d.js', 'uno'), **scene}
    assert set(BELL) | set(BELL.values()) <= table.keys()
    # Resolve shared JS helpers exactly as the deck does, including the 3D-only override.
    js = """import { wiring } from './src/companion/content/wiring.js';
    const { model, steps } = wiring['bell-wires'];
    console.log(JSON.stringify([model, steps.map(s => [s.end, s.pin3 ?? s.pin])]));"""
    web_model, steps = json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', js], cwd=ROOT))
    assert web_model == model and steps == [[None, None], *map(list, BELL.items())], steps
    initial = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(source), merge_vertices=True)
    objects = bpy.context.scene.objects
    assert {o.name for o in objects if o.name.endswith(' wire') and o.active_material.name.startswith('Wire ')} == {
        key + ' wire' for key in BELL}
    print('16 web steps match the wiring table')
    check_board(table, objects)
    paths, plugs = {}, []
    for key, dest in BELL.items():
        wire = objects[key + ' wire']
        assert wire.active_material.name == 'Wire ' + key
        path = tube(wire)
        exits = []
        for side, pin in [('A', key), ('B', dest)]:
            obj = objects[f'{key} {side} plug']
            assert obj.active_material.name == f'Wire {key} plug'
            female = pin.startswith('LCD_')
            direction = Vector((-1, 0, 0) if female else (0, 0, 1))
            middle = obj.matrix_world.translation
            seat = middle - direction * (0.1 if female else 0.7)
            assert (seat - table[pin]).length <= .05, (pin, seat, table[pin])
            if female:
                metal = objects['I2C pin ' + pin[4:]]
                assert (metal.matrix_world.translation + direction * .55 - seat).length <= .05
            assert all((seat - other).length > .1 for other in plugs), pin
            plugs.append(seat)
            exits.append(middle + direction * .7)
        assert min(max((a - path[0]).length, (b - path[-1]).length) for a, b in (exits, exits[::-1])) < .05, key
        paths[key] = path
    print(f'{len(raw)} bytes, {len(scene)} pins, {len(paths)} wires, {len(plugs)} plug ends')
    geometry(paths, {o.name: o for o in objects if o not in initial})


if not bpy.app.background:
    raise RuntimeError('Use background Blender with --factory-startup')
failed = []
for name in (sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['uno-bell','uno-rfid','uno-curtain','uno-security','esp-room']):
    bpy.ops.wm.read_homefile(use_empty=True)
    try:
        check(name)
    except Exception:
        print('FAIL', name)
        import traceback
        failed.append(name)
        traceback.print_exc()
        continue
    print('PASS', name)

if failed:
    raise RuntimeError(f'Failed scenes: {failed}')
