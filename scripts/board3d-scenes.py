"""Rebuild the companion's 3D wiring scenes: images/3d/<scene>.glb and src/board3d/scenePins.js.

    blender -b --factory-startup --python scripts/board3d-scenes.py [-- uno-bell uno-rfid ...]

Parts and helpers come from E:/Blender_save/build_scenes.py; the scene layouts below replace the ones there.

One breadboard is used for LAB 1-4, so a part keeps its holes from one lab to the next:
  D2 button e12-f14 (a12 -> D2, j14 -> GND)     D3 button e20-f22 (a20 -> D3, j22 -> rail -)
  LDR f1-f3 + R 10k g3-g6                       buzzer g8-g11
  green LED + R220  15-19                       red LED + R220  24-28
Each Uno hole takes one wire: shared 5V / GND go through the rails.
"Wire <KEY>" materials appear step by step; "Jumper <KEY>" (wired in an earlier lab) always show.
"""
import bpy, json, math, os, sys
from mathutils import Vector

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = r"E:\Blender_save"
PI = math.pi
PINK = (0.72, 0.02, 0.22)  # red-light signals: red itself means power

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
    for o in bpy.data.objects:
        o.select_set(o.type == 'MESH')
    out = os.path.join(REPO, 'images', '3d', model + '.glb')
    bpy.ops.export_scene.gltf(filepath=out, use_selection=True, export_draco_mesh_compression_enable=True,
                              export_image_format='WEBP', export_image_quality=82, export_apply=True,
                              export_lights=False, export_cameras=False)
    print('SCENE', model, os.path.getsize(out), len(W.pins))


class Uno:
    """Uno with the course breadboard behind it."""

    def __init__(self):
        self.P, self.floor, self.W = start('uno')
        self.bb = base['Breadboard'](self.P, (0.6, 6.1, self.floor))
        self.used = set()

    def rail(self, which, x):
        """Nearest free rail hole: one wire per hole."""
        free = [r for r in self.bb.rail_x if (which, r) not in self.used]
        r = min(free, key=lambda v: abs(self.bb.loc.x + v * 0.1 - x))
        self.used.add((which, r))
        return self.bb.loc + Vector((r * 0.1, self.bb.rail_y[which] * 0.1, base['BB_TOP']))

    def to_rail(self, key, end, which, x, color, pin, static=False, **k):
        hole = self.rail(which, x)
        self.W.jumper(key, end, male(hole), color, static=static, **k)
        self.W.pin(pin, hole)

    def link(self, volt=True, static=False):
        gnd = self.rail('B-', 0.65)
        self.W.jumper('LINK_GND', male(gnd), male(uno_hole('GND')), 'black', static=static)
        self.W.pin('LINK_GND', gnd)
        if volt:
            v5 = self.rail('B+', 0.4)
            self.W.jumper('LINK_5V', male(v5), male(uno_hole('5V')), 'red', static=static)
            self.W.pin('LINK_5V', v5)

    def button(self, key, c, sig, static=False, gnd_hole=None):
        b = place(self.P['button']((0, 0, 0), key), self.bb.seat(c + 1, 'E', 0), (0, 0, PI / 2))
        b.root.location.y = self.bb.loc.y  # centred on the channel
        bpy.context.view_layer.update()
        a, j = self.bb.hole(c, 'A'), self.bb.hole(c + 2, 'J')
        self.W.jumper(f'{key}_A', male(a), male(uno_hole(sig)), 'blue', static=static, k=2.6)
        self.W.pin(f'{key}_A', a)
        if gnd_hole:
            self.W.jumper(f'{key}_B', male(j), male(uno_hole(gnd_hole)), 'black', static=static)
        else:
            self.to_rail(f'{key}_B', male(j), 'B-', j.x, 'black', f'RN_{key}', static=static, k=0.45)
        self.W.pin(f'{key}_B', j)

    def signals(self, static=False):
        """Buzzer on D8, green LED on D5, red LED on A2, each LED with its R220."""
        P, W, bb = self.P, self.W, self.bb
        place(P['buzzer']((0, 0, 0), 'Buzzer'), bb.seat(9.5, 'G', 0.6))
        W.jumper('BZ_P', male(bb.hole(8, 'J')), male(uno_hole('D8')), 'orange', static=static)
        self.to_rail('BZ_N', male(bb.hole(11, 'J')), 'B-', bb.hole(11, 'J').x, 'black', 'RN_BZ', static=static, k=0.45)
        W.pin('BZ_P', bb.hole(8, 'J'))
        W.pin('BZ_N', bb.hole(11, 'J'))
        for key, rgb, c, sig, color in (('LEDG', (0.08, 0.9, 0.16), 15, 'D5', 'green'),
                                        ('LEDR', (0.95, 0.04, 0.02), 24, 'A2', PINK)):
            place(P['led']((0, 0, 0), key, rgb, leads=(8.5, 8.0)), bb.seat(c + 0.5, 'H', 0.5))
            place(P['resistor']((0, 0, 0), key + '_R', 'resistor_220.png', span=4 * 2.54, drop=3.0),
                  bb.seat(c + 2, 'I', 0.0), (0, 0, PI))
            a, k = bb.hole(c + 4, 'J'), bb.hole(c + 1, 'J')
            W.jumper(f'{key}_A', male(a), male(uno_hole(sig)), color, static=static)
            self.to_rail(f'{key}_K', male(k), 'B-', k.x, 'black', f'RN_{key}', static=static, k=0.45)
            W.pin(f'{key}_A', a)
            W.pin(f'{key}_K', k)

    def servo(self, static=False):
        W = self.W
        sv = place(self.P['servo']((0, 0, 0), 'Servo'), (-3.0, -5.0, self.floor), (0, 0, PI))
        out = Vector((1, 0, 0))
        W.jumper('SV_SIG', (pt(sv, 'SIG'), out, 'male'), male(uno_hole('D6')), 'orange', static=static)
        self.to_rail('SV_VCC', (pt(sv, 'VCC'), out, 'male'), 'B+', 3.4, 'red', 'RP_SV', static=static)
        self.to_rail('SV_GND', (pt(sv, 'GND'), out, 'male'), 'B-', 3.65, 'black', 'RN_SV', static=static)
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
    lcd.location = (2.4, -6.0, s.floor - low)
    bpy.context.view_layer.update()
    s.link(volt=False)
    left = Vector((-1, 0, 0))

    def tip(p):
        return bpy.data.objects[f'LCD1602_I2C_pin_{p}'].matrix_world.translation.copy()

    for key, up, color, arc in (('VCC', '5V', 'red', 1.3), ('SDA', 'A4', 'teal', 1.6), ('SCL', 'A5', 'teal', 1.9)):
        W.jumper(f'LCD_{key}', (tip(key), left, 'female'), male(uno_hole(up)), color, ka=0.9, kb=arc)
    s.to_rail('LCD_GND', (tip('GND'), left, 'female'), 'B-', -3.0, 'black', 'RN_LCD', ka=3.4, kb=3.0)
    for key in ('VCC', 'GND', 'SDA', 'SCL'):
        W.pin(f'LCD_{key}', tip(key))
    s.button('BTN1', 12, 'D2')
    s.button('BTN2', 20, 'D3')
    s.signals()
    export('uno-bell', W)
    return W.pins


