// Independent project | Uno R3. Keep the RGB from LAB 3 (common cathode with resistors).
// Choose ONE: 1 = optional microphone AO on A1, 2 = LAB 3 LDR circuit on A0,
// 3 = LAB 3 DHT11 DATA on D4. Change the limit after measuring your own data.
#include <DHT.h>
DHT climate(4, DHT11);
const int SOURCE = 1;
const int LIMIT = 80;
const int REQUIRED = 3;  // Consecutive readings needed to trigger
const bool BELOW = false;  // true for low-light alert
int streak = 0;

float sense() {
  if (SOURCE == 3) {
    delay(2200);
    return climate.readTemperature();
  }
  if (SOURCE == 2) {
    delay(200);
    return analogRead(A0);
  }
  int lo = 1023, hi = 0;
  unsigned long start = millis();
  while (millis() - start < 200) {
    int v = analogRead(A1);
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  return hi - lo;
}

void setup() {
  Serial.begin(9600);
  if (SOURCE == 3) climate.begin();
  for (int pin = 9; pin <= 11; pin++) pinMode(pin, OUTPUT);
}

void loop() {
  float value = sense();
  bool past = BELOW ? value < LIMIT : value > LIMIT;
  if (!past || isnan(value)) streak = 0;
  else if (streak < REQUIRED) streak++;
  bool alert = streak >= REQUIRED;
  analogWrite(9, alert ? 190 : 0);
  analogWrite(10, !alert && !isnan(value) ? 130 : 0);
  analogWrite(11, isnan(value) ? 180 : 0);
  Serial.print("Value:"); Serial.print(value);
  Serial.print(" Count:"); Serial.print(streak);
  Serial.println(isnan(value) ? " ERROR" : alert ? " ALERT" : " OK");
}
