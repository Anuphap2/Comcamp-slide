// LAB 5 | Uno R3. Microphone AO -> A1. 10k knob centre -> A2.
// RGB R/G/B -> 9/10/11, one resistor per channel, common cathode to GND.
void setup() {
  Serial.begin(9600);
  for (int pin = 9; pin <= 11; pin++) pinMode(pin, OUTPUT);
}

void loop() {
  int limit = analogRead(A2);
  int lo = 1023, hi = 0;
  analogRead(A1);
  unsigned long start = millis();
  while (millis() - start < 200) {
    int v = analogRead(A1);
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  int sound = hi - lo;  // Relative swing, not dB.
  bool loud = sound > limit;
  analogWrite(9, loud ? 200 : 0);
  analogWrite(10, loud ? 55 : 100);
  analogWrite(11, loud ? 0 : 125);
  Serial.print("Sound:"); Serial.print(sound);
  Serial.print(" Limit:"); Serial.println(limit);
}
