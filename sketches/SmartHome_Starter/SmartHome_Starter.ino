// LAB 5 (Starter) | NodeMCU ESP8266 · Dual-Mode Smart Home API + IF-THEN Rule + OTA
// [!] กฎเหล็ก: ใช้ไฟ 3V3 เท่านั้น! (ห้ามต่อ 5V / VIN / VU)
// ขา NodeMCU: RGB (R=D1, G=D2, B=D5) · DHT11=D6 · ปุ่ม=D7->GND · LDR+10kΩ=A0
// ภารกิจ ม.ปลาย: ทำครบ 3 TODO ด้านล่าง แล้วทดสอบผ่านมือถือ + อัปเดต OTA v1 -> v2!

#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <ESP8266HTTPUpdateServer.h>
#include <DHT.h>

// === ส่วนตั้งค่า (Config) ===
const char* ROOM_NAME = "Room_Name";      // เปลี่ยน Name เป็นชื่อทีมอังกฤษไม่ซ้ำ
const char* FW_VER    = "v1";             // LAB 5.4 (OTA): เปลี่ยนเป็น "v2" แล้ว Export .bin!
#define USE_LAB_WIFI 0                    // 1 = ลองต่อ Hotspot กลางของพี่ก่อน (ไม่เจอจะตกเป็น AP เอง!)
const char* LAB_SSID  = "SmartHome_25";
const char* LAB_PASS  = "comcamp25";
const char* OTA_USER  = "admin";
// ===========================

const int R = D1, G = D2, B = D5, KEY = D7;
DHT climate(D6, DHT11);
ESP8266WebServer web(80);
ESP8266HTTPUpdateServer otaUpdater;

int light = 0, red = 0, green = 0, blue = 0;
float temp = NAN, hum = NAN;
int mode = 0; // 0=Auto, 1=Focus, 2=Alert, 3=Off
int lightLimit = 400;
bool ruleEnabled = true;
bool ruleHit = false;
unsigned long lastLight = 0, lastAir = 0;
String wifiMode = "AP";

// กฎ IF-THEN (ปรับสดผ่าน /api/control ได้!)
// ตัวอย่าง: IF temp > 30 THEN Alert (สีแดง)
String ruleMetric = "temp";   // "temp", "hum", "light"
String ruleOp     = ">";      // ">", "<"
float  ruleValue  = 30.0;
int    ruleAction = 2;        // 0=Warm, 1=Focus, 2=Alert Red, 3=Off

void rgb(int r, int g, int b) {
  red = r; green = g; blue = b;
  analogWrite(R, r); analogWrite(G, g); analogWrite(B, b);
}

// TODO [LAB 5.3 - Rule Engine]: เติมการเปรียบเทียบค่า metric (light / hum / temp)
bool evaluateRule() {
  if (!ruleEnabled) return false;
  float current = 0;
  if (ruleMetric == "temp") {
    if (isnan(temp)) return false;
    current = temp;
  } else if (ruleMetric == "hum") {
    if (isnan(hum)) return false;
    current = hum;
  } else {
    current = light;
  }

  // ใช้ Hysteresis เล็กน้อยกันไฟกระพริบตรงเส้นขอบ!
  float band = (ruleMetric == "light") ? 25.0 : 0.8;
  if (ruleOp == ">") {
    if (current > ruleValue + band) return true;
    if (current < ruleValue - band) return false;
  } else {
    if (current < ruleValue - band) return true;
    if (current > ruleValue + band) return false;
  }
  return ruleHit; // อยู่ตรงกลาง -> คงสถานะเดิม
}

void applyOutputs() {
  ruleHit = evaluateRule();
  if (ruleHit) {
    if (ruleAction == 0) rgb(255, 145, 50);
    else if (ruleAction == 1) rgb(120, 210, 255);
    else if (ruleAction == 2) rgb(255, 25, 25);
    else rgb(0, 0, 0);
    return;
  }
  if (mode == 0) {
    if (light < lightLimit) rgb(255, 145, 50);
    else rgb(0, 0, 0);
  } else if (mode == 1) {
    rgb(140, 220, 255);
  } else if (mode == 2) {
    rgb(255, 20, 20);
  } else {
    rgb(0, 0, 0);
  }
}

// TODO [LAB 5.2 - JSON API]: เพิ่มฟิลด์ JSON ที่ต้องการให้มือถืออ่าน (เช่น "ruleHit" และ "wifi")
void handleStatus() {
  String json = "{";
  json += "\"team\":\"" + String(ROOM_NAME) + "\",";
  json += "\"ver\":\"" + String(FW_VER) + "\",";
  json += "\"wifi\":\"" + wifiMode + "\",";
  json += "\"temp\":" + (isnan(temp) ? "null" : String(temp, 1)) + ",";
  json += "\"hum\":" + (isnan(hum) ? "null" : String(hum, 0)) + ",";
  json += "\"light\":" + String(light) + ",";
  json += "\"mode\":" + String(mode) + ",";
  json += "\"ruleOn\":" + String(ruleEnabled ? "true" : "false") + ",";
  json += "\"ruleHit\":" + String(ruleHit ? "true" : "false") + ",";
  json += "\"rule\":\"" + ruleMetric + " " + ruleOp + " " + String(ruleValue, 1) + "\"";
  json += "}";
  web.sendHeader("Access-Control-Allow-Origin", "*");
  web.sendHeader("Cache-Control", "no-store");
  web.send(200, "application/json", json);
}

