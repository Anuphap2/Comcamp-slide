#include <ESP8266WiFi.h>
#include <ArduinoOTA.h>
#include <DHT.h>

const char* WIFI_SSID = "YOUR_CLASS_WIFI";
const char* WIFI_PASS = "YOUR_CLASS_PASS";
const char* OTA_PASSWORD = "REPLACE_WITH_A_CLASS_DEMO_PASSWORD";
const float THRESHOLD = 30.0;
const char* VERSION = "v1";
DHT dht(D5, DHT11);

void setup() {
  Serial.begin(115200);
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, HIGH);
  dht.begin();
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  ArduinoOTA.setHostname("comcamp-ta");
  ArduinoOTA.setPassword(OTA_PASSWORD);
  Serial.println(VERSION);
}

void loop() {
  static bool otaReady = false;
  static unsigned long lastRead = 0;
  if (!otaReady && WiFi.status() == WL_CONNECTED) {
    ArduinoOTA.begin();
    otaReady = true;
    Serial.print("OTA ready: ");
    Serial.println(WiFi.localIP());
  }
  if (otaReady) {
    ArduinoOTA.handle();
  }

  const unsigned long now = millis();
  if (now - lastRead >= 2000) {
    lastRead = now;
    const float tempC = dht.readTemperature();
    const bool alert = !isnan(tempC) && tempC > THRESHOLD;
    digitalWrite(LED_BUILTIN, alert ? LOW : HIGH);
    Serial.print(VERSION);
    Serial.print(" | Temperature: ");
    Serial.println(tempC, 1);
  }
}
