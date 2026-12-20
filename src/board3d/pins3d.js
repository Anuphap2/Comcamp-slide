// Pin header positions in each GLB (glTF model space, from E:/Blender_save/board_web_pins.json).
// Keys match src/companion/boards.js pin keys.
export const pins3d = {
  uno: {
    // USB-B shroud centre, from ArduinoR3_refined.blend (Blender x,y,z -> glTF x,z,-y).
    USB: [-3.27, 1.0, -1.143],
    "5V": [0.381, 1.0132, 2.413],
    "3V3": [0.127, 1.0132, 2.413],
    GND: [0.635, 1.0132, 2.413],
    // Second POWER-header GND, one 2.54 mm pitch (0.254) past GND.
    GND3: [0.889, 1.0132, 2.413],
    GND2: [-0.7874, 1.0132, -2.413],
    VIN: [1.143, 1.0132, 2.413],
    D2: [2.413, 1.0132, -2.413],
    D3: [2.159, 1.0132, -2.413],
    D4: [1.905, 1.0132, -2.413],
    D5: [1.651, 1.0132, -2.413],
    D6: [1.397, 1.0132, -2.413],
    D7: [1.143, 1.0132, -2.413],
    D8: [0.7366, 1.0132, -2.413],
    D9: [0.4826, 1.0132, -2.413],
    D10: [0.2286, 1.0132, -2.413],
    D11: [-0.0254, 1.0132, -2.413],
    D12: [-0.2794, 1.0132, -2.413],
    D13: [-0.5334, 1.0132, -2.413],
    A0: [1.651, 1.0132, 2.413],
    A1: [1.905, 1.0132, 2.413],
    A2: [2.159, 1.0132, 2.413],
    A3: [2.413, 1.0132, 2.413],
    A4: [2.667, 1.0132, 2.413],
    A5: [2.921, 1.0132, 2.413],
  },
  esp: {
    // Micro-USB, projected from esp-top.webp via the D0/3V3 and top/bottom header rows.
    USB: [-2.75, 0.2, 0],
    "3V3": [-1.778, 0.2824, 1.397],
    GND: [-1.524, 0.2706, 1.397],
    VIN: [-1.778, 0.2819, -1.397],
    VU: [1.27, 0.2763, -1.397],
    D0: [1.778, 0.2713, 1.397],
    D1: [1.524, 0.2742, 1.397],
    D2: [1.27, 0.2792, 1.397],
    D3: [1.016, 0.2764, 1.397],
    D4: [0.762, 0.2909, 1.397],
    D5: [0, 0.2766, 1.397],
    D6: [-0.254, 0.271, 1.397],
    D7: [-0.508, 0.2723, 1.397],
    D8: [-0.762, 0.2719, 1.397],
    A0: [1.778, 0.2713, -1.397],
  },
};
// Uno + LCD 1602 I2C scene (E:/Blender_save/build_uno_lcd.py): the Uno sits exactly where uno.glb
// has it, plus the backpack's I2C pin tips. LCD_* keys double as the wire names in the GLB.
pins3d['uno-lcd'] = {
  ...pins3d.uno,
  LCD_GND: [-1.968, 0.3556, 4.954],
  LCD_VCC: [-1.968, 0.3556, 5.208],
  LCD_SDA: [-1.968, 0.3556, 5.462],
  LCD_SCL: [-1.968, 0.3556, 5.716],
};
