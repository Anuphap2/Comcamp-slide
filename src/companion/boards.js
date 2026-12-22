export const boards = {
  uno: {
    image: 'images/uno.webp',
    width: 1400,
    height: 921,
    usb: { x: 275, y: 296 }, // USB-B connector (safety "unplug USB" step)
    // Breadboard rails drawn past the photo's edge, beside the power pins; `x` + `step` * n is the n-th wire.
    rail: { from: 921, to: 1098, RP: { x: 763, y: 985, step: -74 }, RN: { x: 874, y: 1045, step: 74 } },
    pins: {
      '3V3': { x: 763, y: 804, label: '3.3V' },
      '5V': { x: 800, y: 804, label: '5V' },
      GND: { x: 836, y: 803, label: 'GND' },
      GND2: { x: 634, y: 110, label: 'GND' }, // top row, beside D13
      GND3: { x: 874, y: 803, label: 'GND' },
      D2: { x: 1096, y: 107, label: 'D2' },
      D3: { x: 1058, y: 108, label: 'D3' },
      D4: { x: 1023, y: 108, label: 'D4' },
      D5: { x: 985, y: 109, label: 'D5' },
      D6: { x: 949, y: 109, label: 'D6' },
      D8: { x: 855, y: 110, label: 'D8' },
      D9: { x: 818, y: 111, label: 'D9' },
      D10: { x: 781, y: 111, label: 'D10' },
      D11: { x: 745, y: 111, label: 'D11' },
      D12: { x: 708, y: 112, label: 'D12' },
      D13: { x: 672, y: 113, label: 'D13' },
      A0: { x: 981, y: 803, label: 'A0' },
      A1: { x: 1018, y: 803, label: 'A1' },
      A2: { x: 1054, y: 803, label: 'A2' },
      A4: { x: 1128, y: 803, label: 'A4' },
      A5: { x: 1163, y: 802, label: 'A5' },
    },
  },
  esp: {
    // Overhead render of the LoLin V3 Blender model; pins projected from its silkscreen positions.
    image: 'images/esp-top.webp',
    width: 1400,
    height: 875,
    usb: { x: 1292, y: 440 }, // micro-USB connector
    rail: { from: -177, to: 0, RP: { x: 1137, y: -118, step: 55 }, RN: { x: 975, y: -58, step: -55 } },
    pins: {
      '3V3': { x: 1083, y: 135, label: '3V3' },
      GND: { x: 1028, y: 135, label: 'GND' },
      A0: { x: 318, y: 738, label: 'A0' },
      VIN: { x: 1083, y: 738, label: 'VIN' },
      VU: { x: 427, y: 738, label: 'VU' },
      D1: { x: 373, y: 135, label: 'D1' },
      D2: { x: 427, y: 135, label: 'D2' },
      D5: { x: 700, y: 135, label: 'D5' },
      D6: { x: 755, y: 135, label: 'D6' },
      D7: { x: 809, y: 135, label: 'D7' },
    },
  },
};
