// LAB 6–7 · 2-Way Digital Twin + PWM Dimmer + Physical Button (ESP8266 · 3.3V USB Only!)
// ต่อเพิ่มจาก LAB 5: ปุ่มกด -> D6 & GND (INPUT_PULLUP) | Buzzer (+) -> D2, (-) -> GND
#include <ESP8266WiFi.h>
#include <DNSServer.h>
#include <ESP8266WebServer.h>
#include <DHT.h>
#include <ESP8266HTTPUpdateServer.h>

// LAB 6 ส่ง v1 ด้วย USB จากนั้น LAB 7 แก้บรรทัดเดียวเป็น 2 แล้ว Export Compiled Binary
const int VERSION = 1;
static_assert(VERSION == 1 || VERSION == 2, "Choose version 1 or 2");
const int START_BRIGHTNESS = VERSION == 1 ? 80 : 30;
ESP8266HTTPUpdateServer updater;
char updatePassword[17];

const char* AP_SSID = "ComCamp_T01";
const char* AP_PASS = "12345678";

const int LED_PIN    = D7; // รองรับ PWM (analogWrite 0-1023)
const int BTN_PIN    = D6; // ปุ่มกดจริงบนบอร์ด (INPUT_PULLUP)
const int BUZZER_PIN = D2;
const int LIGHT_PIN  = A0;

DHT dht(D5, DHT11);
DNSServer dnsServer;
ESP8266WebServer server(80);

float tempC = NAN, humidity = NAN;
int lightRaw = 500;
int threshold = 400;         // ปรับเกณฑ์สดจากมือถือ
int brightness = START_BRIGHTNESS;         // ปรับความสว่าง LED 0-100% ด้วย PWM
bool autoMode = true;
bool ledOn = false;
int btnPressCount = 0;       // นับการกดปุ่มจริงบนบอร์ดซิงก์ขึ้นมือถือ!
bool lastBtnState = HIGH;
unsigned long lastRead = 0, lastBtnMs = 0;

const int HIST_N = 20;
int lightHist[HIST_N];
int histPos = 0;

void applyLedOutput() {
  int pwmVal = ledOn ? map(brightness, 0, 100, 0, 1023) : 0;
  analogWrite(LED_PIN, pwmVal);
}

