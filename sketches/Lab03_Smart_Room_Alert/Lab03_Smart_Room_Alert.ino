// LAB 3 · Smart Room Alert (DHT11 + 2 LEDs + Buzzer · Zero-Solder!)
// D4 = DHT11 DATA | D8 = LED เขียว (+220R) | D9 = LED แดง (+220R) | D11 = Buzzer
#include <DHT.h>

const int DHT_PIN    = 4;
const int GREEN_LED  = 8;
const int RED_LED    = 9;
const int BUZZER_PIN = 11;

// ทดสอบ 2 ด้าน: ตั้งต่ำกว่าอุณหภูมิห้อง 1 C (เตือน) และสูงกว่า 1 C (ปกติ)
const float TEMP_THRESHOLD = 30.0;

DHT dht(DHT_PIN, DHT11);

void setup() {
  pinMode(GREEN_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);  // DHT11 อ่านได้เร็วสุดทุก 2 วินาที
  const float temp = dht.readTemperature();
  const float hum  = dht.readHumidity();

  if (isnan(temp) || isnan(hum)) {
    digitalWrite(GREEN_LED, LOW);
    digitalWrite(RED_LED, LOW);
    Serial.println("DHT ERROR: check 5V, GND and D4");
    return;
  }

  const bool isHot = temp > TEMP_THRESHOLD;
  digitalWrite(RED_LED, isHot ? HIGH : LOW);
  digitalWrite(GREEN_LED, isHot ? LOW : HIGH);
  if (isHot) {
    tone(BUZZER_PIN, 1400, 180);  // ปี๊บเตือนสั้น ๆ
  }

  Serial.print("Temp: "); Serial.print(temp, 1);
  Serial.print(" C | Hum: "); Serial.print(hum, 0);
  Serial.print(" %RH | Status: ");
  Serial.println(isHot ? "HOT ALERT!" : "OK");
}
