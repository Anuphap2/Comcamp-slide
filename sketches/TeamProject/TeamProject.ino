// ComCamp #25 / NodeMCU 1.0. D6 and D5 each have their own pushbutton to GND.
// Edit the rules here. 1 = occupancy, 2 = first to target, 3 = total votes.
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const int MODE = 1;
const int LIMIT = 5;
const int STEP = 1;
const char* TEAM = "Team_01";
const char* TITLE = "ห้องอ่านหนังสือ";
const char* LEFT = "คนในห้อง";
const char* RIGHT = "ที่ว่าง";
static_assert(MODE >= 1 && MODE <= 3 && LIMIT >= 1 && LIMIT <= 99 && STEP >= 1 && STEP <= LIMIT, "Check rules");

int a = 0, b = 0;
ESP8266WebServer web(80);

bool finished() {
  if (MODE == 2) return a >= LIMIT || b >= LIMIT;
  if (MODE == 3) return a + b >= LIMIT;
  return false;
}

void applyRule(bool first) {
  if (finished()) return;
  if (MODE == 1) {
    // Count one group only when the whole group fits.
    int next = a + (first ? STEP : -STEP);
    if (next >= 0 && next <= LIMIT) a = next;
  } else if (first) {
    a += STEP;
  } else {
    b += STEP;
  }
}

struct Button {
  bool previous = HIGH, stable = HIGH;
  unsigned long changedAt = 0;
  bool pressed(int pin) {
    bool raw = digitalRead(pin);
    if (raw != previous) { previous = raw; changedAt = millis(); }
    if (raw == stable || millis() - changedAt < 40) return false;
    stable = raw;
    return stable == LOW;
  }
};
Button firstButton, secondButton;

const char PAGE[] PROGMEM = R"HTML(<!doctype html><html lang="th">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ComCamp • Team Project</title>
<style>
body{background:#0d233a;color:white;text-align:center;max-width:550px;margin:8vh auto;padding:16px;font:18px system-ui}
main{display:grid;grid-template-columns:1fr 1fr;gap:12px}
section{background:white;color:#14304a;padding:22px 8px;border-radius:16px;overflow-wrap:anywhere}
b{display:block;font-size:52px;color:#046c68}p{color:#77e9d4}h1{overflow-wrap:anywhere}
</style>
<h1 id="title"></h1>
<main><section><span id="left"></span><b id="a">—</b></section>
<section><span id="right"></span><b id="b">—</b></section></main>
<p id="result" aria-live="polite">กำลังเชื่อมต่อ</p><small id="rule"></small>
<script>
const put=(id,value)=>document.getElementById(id).textContent=value;
async function tick(){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),4000);
  try{
    const response=await fetch('/status',{cache:'no-store',signal:controller.signal});
    const data=await response.json();
    for(const name of ['title','left','right','a','b','result','rule'])put(name,data[name]);
  }catch{put('result','ข้อมูลอาจเก่า ตรวจ Wi-Fi ทีม')}
  finally{clearTimeout(timer);setTimeout(tick,1000)}
}
tick();
</script></html>)HTML";

String quoteText(const char* value) {
  String text(value);
  text.replace("\\", "\\\\");
  text.replace("\"", "\\\"");
  return "\"" + text + "\"";
}

void sendStatus() {
  String result;
  if (MODE == 1) result = a + STEP > LIMIT ? "รับเพิ่มอีกกลุ่มไม่ได้" : "เข้าได้";
  else if (!finished()) result = MODE == 2 ? "กำลังแข่ง" : "เปิดโหวต";
  else if (a == b) result = "เสมอ";
  else result = String("ชนะ • ") + (a > b ? LEFT : RIGHT);
  String rule = String(MODE == 1 ? "ความจุ " : MODE == 2 ? "ชนะที่ " : "ปิดเมื่อรวม ") + LIMIT;
  rule += String(" · ครั้งละ ") + STEP;
  String body = "{\"title\":" + quoteText(TITLE) + ",\"left\":" + quoteText(LEFT)
    + ",\"right\":" + quoteText(RIGHT) + ",\"a\":" + a
    + ",\"b\":" + (MODE == 1 ? LIMIT - a : b) + ",\"result\":" + quoteText(result.c_str())
    + ",\"rule\":" + quoteText(rule.c_str()) + "}";
  web.sendHeader("Cache-Control", "no-store");
  web.send(200, "application/json", body);
}

void setup() {
  Serial.begin(115200);
  pinMode(D6, INPUT_PULLUP);
  pinMode(D5, INPUT_PULLUP);
  WiFi.mode(WIFI_AP);
  String password = "P" + String(ESP.random() | 0x10000000, HEX);
  if (!WiFi.softAP(TEAM, password.c_str())) { Serial.println("WiFi failed"); return; }
  web.on("/", HTTP_GET, [](){ web.send_P(200, "text/html; charset=utf-8", PAGE); });
  web.on("/status", HTTP_GET, sendStatus);
  web.begin();
  Serial.println(TEAM);
  Serial.println("Password: " + password);
  Serial.println(WiFi.softAPIP());
}

void loop() {
  web.handleClient();
  if (firstButton.pressed(D6)) applyRule(true);
  if (secondButton.pressed(D5)) applyRule(false);
}
