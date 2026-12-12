// LAB 3 | D2 bell, D3 start, D8 passive piezo, A1 knob, RGB 9/10/11
void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
}
void loop() {
  int knob = analogRead(A1);
  int level = map(knob, 0, 1023, 0, 255);
  analogWrite(9, level);
  analogWrite(10, 0);
  analogWrite(11, 0);
  if (digitalRead(2) == LOW) tone(8, 880, 80);
  Serial.print("knob:");
  Serial.print(knob);
  Serial.print(",start:");
  Serial.println(digitalRead(3));
  delay(120);
}
