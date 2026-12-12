// Uno · ตั้งเป็น 3 เมื่อมี LDR และ R 10 kΩ อย่างละ 3 ตัว
// แต่ละจุดต่อ 5V → LDR → จุดอ่านค่า → R 10 kΩ → GND
// ใช้ A0, A1, A2 คนละจุด หรือใช้ A0 จุดเดียวแล้วเลื่อนชุดวัดทีละตำแหน่ง
const int SENSOR_COUNT = 1;
const int pins[] = { A0, A1, A2 };
const char* labels[] = { "A0:", "A1:", "A2:" };
static_assert(SENSOR_COUNT == 1 || SENSOR_COUNT == 3, "Choose 1 or 3 sensors");

void setup() {
  Serial.begin(9600);
}

void loop() {
  for (int i = 0; i < SENSOR_COUNT; i++) {
    if (i > 0) Serial.print('\t');
    Serial.print(labels[i]);
    Serial.print(analogRead(pins[i]));
  }
  Serial.println();
  delay(150);
}
