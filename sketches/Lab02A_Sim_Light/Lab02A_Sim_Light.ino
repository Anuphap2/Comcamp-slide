// Tinkercad · คงวงจร LED ขา D8 จาก LAB 1
// 5V -> Photoresistor -> จุดร่วม A0 -> R 10 kΩ -> GND
const int LIMIT = 400;

void setup() {
  pinMode(8, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(A0);
  digitalWrite(8, light < LIMIT ? HIGH : LOW);
  Serial.println(light);
  delay(100);
}
