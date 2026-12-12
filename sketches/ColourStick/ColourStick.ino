// Uno. VRx A0, VRy A1, SW D2. Common cathode RGB with resistors.
bool locked = false, wasDown = false;
void setup() {
  pinMode(2, INPUT_PULLUP);
  Serial.begin(9600);
}
void loop() {
  int x = analogRead(A0), y = analogRead(A1);
  bool down = digitalRead(2) == LOW;
  if (down && !wasDown) locked = !locked;
  wasDown = down;
  if (!locked) {
    analogWrite(9, x / 4);
    analogWrite(10, y / 4);
    analogWrite(11, 255 - x / 4);
  }
  Serial.print("X:"); Serial.print(x);
  Serial.print(" Y:"); Serial.print(y);
  Serial.print(" Lock:"); Serial.println(locked ? 1023 : 0);
  delay(60);
}
