const int LIGHT_PIN = A0;
const int DARK_ON = 300;
const int BRIGHT_OFF = 400;
bool alertOn = false;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  const int raw = analogRead(LIGHT_PIN);
  if (raw <= DARK_ON) {
    alertOn = true;
  } else if (raw >= BRIGHT_OFF) {
    alertOn = false;
  }

  digitalWrite(LED_BUILTIN, alertOn ? HIGH : LOW);
  Serial.print("light:");
  Serial.print(raw);
  Serial.print("\ton:");
  Serial.print(DARK_ON);
  Serial.print("\toff:");
  Serial.println(BRIGHT_OFF);
  delay(100);
}