def rfid():
    s = Uno()
    W = s.W
    s.link()
    s.button('BTN1', 12, 'D2', static=True, gnd_hole='GND2')  # slide 18: j14 straight to a GND hole
    s.signals()
    rc = place(s.P['rc522']((0, 0, 0), 'RC522'), (6.7, 0.0, s.floor), (0, 0, PI / 2))
    for key, rpin, upin, color in (('RC_33', '3.3V', '3V3', 'red'), ('RC_RST', 'RST', 'D9', 'purple'),
                                   ('RC_SDA', 'SDA', 'D10', 'purple'), ('RC_MOSI', 'MOSI', 'D11', 'purple'),
                                   ('RC_MISO', 'MISO', 'D12', 'purple'), ('RC_SCK', 'SCK', 'D13', 'purple')):
        W.jumper(key, (pt(rc, rpin), UP, 'female'), male(uno_hole(upin)), color, k=2.0)
        W.pin(key, pt(rc, rpin))
    s.to_rail('RC_GND', (pt(rc, 'GND'), UP, 'female'), 'B-', 4.2, 'black', 'RN_RC', k=1.6)
    W.pin('RC_GND', pt(rc, 'GND'))
    s.servo()
    export('uno-rfid', W)
    return W.pins


def curtain():
    s = Uno()
    W, bb, P = s.W, s.bb, s.P
    s.link(static=True)
    s.button('BTN1', 12, 'D2', static=True, gnd_hole='GND2')
    s.signals(static=True)
    s.servo(static=True)
    place(P['ldr']((0, 0, 0), 'LDR', lead=8.0, pitch=2 * 2.54), bb.seat(2, 'F', 0.5), (0, 0, PI))
    place(P['resistor']((0, 0, 0), 'R10K', 'resistor_bands.png', span=3 * 2.54, drop=3.0), bb.seat(4.5, 'G', 0.0), (0, 0, PI))
    a, j, r = bb.hole(1, 'J'), bb.hole(3, 'J'), bb.hole(6, 'J')
    s.to_rail('LDR_A', male(a), 'B+', a.x, 'red', 'RP_LDR', k=0.5)
    W.jumper('LDR_J', male(j), male(uno_hole('A0')), 'teal')
    s.to_rail('R10_B', male(r), 'B-', r.x, 'black', 'RN_R10', k=0.45)
    for key, hole in (('LDR_A', a), ('LDR_J', j), ('R10_B', r)):
        W.pin(key, hole)
    s.button('BTN2', 20, 'D3')
    dht = place(P['dht11']((0, 0, 0), 'DHT11'), (8.5, 4.2, s.floor), (0, 0, PI))
    left = Vector((-1, 0, 0))
    s.to_rail('DHT_V', (pt(dht, 'V'), left, 'female'), 'B+', 3.9, 'red', 'RP_DHT')
    s.to_rail('DHT_G', (pt(dht, 'G'), left, 'female'), 'B-', 4.2, 'black', 'RN_DHT')
    W.jumper('DHT_S', (pt(dht, 'S'), left, 'female'), male(uno_hole('D4')), 'blue')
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
    W = s.W
    s.link(static=True)
    s.button('BTN2', 20, 'D3', static=True)
    s.signals(static=True)
    m = sensor(s.P, s.floor)
    left = Vector((-1, 0, 0))
    s.to_rail('SENS_V', (pt(m, 'V'), left, 'female'), 'B+', 3.9, 'red', 'RP_SENS')
    s.to_rail('SENS_G', (pt(m, 'G'), left, 'female'), 'B-', 4.2, 'black', 'RN_SENS')
    W.jumper('SENS_S', (pt(m, 'S'), left, 'female'), male(uno_hole('A1')), 'teal')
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
    ns = {'__name__': 'esp', 'PINK': PINK}
    exec(compile(src, 'build_scenes.py', 'exec'), ns)
    ns['REPO'], pins = REPO, {}

    def out(model, pins_all, W):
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
