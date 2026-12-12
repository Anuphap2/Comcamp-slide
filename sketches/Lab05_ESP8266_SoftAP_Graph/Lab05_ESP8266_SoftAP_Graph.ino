// LAB 5 · SoftAP + Captive Portal + Live Sparkline Graph (ESP8266 · 3.3V USB Only!)
// บอร์ดปล่อย Wi-Fi เอง ไม่ต้องพึ่งเราเตอร์! ต่อ Wi-Fi แล้วเด้งหน้าเว็บกราฟสดอัตโนมัติ
// D5 = DHT11 (3V3) | A0 = LDR+10k (3V3 ONLY!) | D7 = LED (+220R)
#include <ESP8266WiFi.h>
#include <DNSServer.h>
#include <ESP8266WebServer.h>
#include <DHT.h>

const char* AP_SSID = "ComCamp_T01";   // เปลี่ยนเลขทีม T01..T10 ให้ไม่ซ้ำเพื่อน!
const char* AP_PASS = "12345678";      // รหัสผ่านอย่างน้อย 8 ตัวอักษร

const int LED_PIN    = D7;
const int LIGHT_PIN  = A0;
const int DARK_ON    = 350;
const int BRIGHT_OFF = 450;

DHT dht(D5, DHT11);
DNSServer dnsServer;
ESP8266WebServer server(80);

float tempC = NAN, humidity = NAN;
int lightRaw = 500;
bool ledOn = false;
unsigned long lastRead = 0;

// Ring Buffer เก็บประวัติค่าแสง 20 จุดล่าสุดไว้วาดกราฟสดแบบ Offline 100%
const int HIST_N = 20;
int lightHist[HIST_N];
int histPos = 0;

const char PORTAL_HTML[] PROGMEM = R"rawliteral(
<!doctype html><html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ComCamp #25 · SoftAP Live Graph</title>
<style>
body{margin:0;font-family:system-ui,sans-serif;background:#0b192c;color:#f1f5f9;padding:16px}
.wrap{max-width:420px;margin:0 auto;display:grid;gap:12px}
.card{background:#12263f;border:1px solid #223c5e;border-radius:14px;padding:14px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.val{font:700 26px monospace;color:#7dd3fc}.lbl{font-size:12px;color:#94a3b8}
svg{width:100%;height:110px;background:#07111f;border-radius:10px;border:1px solid #1e293b}
</style></head><body><div class="wrap">
<h2 style="margin:0">ComCamp #25 · SoftAP Station</h2>
<div class="grid">
  <div class="card"><div class="lbl">อุณหภูมิ (DHT11)</div><div class="val" id="t">--</div></div>
  <div class="card"><div class="lbl">ความชื้น</div><div class="val" id="h">--</div></div>
</div>
<div class="card">
  <div style="display:flex;justify-content:space-between;align-items:baseline">
    <div><div class="lbl">ระดับแสง A0 (0-1023)</div><div class="val" id="l" style="color:#fbbf24">--</div></div>
    <div class="lbl" id="st">LED: --</div>
  </div>
  <svg viewBox="0 0 300 90" style="margin-top:8px">
    <polyline id="line" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round" points=""/>
  </svg>
</div></div>
<script>
async function tick(){
  const d = await (await fetch('/api/status')).json();
  t.textContent = d.temp===null ? '--' : d.temp+' °C';
  h.textContent = d.hum===null  ? '--' : d.hum+' %';
  l.textContent = d.light;
  st.textContent = 'LED: '+(d.led?'เปิด (มืด)':'ปิด (สว่าง)');
  const pts = d.hist.map((v,i)=>`${Math.round(i*300/19)},${Math.round(84 - v*76/1023)}`).join(' ');
  line.setAttribute('points', pts);
}
tick(); setInterval(tick, 1000);
</script></body></html>
)rawliteral";

void handleStatus() {
  String json = "{";
  json += "\"temp\":" + (isnan(tempC) ? String("null") : String(tempC, 1)) + ",";
  json += "\"hum\":"  + (isnan(humidity) ? String("null") : String(humidity, 0)) + ",";
  json += "\"light\":" + String(lightRaw) + ",";
  json += "\"led\":" + String(ledOn ? "true" : "false") + ",";
  json += "\"hist\":[";
  for (int i = 0; i < HIST_N; i++) {
    int idx = (histPos + i) % HIST_N;
    json += String(lightHist[idx]);
    if (i < HIST_N - 1) json += ",";
  }
  json += "]}";
  server.send(200, "application/json; charset=utf-8", json);
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
  dht.begin();
  for (int i = 0; i < HIST_N; i++) lightHist[i] = 500;

  // เปิดโหมด SoftAP ให้บอร์ดปล่อย Wi-Fi เอง + DNS Captive Portal (IP: 192.168.4.1)
  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASS);
  dnsServer.start(53, "*", WiFi.softAPIP());

  server.on("/", [](){ server.send_P(200, "text/html; charset=utf-8", PORTAL_HTML); });
  server.on("/api/status", handleStatus);
  server.onNotFound([](){
    server.sendHeader("Location", "http://192.168.4.1/", true);
    server.send(302, "text/plain", "");
  });
  server.begin();
  Serial.print("SoftAP Ready! Join Wi-Fi: "); Serial.print(AP_SSID);
  Serial.print(" -> http://"); Serial.println(WiFi.softAPIP());
}

void loop() {
  dnsServer.processNextRequest(); // ตอบ DNS ให้มือถือเด้งหน้าเว็บเอง
  server.handleClient();

  if (millis() - lastRead >= 1000) {
    lastRead = millis();
    tempC = dht.readTemperature();
    humidity = dht.readHumidity();
    lightRaw = analogRead(LIGHT_PIN);
    lightHist[histPos] = lightRaw;
    histPos = (histPos + 1) % HIST_N;

    // Hysteresis 2 เกณฑ์ (Offline Fallback)
    if (lightRaw <= DARK_ON) ledOn = true;
    else if (lightRaw >= BRIGHT_OFF) ledOn = false;
    digitalWrite(LED_PIN, ledOn ? HIGH : LOW);

    Serial.printf("T=%.1fC H=%.0f%% Light=%d LED=%s\n", tempC, humidity, lightRaw, ledOn ? "ON" : "OFF");
  }
}