// ตัวอย่างเรียก: POST /api/control?mode=1  หรือ  POST /api/control?metric=light&op=<&val=350&action=2
void handleControl() {
  if (web.hasArg("mode")) mode = constrain(web.arg("mode").toInt(), 0, 3);
  if (web.hasArg("limit")) lightLimit = constrain(web.arg("limit").toInt(), 50, 950);
  if (web.hasArg("metric")) ruleMetric = web.arg("metric");
  if (web.hasArg("op")) ruleOp = (web.arg("op") == "<") ? "<" : ">";
  if (web.hasArg("val")) ruleValue = web.arg("val").toFloat();
  if (web.hasArg("action")) ruleAction = constrain(web.arg("action").toInt(), 0, 3);
  if (web.hasArg("ruleOn")) ruleEnabled = (web.arg("ruleOn") == "1" || web.arg("ruleOn") == "true");
  applyOutputs();
  handleStatus();
}

void setupWiFiDualMode() {
  String apPass = "R" + String(ESP.random() | 0x10000000, HEX);
#if USE_LAB_WIFI
  WiFi.mode(WIFI_STA);
  WiFi.begin(LAB_SSID, LAB_PASS);
  Serial.print("Trying Lab Wi-Fi: " + String(LAB_SSID));
  unsigned long t0 = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - t0 < 8000) {
    delay(400);
    Serial.print(".");
  }
  if (WiFi.status() == WL_CONNECTED) {
    wifiMode = "STA";
    Serial.println("\nConnected! Open: http://" + WiFi.localIP().toString());
    otaUpdater.setup(&web, "/update", OTA_USER, LAB_PASS);
    return;
  }
  Serial.println("\nLab Wi-Fi unavailable -> Auto-fallback to AP mode!");
#endif
  WiFi.mode(WIFI_AP);
  WiFi.softAP(ROOM_NAME, apPass.c_str());
  wifiMode = "AP";
  Serial.println("AP SSID: " + String(ROOM_NAME) + "  PASS: " + apPass);
  Serial.println("Open: http://192.168.4.1  |  OTA: http://192.168.4.1/update");
  otaUpdater.setup(&web, "/update", OTA_USER, apPass.c_str());
}

void setup() {
  Serial.begin(115200);
  pinMode(KEY, INPUT_PULLUP);
  pinMode(R, OUTPUT); pinMode(G, OUTPUT); pinMode(B, OUTPUT);
  analogWriteRange(255);
  climate.begin();
  setupWiFiDualMode();

  // TODO [LAB 5.2]: เพิ่มหน้าเว็บ HTML ง่าย ๆ หรือย้ายไปใช้ UI เต็มใน SmartRoom.ino
  web.on("/", HTTP_GET, []() {
    String html = "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'>";
    html += "<body style='background:#0b172a;color:#eef;font-family:system-ui;padding:20px'>";
    html += "<h2>" + String(ROOM_NAME) + " (" + String(FW_VER) + ")</h2>";
    html += "<p><a style='color:#6ee7b7' href='/api/status'>ดูข้อมูล JSON (/api/status)</a></p>";
    html += "<p>ลองสั่ง: /api/control?mode=1 | /api/control?metric=light&op=&lt;&val=350&action=2</p>";
    html += "<p><a style='color:#93c5fd' href='/update'>อัปเดตไร้สาย OTA (/update)</a></p></body>";
    web.send(200, "text/html; charset=utf-8", html);
  });
  web.on("/api/status", HTTP_GET, handleStatus);
  web.on("/status", HTTP_GET, handleStatus);
  web.on("/api/control", HTTP_GET, handleControl);
  web.on("/api/control", HTTP_POST, handleControl);
  web.begin();
  Serial.println("LAB5 STARTER READY (" + String(FW_VER) + ")");
}

void loop() {
  web.handleClient();
  unsigned long now = millis();

  // ปุ่ม D7 วนโหมด 0 -> 1 -> 2 -> 3
  // รับการเปลี่ยนสถานะเมื่อสัญญาณนิ่ง 30 ms โดยไม่หยุดเว็บ
  static bool lastRead = HIGH, stable = HIGH;
  static unsigned long changedAt = 0;
  bool key = digitalRead(KEY);
  if (key != lastRead) {
    changedAt = now;
    lastRead = key;
  }
  if (key != stable && now - changedAt >= 30) {
    stable = key;
    if (stable == LOW) {
      mode = (mode + 1) % 4;
      Serial.println("D7 -> mode " + String(mode));
      applyOutputs();
    }
  }

  if (now - lastLight >= 150) {
    lastLight = now;
    light = analogRead(A0);
    applyOutputs();
  }
  if (now - lastAir >= 2200) {
    lastAir = now;
    temp = climate.readTemperature();
    hum = climate.readHumidity();
    Serial.printf("[%s] L=%d T=%.1f H=%.0f mode=%d ruleHit=%d\n",
                  wifiMode.c_str(), light, temp, hum, mode, ruleHit);
  }
  // TODO [LAB 5.4]: แก้ FW_VER เป็น "v2" -> Sketch -> Export Compiled Binary -> อัปโหลดผ่าน /update!
}
