// LAB 4 | Uno R3. Keep the LAB 3 common-cathode RGB with one resistor per colour.
// DHT11 module: VCC -> 5V, DATA -> D4, GND -> GND. Check the actual labels.
#include <DHT.h>
DHT room(4, DHT11);
const float HOT = 30.0;  // Change only this number to test both outcomes.

void setup() {
  Serial.begin(9600);
  for (int pin = 9; pin <= 11; pin++) pinMode(pin, OUTPUT);
  room.begin();
}

void loop() {
  delay(2200);
  float temp = room.readTemperature();
  float humidity = room.readHumidity();
  bool missing = isnan(temp) || isnan(humidity);
  bool warm = !missing && temp > HOT;
  analogWrite(9, warm ? 180 : 0);
  analogWrite(10, !missing && !warm ? 130 : 0);
  analogWrite(11, missing ? 100 : 0);
  if (missing) {
    Serial.println("DHT ERROR: check D4, VCC and GND");
    return;
  }
  Serial.print(temp); Serial.print(" C | ");
  Serial.print(humidity); Serial.println(warm ? " %RH | HOT" : " %RH | OK");
}
