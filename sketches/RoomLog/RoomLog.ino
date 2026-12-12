// Uno. DHT11 module DATA D4. Press joystick SW D2 to request a summary.
#include <DHT.h>
DHT sensor(4, DHT11);
const int SAMPLE_MS = 2500;
unsigned long last = 0;
int count = 0;
float lowTemp, highTemp, sumRH = 0;
bool wasDown = false;
void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  sensor.begin();
}
void loop() {
  if (millis() - last >= SAMPLE_MS) {
    last = millis();
    float t = sensor.readTemperature();
    float rh = sensor.readHumidity();
    if (isnan(t) || isnan(rh)) Serial.println("DHT ERROR");
    else {
      if (!count || t < lowTemp) lowTemp = t;
      if (!count || t > highTemp) highTemp = t;
      sumRH += rh;
      count++;
      Serial.print(count); Serial.print(" T="); Serial.print(t);
      Serial.print(" RH="); Serial.println(rh);
    }
  }
  bool down = digitalRead(2) == LOW;
  if (down && !wasDown) {
    if (count) {
      Serial.print("Min="); Serial.print(lowTemp);
      Serial.print(" Max="); Serial.print(highTemp);
      Serial.print(" AvgRH="); Serial.println(sumRH / count);
    } else Serial.println("WAIT");
  }
  wasDown = down;
  delay(30);
}
