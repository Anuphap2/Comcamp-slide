"""Rebuild the companion's 3D wiring scenes: images/3d/<scene>.glb and src/board3d/scenePins.js.

    blender -b --factory-startup --python scripts/board3d-scenes.py [-- uno-bell uno-rfid ...]

Parts and helpers come from E:/Blender_save/build_scenes.py; the scene layouts below replace the ones there.

One breadboard is used for LAB 1-4, so a part keeps its holes from one lab to the next:
  D2 button e12-f14 (a12 -> D2, j14 -> GND)     D3 button e20-f22 (a20 -> D3, j22 -> rail -)
  LDR f1-f3 + R 10k g3-g6                       buzzer g27 (+), g30 (-), j27/j30
  green LED h19 (+), h18 (-), R220 i19-i15, j15/j18
  red LED h7 (+), h8 (-), R220 i7-i11, j11/j8
Each Uno hole takes one wire: shared 5V / GND go through the rails.
"Wire <KEY>" materials appear step by step; "Jumper <KEY>" (wired in an earlier lab) always show.
"""
import bpy, json, math, os, sys
from mathutils import Vector

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = r"E:\Blender_save"
PI = math.pi
PINK = (0.72, 0.02, 0.22)  # red-light signals: red itself means power

if not bpy.app.background:
    raise RuntimeError('Run this builder only in factory-startup background Blender')
sys.dont_write_bytecode = True

base = {'__name__': 'base'}
exec(compile(open(os.path.join(PARTS, 'build_scenes.py'), encoding='utf-8').read(), 'build_scenes.py', 'exec'), base)
base['REPO'] = REPO
place, pt, male, uno_hole, esp_socket = (base[k] for k in ('place', 'pt', 'male', 'uno_hole', 'esp_socket'))
UP = Vector((0, 0, 1))


def start(board):
    base['reset']()
    P = base['load_parts']()  # part materials die with the reset
    return P, base['import_board'](board), base['Wiring']()


def export(model, W):
    if hasattr(W, 'runs'):
        separate(W)
    for o in bpy.data.objects:
        o.select_set(o.type == 'MESH')
    out = os.path.join(REPO, 'images', '3d', model + '.glb')
    bpy.ops.export_scene.gltf(filepath=out, use_selection=True, export_draco_mesh_compression_enable=True,
                              export_image_format='WEBP', export_image_quality=82, export_apply=True,
                              export_lights=False, export_cameras=False)
    print('SCENE', model, os.path.getsize(out), len(W.pins))


def rounded(points, radius=0.265):
    """Trim each straight run at its tangent points, then sample circular fillets."""
    points = list(map(Vector, points))
    path = [points[0]]
    for a, b, c in zip(points, points[1:], points[2:]):
        u, v = (b - a).normalized(), (c - b).normalized()
        angle = u.angle(v)
        if angle < 1e-4:
            continue
        trim = radius * math.tan(angle / 2)
        start = b - trim * u
        if (start - path[-1]).dot(u) < -1e-5 or trim > (c - b).length:
            raise ValueError(f'Insufficient bend clearance at {b}')
        inward = u.cross(v).cross(u).normalized()
        count = math.ceil(angle / (PI / 18))
        if (start - path[-1]).length > 1e-5:
            path.append(start)
        for i in range(1, count + 1):
            t = angle * i / count
            path.append(start + radius * (math.sin(t) * u + (1 - math.cos(t)) * inward))
    if (points[-1] - path[-1]).length > 1e-5:
        path.append(points[-1])
    return path


