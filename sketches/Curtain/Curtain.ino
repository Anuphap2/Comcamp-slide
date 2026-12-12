// LAB 2 | Tinkercad simulation only. No physical servo needed.
#include <Servo.h>
Servo curtain;
bool automatic = false;
bool previous = HIGH;
const int LIMIT = 700;

void setup() {
  Serial.begin(9600);
  pinMode(3, INPUT_PULLUP);
  curtain.attach(9);
}

void loop() {
  bool mode = digitalRead(3);
  if (mode == LOW && previous == HIGH) automatic = !automatic;
  previous = mode;
  int knob = analogRead(A1);
  int light = analogRead(A0);
  int angle = map(knob, 0, 1023, 0, 180);
  if (automatic) {
    if (light > LIMIT) angle = 0;
    else angle = 180;
  }
  curtain.write(angle);
  Serial.print(automatic ? "AUTO " : "MANUAL ");
  Serial.print("light:");
  Serial.print(light);
  Serial.print(",angle:");
  Serial.println(angle);
  delay(60);
}