const char TWIN_HTML[] PROGMEM = R"rawliteral(
<!doctype html><html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ComCamp #25 · Digital Twin</title>
<style>
body{margin:0;font-family:system-ui,sans-serif;background:#0b192c;color:#f1f5f9;padding:15px}
.wrap{max-width:420px;margin:0 auto;display:grid;gap:11px}
.card{background:#12263f;border:1px solid #223c5e;border-radius:14px;padding:13px}
.grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center}
.val{font:700 22px monospace;color:#7dd3fc}.lbl{font-size:11px;color:#94a3b8}
button{padding:10px 12px;border-radius:10px;border:none;font-weight:700;cursor:pointer;font-size:14px}
.on{background:#ea580c;color:#fff}.off{background:#1e293b;color:#cbd5e1;border:1px solid #334155}
.teal{background:#00878f;color:#fff} input[type=range]{width:100%;accent-color:#f59e0b}
svg{width:100%;height:76px;background:#07111f;border-radius:9px;border:1px solid #1e293b}
</style></head><body><div class="wrap">
<h2 style="margin:0">ComCamp #25 · <span id="version">…</span></h2>
<div class="grid">
  <div class="card"><div class="lbl">อุณหภูมิ</div><div class="val" id="t">--</div></div>
  <div class="card"><div class="lbl">ความชื้น</div><div class="val" id="h">--</div></div>
  <div class="card"><div class="lbl">แสง A0</div><div class="val" id="l" style="color:#fbbf24">--</div></div>
</div>
<div class="card">
  <div style="display:flex;justify-content:space-between;margin-bottom:6px">
    <span class="lbl" id="twin">ปุ่ม D6 บนบอร์ดถูกกด: 0 ครั้ง</span>
    <span class="lbl" id="st" style="color:#6ee7b7">--</span>
  </div>
  <svg viewBox="0 0 300 70"><polyline id="line" fill="none" stroke="#38bdf8" stroke-width="2.8" points=""/></svg>
</div>
<div class="card" style="display:grid;gap:9px">
  <div style="display:flex;gap:8px">
    <button id="mBtn" class="teal" style="flex:1" onclick="cmd('mode=toggle')">AUTO</button>
    <button id="lBtn" class="off" style="flex:1" onclick="cmd('led=toggle')">LED: ปิด</button>
  </div>
  <button class="on" onclick="cmd('beep=1')">ส่งเสียง Buzzer เรียกบนบอร์ด</button>
  <label class="lbl">ความสว่าง PWM (D7): <strong id="bv">…</strong></label>
  <input type="range" min="10" max="100" step="5" disabled id="br" onchange="cmd('bright='+this.value)">
  <label class="lbl">ค่ากลาง AUTO (เปิด −50 / ปิด +50): <strong id="thv">400</strong></label>
  <input type="range" min="150" max="850" step="10" value="400" id="th" onchange="cmd('th='+this.value)">
</div></div>
<script>
async function sync(){
  const d = await (await fetch('/api/status')).json();
  document.getElementById('version').textContent = 'v'+d.version+' · เริ่ม '+d.start+'%';
  br.disabled = false;
  if (document.activeElement !== br) br.value = d.bright;
  t.textContent = d.temp===null ? '--' : d.temp+'°';
  h.textContent = d.hum===null  ? '--' : d.hum+'%';
  l.textContent = d.light;
  twin.textContent = 'ปุ่ม D6 บนบอร์ดถูกกด: '+d.btnCount+' ครั้ง';
  st.textContent = (d.auto?'AUTO':'MANUAL')+' · '+(d.led?'ON '+d.bright+'%':'OFF');
  mBtn.textContent = 'โหมด: '+(d.auto?'AUTO':'MANUAL');
  lBtn.textContent = 'LED: '+(d.led?'เปิด':'ปิด'); lBtn.className = d.led?'on':'off';
  br.value = d.bright; bv.textContent = d.bright+'%';
  th.value = d.threshold; thv.textContent = d.threshold;
  line.setAttribute('points', d.hist.map((v,i)=>`${Math.round(i*300/19)},${Math.round(64-v*58/1023)}`).join(' '));
}
async function cmd(q){ await fetch('/api/control?'+q); sync(); }
sync(); setInterval(sync, 1000);
</script></body></html>
)rawliteral";

void handleStatus() {
  String json = "{";
  json += "\"version\":" + String(VERSION) + ",";
  json += "\"start\":" + String(START_BRIGHTNESS) + ",";
  json += "\"temp\":" + (isnan(tempC) ? String("null") : String(tempC, 1)) + ",";
  json += "\"hum\":"  + (isnan(humidity) ? String("null") : String(humidity, 0)) + ",";
  json += "\"light\":" + String(lightRaw) + ",";
  json += "\"led\":" + String(ledOn ? "true" : "false") + ",";
  json += "\"auto\":" + String(autoMode ? "true" : "false") + ",";
  json += "\"bright\":" + String(brightness) + ",";
  json += "\"threshold\":" + String(threshold) + ",";
  json += "\"btnCount\":" + String(btnPressCount) + ",";
  json += "\"hist\":[";
  for (int i = 0; i < HIST_N; i++) {
    json += String(lightHist[(histPos + i) % HIST_N]);
    if (i < HIST_N - 1) json += ",";
  }
  json += "]}";
  server.send(200, "application/json; charset=utf-8", json);
}

void handleControl() {
  if (server.hasArg("mode"))   autoMode = !autoMode;
  if (server.hasArg("led"))    { autoMode = false; ledOn = !ledOn; }
  if (server.hasArg("bright")) brightness = constrain(server.arg("bright").toInt(), 10, 100);
  if (server.hasArg("th"))     threshold = constrain(server.arg("th").toInt(), 100, 900);
  if (server.hasArg("beep"))   tone(BUZZER_PIN, 1500, 200);
  applyLedOutput();
  handleStatus();
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
  analogWriteRange(1023);
  pinMode(BTN_PIN, INPUT_PULLUP);
  pinMode(BUZZER_PIN, OUTPUT);
  dht.begin();
  for (int i = 0; i < HIST_N; i++) lightHist[i] = 500;

  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASS);
  // เปิดตัวอัปเดตเฉพาะ v1 บน Wi-Fi ของโต๊ะ ใช้รหัสใหม่ทุกครั้งที่บูต
  if (VERSION == 1) {
    snprintf(updatePassword, sizeof(updatePassword), "%08lx%08lx",
             (unsigned long)os_random(), (unsigned long)os_random());
    updater.setup(&server, "/update", "team", updatePassword);
    Serial.printf("OTA user: team | password: %s\n", updatePassword);
  }
  Serial.printf("v%d | start %d%%\n", VERSION, START_BRIGHTNESS);
  dnsServer.start(53, "*", WiFi.softAPIP());
  server.on("/", [](){ server.send_P(200, "text/html; charset=utf-8", TWIN_HTML); });
  server.on("/api/status", handleStatus);
  server.on("/api/control", handleControl);
  server.onNotFound([](){ server.sendHeader("Location", "http://192.168.4.1/", true); server.send(302, "text/plain", ""); });
  server.begin();
  Serial.println("Digital Twin Ready -> http://192.168.4.1");
}

void loop() {
  if (VERSION == 1 && Serial.available() && Serial.read() == '?') {
    Serial.printf("OTA user: team | password: %s\n", updatePassword);
  }
  dnsServer.processNextRequest();
  server.handleClient();

  // อ่านปุ่มกดจริงบนบอร์ด (Non-blocking Debounce) -> ซิงก์ขึ้นมือถือทันที!
  bool curBtn = digitalRead(BTN_PIN);
  if (curBtn == LOW && lastBtnState == HIGH && millis() - lastBtnMs > 220) {
    lastBtnMs = millis();
    btnPressCount++;
    autoMode = false;
    ledOn = !ledOn;
    applyLedOutput();
    tone(BUZZER_PIN, 1800, 90);
    Serial.printf("[PHYSICAL BTN D6] Press #%d -> LED=%s\n", btnPressCount, ledOn ? "ON" : "OFF");
  }
  lastBtnState = curBtn;

  if (millis() - lastRead >= 1000) {
    lastRead = millis();
    tempC = dht.readTemperature();
    humidity = dht.readHumidity();
    lightRaw = analogRead(LIGHT_PIN);
    lightHist[histPos] = lightRaw;
    histPos = (histPos + 1) % HIST_N;

    if (autoMode) {
      if (lightRaw <= threshold - 50) ledOn = true;
      else if (lightRaw >= threshold + 50) ledOn = false;
      applyLedOutput();
    }
  }
}
