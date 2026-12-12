// LAB 1 | Tinkercad Uno: D2 bell, D3 quiet, D8 piezo.
bool quiet = false;
int missed = 0;
bool lastBell = HIGH, lastMode = HIGH;
unsigned long lastRing = 0;
bool rang = false;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
  Serial.println("READY");
}

void loop() {
  bool bell = digitalRead(2);
  bool mode = digitalRead(3);
  if (mode == LOW && lastMode == HIGH) {
    quiet = !quiet;
    Serial.println(quiet ? "QUIET" : "READY");
    if (!quiet) {
      Serial.print("missed:");
      Serial.println(missed);
      missed = 0;
    }
  }
  if (bell == LOW && lastBell == HIGH) {
    if (quiet) {
      missed++;
    } else if (!rang || millis() - lastRing >= 1000) {
      tone(8, 880, 180);
      Serial.println("RING");
      lastRing = millis();
      rang = true;
    }
  }
  lastBell = bell;
  lastMode = mode;
  delay(25);
}
