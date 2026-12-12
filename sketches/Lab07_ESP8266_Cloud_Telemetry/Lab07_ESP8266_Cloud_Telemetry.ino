// LAB 7 · Cloud Telemetry -> จอใหญ่กลางห้อง (TA Live Dashboard / Google Apps Script)
// ใช้วงจรเดิมจาก LAB 6 เป๊ะ ไม่ต้องย้ายสาย! (DHT11=D5, A0=LDR 3V3, ปุ่ม=D6, LED=D7, Buzzer=D2)
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <WiFiClientSecure.h>
#include <DHT.h>

// ==================== 1. แก้ค่าของทีมตรงนี้ 4 บรรทัด ====================
const char* WIFI_SSID   = "TA_HOTSPOT";     // ชื่อ Wi-Fi ห้องเรียน (2.4 GHz)
const char* WIFI_PASS   = "mju25700";       // รหัสผ่าน Wi-Fi
const char* TEAM_ID     = "TEAM_01";        // เปลี่ยนชื่อทีม: TEAM_01 .. TEAM_10
const char* SENSOR_TYPE = "LDR";            // "LDR", "SOUND", "WATER"
const char* GAS_URL     = "https://script.google.com/macros/s/PASTE_TA_SCRIPT_ID_HERE/exec";
String currentZone      = "Desk_01";        // ชื่อจุดวัด (พิมพ์เปลี่ยนผ่าน Serial Monitor ได้!)
const unsigned long AUTO_SEND_MS = 15000;   // ส่งอัตโนมัติทุก 15 วิ (ตั้ง 0 ถ้าอยากส่งเฉพาะตอนกดปุ่ม D6)
// =========================================================================

const int DHT_PIN    = D5;
const int ANALOG_PIN = A0;
const int BTN_PIN    = D6;
const int LED_PIN    = D7;
const int BUZZER_PIN = D2;

DHT dht(DHT_PIN, DHT11);
unsigned long lastAutoSend = 0;

void beepSuccess() { tone(BUZZER_PIN, 1600, 90); delay(120); tone(BUZZER_PIN, 2100, 120); }
void beepError()   { tone(BUZZER_PIN, 350, 350); }

String urlEncode(const String& str) {
  String out = ""; const char* hex = "0123456789ABCDEF";
  for (unsigned int i = 0; i < str.length(); i++) {
    unsigned char c = (unsigned char)str.charAt(i);
    if (isalnum(c) || c=='-' || c=='_' || c=='.' || c=='~') out += (char)c;
    else if (c == ' ') out += "%20";
    else { out += '%'; out += hex[(c >> 4) & 0xF]; out += hex[c & 0xF]; }
  }
  return out;
}

void sendTelemetry(const String& zoneName) {
  if (WiFi.status() != WL_CONNECTED) { Serial.println("[Wi-Fi] Not connected!"); beepError(); return; }
  float temp = dht.readTemperature(); if (isnan(temp)) temp = -1;
  float hum  = dht.readHumidity();    if (isnan(hum))  hum  = -1;
  int rawVal = analogRead(ANALOG_PIN);
  int pctVal = map(constrain(rawVal, 0, 1023), 0, 1023, 0, 100);

  String url = String(GAS_URL) + "?action=log"
             + "&team="   + urlEncode(TEAM_ID)
             + "&zone="   + urlEncode(zoneName)
             + "&temp="   + String(temp, 1)
             + "&hum="    + String(hum, 0)
             + "&sensor=" + urlEncode(SENSOR_TYPE)
             + "&raw="    + String(rawVal)
             + "&pct="    + String(pctVal)
             + "&rssi="   + String(WiFi.RSSI());

  WiFiClientSecure client;
  client.setInsecure();              // รองรับ HTTPS ของ Google Apps Script
  client.setBufferSizes(1024, 1024); // ประหยัด RAM ป้องกัน TLS ล่มบน ESP8266

  HTTPClient http;
  http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
  http.setTimeout(10000);

  Serial.println(">>> Pushing to Classroom Big Screen: " + zoneName);
  if (http.begin(client, url)) {
    int code = http.GET();
    String body = http.getString();
    http.end();
    if (code == HTTP_CODE_OK && body.indexOf("\"status\":\"ok\"") >= 0) {
      Serial.println("[OK] Sent! " + body);
      digitalWrite(LED_PIN, HIGH); beepSuccess(); delay(250); digitalWrite(LED_PIN, LOW);
    } else {
      Serial.println("[ERR] HTTP " + String(code) + " -> " + body.substring(0, 90));
      beepError();
    }
  } else {
    Serial.println("[ERR] Connection failed!");
    beepError();
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(BTN_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  dht.begin();
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(true);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.println("Connecting to Wi-Fi. Local light alert active.");
}

// ใช้ไฟ D7 แจ้งเตือนในโหมดออฟไลน์ ระหว่างเชื่อมต่อ Wi-Fi
void updateOfflineLight() {
  static bool dark = false;
  static unsigned long lastRead = 0;
  if (millis() - lastRead < 100) return;
  lastRead = millis();
  const int light = analogRead(ANALOG_PIN);
  if (light <= 300) dark = true;
  else if (light >= 400) dark = false;
  digitalWrite(LED_PIN, dark ? HIGH : LOW);
}

void loop() {
  static bool connected = false;
  const bool online = WiFi.status() == WL_CONNECTED;
  if (online != connected) {
    connected = online;
    digitalWrite(LED_PIN, LOW);
    Serial.println(online ? "Wi-Fi connected" : "Offline: local light alert active");
    lastAutoSend = millis();
  }
  if (!online) {
    updateOfflineLight();
    return;
  }

  // กดปุ่ม D6 เพื่อยิงค่าขึ้นจอใหญ่กลางห้องทันที!
  if (digitalRead(BTN_PIN) == LOW) {
    delay(50);
    if (digitalRead(BTN_PIN) == LOW) {
      sendTelemetry(currentZone);
      while (digitalRead(BTN_PIN) == LOW) delay(10);
    }
  }
  // พิมพ์ชื่อโซนใหม่ใน Serial Monitor (115200) แล้วกด Enter เพื่อยิงทันที
  if (Serial.available() > 0) {
    String z = Serial.readStringUntil('\n'); z.trim();
    if (z.length() > 0) { currentZone = z; sendTelemetry(currentZone); }
  }
  if (AUTO_SEND_MS > 0 && millis() - lastAutoSend >= AUTO_SEND_MS) {
    lastAutoSend = millis();
    sendTelemetry(currentZone);
  }
}
