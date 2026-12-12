// 5V -> LDR -> A0 -> 10k -> GND. Piezo (+) D8, (-) GND.
const int LIMIT = 400;
const int WAIT_MS = 3000;
unsigned long opened = 0;
bool active = false;
void setup() { Serial.begin(9600); }
void loop() {
  int light = analogRead(A0);
  Serial.print(light);
  if (light <= LIMIT) {
    active = false;
    noTone(8);
    Serial.println(" CLOSED");
  } else {
    if (!active) {
      active = true;
      opened = millis();
    }
    if (millis() - opened >= WAIT_MS) {
      tone(8, 880);
      Serial.println(" REMIND");
    } else Serial.println(" OPEN");
  }
  delay(100);
}
