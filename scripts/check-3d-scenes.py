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


def geometry(paths, objects):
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
            if -1.5 <= p.x <= 2.6 and -1.9 <= p.y <= 1.9:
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
            if gap < 0.16 + 0.01:  # include both half-interval errors
                failures.append(f'{key}/{other} gap {gap:.4f} at {pts[i]}')
    print(f'Peak wire surface {peak:.4f}, minimum sampled wire separation {minimum:.4f}')
    assert peak <= 2.8 and not failures, failures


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


def check(model):
    assert model == 'uno-bell', model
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
for name in (sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['uno-bell']):
    try:
        check(name)
    except Exception:
        print('FAIL', name)
        raise
    print('PASS', name)
