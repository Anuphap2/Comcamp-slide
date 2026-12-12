// LAB 1 · กดปุ่มค้างไว้เพื่อเปิดไฟ ปล่อยมือแล้วไฟดับ
const int BUTTON_PIN = 2;
const int LED_PIN = 8;
const int BUZZER_PIN = 11;
bool wasPressed = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  Serial.begin(9600);
  Serial.println("Ready: press D2");
}

void loop() {
  const bool pressed = digitalRead(BUTTON_PIN) == LOW;
  digitalWrite(LED_PIN, pressed ? HIGH : LOW);

  // ให้เสียงยืนยันหนึ่งครั้งตอนเริ่มกด
  if (pressed && !wasPressed) {
    tone(BUZZER_PIN, 1200, 80);
    Serial.println("D2 LOW -> LED ON");
  }
  if (!pressed && wasPressed) {
    Serial.println("D2 HIGH -> LED OFF");
  }
  wasPressed = pressed;
  delay(20);
}