def route(W, key, a, b, color, via, static=False):
    """via(start, finish) gives corners in world space, starting along the plug axis."""
    name = ('Jumper ' if static else 'Wire ') + key
    wm = W.material(name, base['COLORS'][color] if isinstance(color, str) else color)
    pm = W.material(name + ' plug', (0.02, 0.02, 0.022), 0.5)
    tm = W.material(name + ' tin', (0.8, 0.81, 0.82), 0.25)
    next(n for n in tm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Metallic'].default_value = 1
    s = W.end(a, key + ' A', pm, tm)
    t = W.end(b, key + ' B', pm, tm)
    path = rounded([s, *via(s, t), t])
    if hasattr(W, 'runs'):
        W.runs.append((key, path, wm))
    else:
        loft(W, key, path, wm)


def loft(W, key, path, wm):
    s = path[0]
    # Parallel transport keeps the circular cross-section stable at vertical bends.
    verts, faces = [], []
    sides = 12
    normal = (path[1] - s).orthogonal().normalized()
    for i, p in enumerate(path):
        prev = (p - path[max(0, i - 1)]).normalized()
        after = (path[min(i + 1, len(path) - 1)] - p).normalized()
        axis = (prev + after).normalized()
        side = axis.cross(normal).normalized()
        normal = side.cross(axis)
        for j in range(sides):
            angle = 2 * PI * j / sides
            verts.append(p + base['R_WIRE'] * (normal * math.cos(angle) + side * math.sin(angle)))
            if i:
                k, l = i * sides + j, i * sides + (j + 1) % sides
                faces.append((k - sides, l - sides, l, k))
    mesh = bpy.data.meshes.new(key + ' wire')
    mesh.from_pydata(verts, [], faces)
    for f in mesh.polygons:
        f.use_smooth = True
    W._link(bpy.data.objects.new(mesh.name, mesh), wm)


def arch(s, t, height=2.70):
    return [(s.x, s.y, height), (t.x, t.y, height)]


def button_path(s, t):
    # Clear the button cap before heading towards its digital pin.
    if s.x < 0:
        return [(s.x, s.y, 2.67), (0.32, 6.89, 2.67), (0.59, 5.66, 2.67),
                (1.48, 4.28, 2.67), (t.x, 3.32, 2.70), (t.x, t.y, 2.70)]
    x = 2.15
    return [(s.x, s.y, 2.61), (x, 6.94, 2.61), (x, 5.18, 2.61),
            (t.x, 3.35, 2.70), (t.x, t.y, 2.70)]


def buzzer_path(s, t):
    return [(s.x, s.y, 2.43), (s.x, 4.77, 2.43), (s.x, 3.5, 1.38),
            (t.x, 3.5, 1.38), (t.x, 2.98, 2.70), (t.x, t.y, 2.70)]


def green_path(s, t):
    return [(s.x, s.y, 2.42), (s.x, 4.08, 2.42),
            (t.x, 3.03, 2.70), (t.x, t.y, 2.70)]


def red_path(s, t):
    return [(s.x, s.y, 2.42), (s.x, 4.6, 2.42), (s.x, 3.49, 1.57),
            (3.63, 3.49, 1.57), (3.63, 2.78, 0.63), (3.63, -3.00, 0.63),
            (t.x, -3.00, 0.63), (t.x, -3.00, 2.70), (t.x, t.y, 2.70)]


def lcd_path(x, y):
    # Three nested turns. Keep the pink A2 return above the low I2C bundle.
    def corners(s, t):
        return [(x, s.y, s.z), (x, y, s.z), (t.x, y, s.z),
                (t.x, y, 2.70), (t.x, t.y, 2.70)]
    return corners


def lcd_ground(s, t):
    return [(4.27, s.y, s.z), (4.27, 2.57, 0.65),
            (t.x, 3.64, 2.45), (t.x, t.y, 2.45)]


def separate(W):
    """Distribute clearance corrections along the flexible runs, keeping plug tangents fixed."""
    import numpy as np
    from mathutils.kdtree import KDTree
    samples, owners, spans = [], [], []
    for index, (key, path, material) in enumerate(W.runs):
        start = len(samples)
        for a, b in zip(path, path[1:]):
            n = max(1, math.ceil((a-b).length / .075))
            samples.extend(a.lerp(b, j/n) for j in range(n))
        samples.append(path[-1])
        spans.append(slice(start, len(samples)))
        owners.extend([index]*(len(samples)-start))
    points = np.array(samples, dtype=float)
    anchors = points.copy()
    for iteration in range(65):
        tree = KDTree(len(points))
        for i, p in enumerate(points):
            tree.insert(p, i)
        tree.balance()
        delta = np.zeros_like(points)
        for i, p in enumerate(points):
            for _, j, d in tree.find_range(p, .211):
                if j <= i or owners[i] == owners[j]:
                    continue
                push = (p-points[j]) * ((.211-d)/max(d,.0001)) * .21
                delta[i] += push
                delta[j] -= push
        for span in spans:
            part = delta[span]
            for _ in range(5):
                part[1:-1] = .5*part[1:-1]+.25*(part[:-2]+part[2:])
            part[:2] = part[-2:] = 0
        points += delta
        offset = points-anchors
        for span in spans:
            part = offset[span]
            part[2:-2] = .6*part[2:-2]+.2*(part[1:-3]+part[3:-1])
        points = anchors+offset
        points[:,2] = np.minimum(points[:,2],2.725)
    for span, (key, path, material) in zip(spans, W.runs):
        pts = points[span]
        # Remove redundant straight sections before encoding the tube.
        keep = [0]
        for i in range(1,len(pts)-1):
            if np.linalg.norm(pts[i] - (pts[i-1]+pts[i+1])*.5) > .0001:
                keep.append(i)
        keep.append(len(pts)-1)
        loft(W, key, [Vector(pts[i]) for i in keep], material)


def low_feed(key, a, b):
    """Old supply wires in LAB 3: along the foot of the breadboard, clear of the LDR and DHT11 plugs."""
    lane, front, h, low = {'LINK_GND': (3.91, -3.48, .82, 1.00), 'LINK_5V': (4.14, -3.72, .55, .72),
                           'SV_VCC': (4.56, None, .15, .44), 'SV_GND': (4.78, None, .15, .44)}[key]
    y = 3.48 if key == 'SV_GND' else 3.74
    rail, pin = (b, a) if key.startswith('SV_') else (a, b)
    path = [(rail.x, rail.y, 2.42), (rail.x, y, 2.42), (rail.x, y, low), (lane, y, low), (lane, 2.6, h)]
    if front is None:
        return [*path, (lane, pin.y, pin.z)][::-1]
    return [*path, (lane, front, h), (pin.x, front, h), (pin.x, front, 2.7), (pin.x, pin.y, 2.7)]


def channel(key, a, b):
    x, y, z = a
    u, v, w = b
    if key in ('LINK_GND', 'LINK_5V') and x < 3 or key in ('SV_VCC', 'SV_GND') and u < 3:
        return low_feed(key, a, b)
    if key == 'BTN1_B':
        return [(x,y,2.42),(u,3.75,2.70),(u,v,2.7)]
    if key in ('LINK_5V', 'LINK_GND', 'LDR_J', 'SENS_S', 'RC_33'):
        lane, front, h = {'LINK_5V': (4.14, -3.72, .55), 'LINK_GND': (3.91, -3.48, .82),
                          'LDR_J': (4.37, -3.24, 1.2), 'SENS_S': (4.37, -3.55, .32),
                          'RC_33': (4.66, -3.98, 1.48)}[key]
        if key == 'RC_33':
            start = [(x,y,2.12),(lane,y-.6,2.12)]
        elif key == 'SENS_S':
            start = [(5.11,y,z),(lane,3.21,z)]
        else:
            start = [(x,y,2.68),(lane,3.79,2.68),(lane,2.49,h)]
        return start + [(lane,front,h),(u,front,h),(u,front,2.7),(u,v,2.7)]
    if key.startswith('RC_') and key != 'RC_GND':
        i = ['RC_RST','RC_SDA','RC_MOSI','RC_MISO','RC_SCK'].index(key)
        lane, track = 3.68+i*.205, 3.05+i*.19
        return [(x,y,2.71-i*.18),(lane,y,2.62-i*.19),(lane,track,1.02),
                (u,track,1.02),(u,3.03,2.7),(u,v,2.7)]
    if key.startswith('SV_'):
        lane = {'SV_GND':4.78,'SV_VCC':4.56,'SV_SIG':5.0}[key]
        if key == 'SV_SIG':
            return [(lane,y,z),(lane,3.47,.15),(u,3.47,.15),(u,3.49,2.7),(u,v,2.7)]
        return [(lane,y,z),(lane,2.45,.15),(u,3.62,2.49),(u,v,2.49)]
    if key == 'RC_GND':
        return [(x,y,2.36),(6.16,y,2.36),(6.16,3.44,2.48),(u,v,2.48)]
    if key == 'DHT_S':
        return [(5.18,y,z),(4.32,3.15,1.69),(u,3.38,1.69),(u,3.02,2.7),(u,v,2.7)]
    return [(5.32,y,z),(4.91,y,2.5),(u,v,2.5)]


def jumper(W, key, a, b, color, static=False, **kw):
    route(W, key, a, b, color, lambda s, t: channel(key, s, t), static)


class Uno:
    """Uno with the course breadboard behind it."""

    def __init__(self):
        self.P, self.floor, self.W = start('uno')
        self.bb = base['Breadboard'](self.P, (0.6, 6.6, self.floor))
        self.used = set()

    def rail(self, which, x):
        """Nearest free rail hole: one wire per hole."""
        free = [r for r in self.bb.rail_x if (which, r) not in self.used]
        r = min(free, key=lambda v: abs(self.bb.loc.x + v * 0.1 - x))
        self.used.add((which, r))
        return self.bb.loc + Vector((r * 0.1, self.bb.rail_y[which] * 0.1, base['BB_TOP']))

    def to_rail(self, key, end, which, x, color, pin, static=False, **k):
        hole = self.rail(which, x)
        if end[2] == 'male' and end[1] == UP:
            route(self.W, key, end, male(hole), color, lambda s, t: arch(s, t, 2.42), static)
        else:
            jumper(self.W, key, end, male(hole), color, static=static, **k)
        self.W.pin(pin, hole)

    def link(self, volt=True, static=False, at=(3.9, 4.16)):
        gnd = self.rail('B-', at[0] if volt and 'BTN1_A' in self.W.pins else -0.67)
        if volt and "BTN1_A" in self.W.pins:
            jumper(self.W, 'LINK_GND', male(gnd), male(uno_hole('GND')), 'black', static=static)
        else:
            route(self.W, 'LINK_GND', male(gnd), male(uno_hole('GND2')), 'black', arch, static)
        self.W.pin('LINK_GND', gnd)
        if volt:
            v5 = self.rail('B+', at[1])
            jumper(self.W, 'LINK_5V', male(v5), male(uno_hole('5V')), 'red', static=static)
            self.W.pin('LINK_5V', v5)

    def button(self, key, c, sig, static=False, gnd_hole=None):
        b = place(self.P['button']((0, 0, 0), key), self.bb.seat(c + 1, 'E', 0), (0, 0, PI / 2))
        # Form the stamped feet to the 5.08 x 7.62 mm socket grid below the case.
        for leg in b.col.objects:
            if leg.name.startswith('Switch leg'):
                for v in leg.data.vertices:
                    x, y, z = v.co
                    bend = min(1.0, max(0.0, (0.9 - z) / 0.9))
                    v.co.x += math.copysign(0.56 * bend, x)
                    v.co.y += math.copysign(0.29 * bend, y)
        b.root.location.y = self.bb.loc.y  # centred on the channel
        bpy.context.view_layer.update()
        a, j = self.bb.hole(c, 'A'), self.bb.hole(c + 2, 'J')
        route(self.W, f'{key}_A', male(a), male(uno_hole(sig)), 'blue', button_path, static)
        self.W.pin(f'{key}_A', a)
        if gnd_hole:
            jumper(self.W, f'{key}_B', male(j), male(uno_hole(gnd_hole)), 'black', static=static)
        else:
            self.to_rail(f'{key}_B', male(j), 'B-', j.x, 'black', f'RN_{key}', static=static)
        self.W.pin(f'{key}_B', j)

    def signals(self, static=False):
        """Buzzer on D8, green LED on D5, red LED on A2, each LED with its R220."""
        P, W, bb = self.P, self.W, self.bb
        place(P['buzzer']((0, 0, 0), 'Buzzer'), bb.seat(28.5, 'G', 0.6))
        positive, negative = bb.hole(27, 'J'), bb.hole(30, 'J')
        route(W, 'BZ_P', male(positive), male(uno_hole('D8')), 'orange', buzzer_path, static)
        self.to_rail('BZ_N', male(negative), 'B-', negative.x, 'black', 'RN_BZ', static=static)
        W.pin('BZ_P', positive)
        W.pin('BZ_N', negative)
        for key, rgb, c, step, sig, color in (('LEDG', (0.08, 0.9, 0.16), 19, -1, 'D5', 'green'),
                                              ('LEDR', (0.95, 0.04, 0.02), 7, 1, 'A2', PINK)):
            place(P['led']((0, 0, 0), key, rgb, leads=(8.5, 8.0)),
                  bb.seat(c + step * 0.5, 'H', 0.5), (0, 0, PI if step < 0 else 0))
            place(P['resistor']((0, 0, 0), key + '_R', 'resistor_220.png', span=4 * 2.54, drop=3.0),
                  bb.seat(c + step * 2, 'I'), (0, 0, PI))
            a, k = bb.hole(c + step * 4, 'J'), bb.hole(c + step, 'J')
            route(W, f'{key}_A', male(a), male(uno_hole(sig)), color, green_path if step < 0 else red_path, static)
            self.to_rail(f'{key}_K', male(k), 'B-', k.x, 'black', f'RN_{key}', static=static)
            W.pin(f'{key}_A', a)
            W.pin(f'{key}_K', k)

    def servo(self, static=False, at=(3.4, 3.65)):
        W = self.W
        sv = place(self.P['servo']((0, 0, 0), 'Servo'), (-3.0, -5.0, self.floor), (0, 0, PI))
        out = Vector((1, 0, 0))
        jumper(W, 'SV_SIG', (pt(sv, 'SIG'), out, 'male'), male(uno_hole('D6')), 'orange', static=static)
        self.to_rail('SV_VCC', (pt(sv, 'VCC'), out, 'male'), 'B+', at[0], 'red', 'RP_SV', static=static)
        self.to_rail('SV_GND', (pt(sv, 'GND'), out, 'male'), 'B-', at[1], 'black', 'RN_SV', static=static)
        for key in ('SIG', 'VCC', 'GND'):
            W.pin(f'SV_{key}', pt(sv, key))


def bell():
    s = Uno()
    W = s.W
    exec(open(os.path.join(PARTS, 'build_lcd1602_i2c.py'), encoding='utf-8').read(), {'__name__': 'lcd'})
    lcd = bpy.data.objects['LCD1602_I2C']
    lcd.location = (0, 0, 0)
    bpy.context.view_layer.update()
    low = min((o.matrix_world @ Vector(c)).z for o in lcd.children_recursive if o.type == 'MESH' for c in o.bound_box)
    lcd.location = (9.85, -0.80, s.floor - low)
    bpy.context.view_layer.update()
    s.link(volt=False)
    left = Vector((-1, 0, 0))

    def tip(p):
        return bpy.data.objects[f'LCD1602_I2C_pin_{p}'].matrix_world.translation.copy()

    for i, (key, up, color) in enumerate((('VCC', '5V', 'red'), ('SDA', 'A4', 'teal'), ('SCL', 'A5', 'teal'))):
        route(W, f'LCD_{key}', (tip(key), left, 'female'), male(uno_hole(up)), color,
              lcd_path(3.77 + 0.27 * i, -3.27 - 0.31 * i))
    ground = s.rail('B-', 4.1)
    route(W, 'LCD_GND', (tip('GND'), left, 'female'), male(ground), 'black', lcd_ground)
    W.pin('RN_LCD', ground)
    for key in ('VCC', 'GND', 'SDA', 'SCL'):
        W.pin(f'LCD_{key}', tip(key))
    s.button('BTN1', 12, 'D2')
    s.button('BTN2', 20, 'D3')
    s.signals()
    export('uno-bell', W)
    return W.pins


def rfid():
    s = Uno()
    s.W.runs = []
    W = s.W
    s.button('BTN1', 12, 'D2', gnd_hole='GND2')  # wired before the - rail is linked: j14 straight to a GND hole
    s.link()
    s.signals()
    rc = place(s.P['rc522']((0, 0, 0), 'RC522'), (8.25, 0.0, s.floor), (0, 0, PI / 2))
    for key, rpin, upin, color in (('RC_33', '3.3V', '3V3', 'red'), ('RC_RST', 'RST', 'D9', 'purple'),
                                   ('RC_SDA', 'SDA', 'D10', 'purple'), ('RC_MOSI', 'MOSI', 'D11', 'purple'),
                                   ('RC_MISO', 'MISO', 'D12', 'purple'), ('RC_SCK', 'SCK', 'D13', 'purple')):
        jumper(W, key, (pt(rc, rpin), UP, 'female'), male(uno_hole(upin)), color, k=2.0)
        W.pin(key, pt(rc, rpin))
    s.to_rail('RC_GND', (pt(rc, 'GND'), UP, 'female'), 'B-', 4.2, 'black', 'RN_RC', k=1.6)
    W.pin('RC_GND', pt(rc, 'GND'))
    s.servo()
    export('uno-rfid', W)
    return W.pins


def curtain():
    s = Uno()
    s.W.runs = []
    W, bb, P = s.W, s.bb, s.P
    s.button('BTN1', 12, 'D2', static=True, gnd_hole='GND2')
    # Earlier labs' feeds stay left, so the new LDR and DHT11 plugs stand apart on the right.
    s.link(static=True, at=(2.63, 2.38))
    s.signals(static=True)
    s.servo(static=True, at=(1.87, 2.12))
    place(P['ldr']((0, 0, 0), 'LDR', lead=8.0, pitch=2 * 2.54), bb.seat(2, 'F', 0.5), (0, 0, PI))
    place(P['resistor']((0, 0, 0), 'R10K', 'resistor_bands.png', span=3 * 2.54, drop=3.0), bb.seat(4.5, 'G', 0.0), (0, 0, PI))
    a, j, r = bb.hole(1, 'J'), bb.hole(3, 'J'), bb.hole(6, 'J')
    s.to_rail('LDR_A', male(a), 'B+', 3.65, 'red', 'RP_LDR', k=0.5)
    jumper(W, 'LDR_J', male(j), male(uno_hole('A0')), 'teal')
    s.to_rail('R10_B', male(r), 'B-', r.x, 'black', 'RN_R10', k=0.45)
    for key, hole in (('LDR_A', a), ('LDR_J', j), ('R10_B', r)):
        W.pin(key, hole)
    s.button('BTN2', 20, 'D3')
    dht = place(P['dht11']((0, 0, 0), 'DHT11'), (8.5, 4.2, s.floor), (0, 0, PI))
    left = Vector((-1, 0, 0))
    s.to_rail('DHT_V', (pt(dht, 'V'), left, 'female'), 'B+', 4.16, 'red', 'RP_DHT')
    s.to_rail('DHT_G', (pt(dht, 'G'), left, 'female'), 'B-', 3.9, 'black', 'RN_DHT')
    jumper(W, 'DHT_S', (pt(dht, 'S'), left, 'female'), male(uno_hole('D4')), 'blue')
    for key in 'VGS':
        W.pin(f'DHT_{key}', pt(dht, key))
    export('uno-curtain', W)
    return W.pins


def sensor(P, floor):
    """Generic 3-pin analog module: a stand-in for flame / sound / water, whichever the team picks."""
    p = base_part('Sensor')
    M = p.mat
    p.box('Sensor PCB', (32.0, 15.0, 1.6), (0, 0, 0.8), M('Sensor mask', (0.02, 0.13, 0.4), 0.4), bevel=0.3)
    p.box('Sensor chip', (5.0, 4.0, 1.5), (3.0, 0, 2.35), M('Sensor chip', (0.02, 0.02, 0.022), 0.4), bevel=0.1)
    p.box('Sensor trim', (6.5, 6.5, 4.5), (-4.5, 0, 3.85), M('Sensor trimpot', (0.02, 0.16, 0.6), 0.5), bevel=0.2)
    p.cyl('Sensor head', 2.5, 7.0, (-19.5, 0, 3.4), M('Sensor head', (0.03, 0.03, 0.035), 0.2),
          rot=(0, PI / 2, 0))
    p.box('Header body', (2.54, 7.62, 2.54), (13.0, 0, 2.87), M('Sensor header', (0.02, 0.02, 0.022), 0.5), bevel=0.15)
    gold = M('Sensor pin', (0.9, 0.65, 0.2), 0.25, 1.0)
    for key, y in (('S', 2.54), ('V', 0.0), ('G', -2.54)):
        p.wire('Header pin', [(11.0, y, 2.87), (20.4, y, 2.87)], 0, gold, profile=(0.64, 0.64))
        p.anchor(key, (20.4, y, 2.87))
    return place(p, (8.5, 4.2, floor), (0, 0, PI))


def base_part(name):
    import parts_lib
    return parts_lib.Part(name, (0, 0, 0))


def security():
    s = Uno()
    s.W.runs = []
    W = s.W
    s.link(static=True)
    s.button('BTN2', 20, 'D3', static=True)
    s.signals(static=True)
    m = sensor(s.P, s.floor)
    left = Vector((-1, 0, 0))
    s.to_rail('SENS_V', (pt(m, 'V'), left, 'female'), 'B+', 3.9, 'red', 'RP_SENS')
    s.to_rail('SENS_G', (pt(m, 'G'), left, 'female'), 'B-', 4.2, 'black', 'RN_SENS')
    jumper(W, 'SENS_S', (pt(m, 'S'), left, 'female'), male(uno_hole('A1')), 'teal')
    for key in 'VGS':
        W.pin(f'SENS_{key}', pt(m, key))
    export('uno-security', W)
    return W.pins


def esp_room():
    """Same as the base scene, but the RGB LED leaves columns 24-26 free for the D7 button (slide 47)."""
    src = open(os.path.join(PARTS, 'build_scenes.py'), encoding='utf-8').read()
    for old, new in (("bb.seat(25.5, 'A', 0.55)", "bb.seat(28.5, 'A', 0.55)"),
                     ("('RGB_R', 27, 'D1', 'red', 5.5)", "('RGB_R', 30, 'D1', PINK, 5.5)"),
                     ("('RGB_G', 25,", "('RGB_G', 28,"), ("('RGB_B', 24,", "('RGB_B', 27,"),
                     ("bb.hole(26, 'D')", "bb.hole(29, 'D')")):
        assert old in src, old
        src = src.replace(old, new)
    src = src.replace('ka=rise,', 'ka=rise * 0.79,')
    src = src.replace("'red')\n    W.pin('RP_DHT'", "'red', ka=0.8, kb=0.85)\n    W.pin('RP_DHT'")
    src = src.replace("'black')\n    W.pin('RN_DHT'", "'black', ka=2.35, kb=2.3)\n    W.pin('RN_DHT'")
    src = src.replace("bb.rail('T+', 3.4)", "bb.rail('T+', 3.05)").replace("bb.rail('T-', 3.1)", "bb.rail('T-', 3.55)")
    ns = {'__name__': 'esp', 'PINK': PINK}
    exec(compile(src, 'build_scenes.py', 'exec'), ns)
    ns['REPO'], pins = REPO, {}

    def out(model, pins_all, W):
        board = bpy.data.objects['esp8266 board']
        bottom = min((board.matrix_world @ board.data.vertices[i].co).z
                     for f in board.data.polygons if board.data.materials[f.material_index].name == 'Glass epoxy'
                     for i in f.vertices)
        floor = bpy.data.objects['Terminal block'].matrix_world.translation.z - 0.425
        height = bottom - floor
        print('SUPPORT', floor, bottom)
        blocks = base_part('Foam supports')
        foam = blocks.mat('Grey foam', (.67, .69, .71), .94)
        for x in (-25, 25):
            blocks.box('Foam foot', (7, 18, height * 10), (x, 0, (bottom + floor) * 5), foam, bevel=.45)
        pins.update(W.pins)
        export(model, W)

    ns['export'] = out
    ns['scene_esp'](ns['load_parts'](), {})
    return pins


SCENES = {'uno-bell': bell, 'uno-rfid': rfid, 'uno-curtain': curtain, 'uno-security': security, 'esp-room': esp_room}


def write_pins(built):
    path = os.path.join(REPO, 'src', 'board3d', 'scenePins.js')
    head = '// Generated by scripts/board3d-scenes.py from the Blender scenes; do not edit by hand.\n' \
           '// Wire-end and rail-hole positions per scene, glTF model space (same as pins3d).\n'
    old = open(path, encoding='utf-8').read()
    blocks = {}
    for m in SCENES:
        a = old.index(f"  '{m}': {{")
        blocks[m] = old[a:old.index('\n  },', a) + 5]
    for m, pins in built.items():
        rows = [f"    {k if k.isidentifier() else json.dumps(k)}: [{v[0]}, {v[1]}, {v[2]}]," for k, v in sorted(pins.items())]
        blocks[m] = '\n'.join([f"  '{m}': {{", *rows, '  },'])
    open(path, 'w', encoding='utf-8', newline='\n').write(
        head + 'export const scenePins = {\n' + '\n'.join(blocks.values()) + '\n};\n')


wanted = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else list(SCENES)
write_pins({m: SCENES[m]() for m in wanted})
