// Uno R3 only. Start with LAB 4B: knob A2 and button D2 to GND.
// Optional: replace knob with a verified 5V joystick (VRx -> A2).
// Or replace button with a two-pin tilt switch (D2 to GND).
// Disconnect USB before rewiring. Serial Monitor: 9600 baud.
const int TOLERANCE = 60;  // Try 100 next. Keep the same targets.
const int targets[] = {300, 720, 400, 800, 230};
const int rounds = sizeof(targets) / sizeof(targets[0]);
int turn = 0, score = 0;
int lastRaw = HIGH, stable = HIGH;
unsigned long changedAt = 0, lastPrint = 0;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  lastRaw = stable = digitalRead(2);
}

void loop() {
  const unsigned long now = millis();
  const int x = analogRead(A2);
  const int error = x - targets[turn];
  const bool inside = abs(error) <= TOLERANCE;
  digitalWrite(LED_BUILTIN, inside ? HIGH : LOW);

  const int raw = digitalRead(2);
  if (raw != lastRaw) {
    changedAt = now;
    lastRaw = raw;
  }
  if (raw != stable && now - changedAt >= 60) {
    stable = raw;
    if (stable == LOW) {
      if (inside) score++;
      Serial.print(inside ? F("HIT ") : F("MISS "));
      Serial.print(x);
      Serial.print(F(" / target "));
      Serial.println(targets[turn]);
      turn++;
      if (turn == rounds) {
        Serial.print(F("FINAL "));
        Serial.print(score);
        Serial.println(F("/5 - RESET to replay"));
        digitalWrite(LED_BUILTIN, LOW);
        while (true) delay(100);
      }
      return;
    }
  }
  if (now - lastPrint >= 250) {
    lastPrint = now;
    Serial.print(F("Round "));
    Serial.print(turn + 1);
    Serial.print(F("  Target "));
    Serial.print(targets[turn]);
    Serial.print(F("  A2 "));
    Serial.print(x);
    Serial.println(inside ? F("  GO!") : (error < 0 ? F("  +") : F("  -")));
  }
}
