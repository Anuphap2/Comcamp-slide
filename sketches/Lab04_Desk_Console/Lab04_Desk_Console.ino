// LAB 4B · Uno R3 · ใช้ไฟ L บนบอร์ดและ Serial Monitor 9600
// A0 จุดร่วม LDR กับ 10 kΩ จาก LAB 4A
// A1 ไมค์ AO, A2 ขากลางตัวหมุน, D2 ปุ่มกดลง GND
// โมดูลที่ใช้ต้องรองรับ 5V เช็กป้ายขาก่อนต่อ
const int GAP = 50;
bool autoLight = false;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  const int light = analogRead(A0);
  const int knob = analogRead(A2);
  const int button = digitalRead(2);

  // เลื่อนเกณฑ์ทั้งคู่ไปด้วยกัน หมุนปุ่มแทนการแก้โค้ด
  const int center = constrain(knob, GAP, 1023 - GAP);
  if (light <= center - GAP) autoLight = true;
  if (light >= center + GAP) autoLight = false;

  bool lamp = autoLight && button == HIGH;
  digitalWrite(LED_BUILTIN, lamp ? HIGH : LOW);

  // ดูช่วงแกว่งของสัญญาณเสียงใน 200 ms ไม่ใช่ค่า dB
  int low = 1023, high = 0;
  analogRead(A1);
  unsigned long start = millis();
  while (millis() - start < 200) {
    int sample = analogRead(A1);
    if (sample < low) low = sample;
    if (sample > high) high = sample;
  }

  Serial.print("A0:"); Serial.print(light);
  Serial.print(" A1:"); Serial.print(high - low);
  Serial.print(" A2:"); Serial.print(knob);
  Serial.print(" D2:"); Serial.print(button);
  Serial.print(" L:"); Serial.println(lamp);
}
