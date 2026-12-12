// D2 -> pushbutton -> GND, D8 -> Piezo (+), Piezo (-) -> GND
const int HOLD_MS = 1500;
bool waiting = false;
void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  Serial.println("READY");
}
void loop() {
  if (digitalRead(2) == HIGH) return;
  unsigned long start = millis();
  delay(25);
  while (digitalRead(2) == LOW) delay(5);
  // ตัดสินตอนปล่อยปุ่ม
  if (millis() - start >= HOLD_MS) {
    waiting = false;
    Serial.println("READY");
    tone(8, 500, 180);
  } else if (!waiting) {
    waiting = true;
    Serial.println("HELP");
    tone(8, 1400, 180);
  } else Serial.println("ALREADY WAITING");
  delay(25);
}
