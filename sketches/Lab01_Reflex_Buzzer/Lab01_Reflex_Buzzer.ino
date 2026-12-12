// LAB 1 · Reflex Buzzer Duel (Arduino Uno R3 · USB 5V Only)
// D2 = ปุ่มกด (INPUT_PULLUP) | D8 = LED (+R 220 Ohm) | D11 = Buzzer
const int BUTTON_PIN = 2;
const int LED_PIN    = 8;
const int BUZZER_PIN = 11;

const unsigned long MIN_WAIT_MS = 1000;
const unsigned long MAX_WAIT_MS = 2800;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  Serial.begin(9600);
  randomSeed(analogRead(A5));
  Serial.println("=== ComCamp #25: Reflex Buzzer Duel ===");
}

void loop() {
  // รอให้ปล่อยปุ่มก่อนเริ่มรอบใหม่
  while (digitalRead(BUTTON_PIN) == LOW) { delay(10); }

  digitalWrite(LED_PIN, LOW);
  noTone(BUZZER_PIN);
  Serial.println("\nReady... Wait for light + beep!");

  // สุ่มเวลารอ พร้อมแอบเช็กว่าใครแอบกดก่อนไฟติด (FOUL)
  const unsigned long waitMs = random(MIN_WAIT_MS, MAX_WAIT_MS + 1);
  const unsigned long waitStart = millis();
  while (millis() - waitStart < waitMs) {
    if (digitalRead(BUTTON_PIN) == LOW) {
      Serial.println("[FOUL!] Pressed too early!");
      tone(BUZZER_PIN, 220, 450);
      delay(900);
      return;
    }
  }

  // เปิดไฟ + เสียงสัญญาณเริ่มจับเวลา
  digitalWrite(LED_PIN, HIGH);
  tone(BUZZER_PIN, 1200, 120);
  const unsigned long goTime = millis();

  while (digitalRead(BUTTON_PIN) == HIGH) { delay(1); }

  const unsigned long reaction = millis() - goTime;
  digitalWrite(LED_PIN, LOW);
  tone(BUZZER_PIN, 1600, 180);
  Serial.print("Reaction time: ");
  Serial.print(reaction);
  Serial.println(" ms");
  delay(1000);
}
