// NodeMCU 1.0 (ESP-12E). D6 calls next, D5 pauses intake. Each button goes to GND, USB only.
// Classroom prototype. Queue resets on restart. No names or phone numbers.
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const char* TEAM = "Queue_01"; // Give each table a different name.
const int NEXT = D6, PAUSE = D5;
bool paused = false;
const int CAPACITY = 4;  // Try changing the waiting limit to 2.
ESP8266WebServer web(80);
unsigned long issued = 0, called = 0;
String session;
String keys[4]; // One pending ticket per browser, up to four waiting.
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
Button nextButton, pauseButton;
static_assert(CAPACITY >= 1 && CAPACITY <= 4, "Choose 1 to 4");

const char PAGE[] PROGMEM = R"HTML(<!doctype html>
<html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>รับคิว • ComCamp</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;padding:28px 18px;max-width:440px;background:#0b2136;color:white;font:18px system-ui;text-align:center}
main{background:white;color:#12314a;border-radius:22px;padding:20px;margin-top:22px}
strong{display:block;font-size:64px;line-height:1.2}button{background:#056862;color:white;border:0;border-radius:12px;padding:14px;width:100%;font:inherit;font-weight:bold}
button:disabled{background:#526579}#status{min-height:3em}#now{color:#79ebd5}small{display:block;margin:18px 0}
</style>
<h1 id="shop">รับคิว</h1>กำลังเรียก<strong id="now">—</strong>
<main>คิวของฉัน<strong id="mine">—</strong>
<p id="status" aria-live="polite">กำลังติดต่อบอร์ด…</p>
<button id="take" disabled>รับบัตรคิว</button></main>
<p id="availability"></p><small id="info"></small>เปิดหน้านี้ไว้และอยู่ใน Wi-Fi ของร้าน
<script>
const el=id=>document.getElementById(id);
let state, busy=false, key;
function browserKey(name){
  let k=localStorage.getItem(name);
  if(!k){ k=Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem(name,k); }
  return k;
}
async function refresh(take=false){
  if(busy)return;
  busy=true;
  const button=el('take');
  if(take)button.disabled=true;
  const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),4000);
  try{
    const r=await fetch(take?'/ticket':'/status', {method:take?'POST':'GET',
      body:take?new URLSearchParams({key,session:state.session}):undefined,
      cache:'no-store',signal:abort.signal});
    if(!r.ok)throw Error();
    const s=await r.json();
    const name='queue-'+s.session;
    key=browserKey(name);
    const mine=s.pending[key] || Number(localStorage.getItem(name+'-ticket')||0);
    if(mine)localStorage.setItem(name+'-ticket',mine);
    const waiting=mine>s.called, current=mine>0&&mine===s.called;
    const count=s.issued-s.called;
    el('shop').textContent=s.shop;
    el('now').textContent=s.called||'—';
    el('mine').textContent=mine||'—';
    el('status').textContent=current?'ถึงคิวคุณแล้ว ไปที่เคาน์เตอร์':waiting?
      'รอเรียกอีก '+(mine-s.called)+' ครั้ง':s.paused?'กรุณารอร้านเปิดรับคิว':mine?'ผ่านคิวนี้แล้ว':count>=s.limit?'คิวเต็ม รอสักครู่':'กดรับคิวได้เลย';
    el('info').textContent='รอเรียก '+count+' / '+s.limit+' คิว';
    el('availability').textContent=s.paused?'พักรับคิวใหม่ · ยังเรียกคิวเดิม':'เปิดรับคิว';
    button.disabled=s.paused||waiting||count>=s.limit;
    button.textContent=waiting?'รับคิวแล้ว':s.paused?'พักรับคิว':count>=s.limit?'คิวเต็ม':current?'รับของแล้ว · ขอคิวใหม่':'รับบัตรคิว';
    state=s;
  }catch(e){
    button.disabled=true;
    el('status').textContent='ข้อมูลอาจเก่า ตรวจ Wi-Fi แล้วเปิดในเบราว์เซอร์ที่เก็บข้อมูลได้';
  }finally{busy=false;clearTimeout(timer)}
}
el('take').onclick=()=>refresh(true);
refresh();setInterval(()=>refresh(),1500);
</script></html>)HTML";

void sendStatus() {
  String body = "{\"session\":\"" + session + "\",\"shop\":\"" + String(TEAM) +
    "\",\"called\":" + String(called) + ",\"issued\":" + String(issued) +
    ",\"limit\":" + String(CAPACITY) + ",\"paused\":" + (paused ? "true" : "false") + ",\"pending\":{";
  for (unsigned long i = called; i < issued; ++i) {
    if (i > called) body += ",";
    body += "\"" + keys[i % 4] + "\":" + String(i + 1);
  }
  web.sendHeader("Cache-Control", "no-store");
  web.send(200, "application/json", body + "}}");
}

void takeTicket() {
  String key = web.arg("key");
  if (web.arg("session") != session || key.length() < 8 || key.length() > 32) {
    web.send(400, "text/plain", "Reload");
    return;
  }
  for (size_t i = 0; i < key.length(); i++) {
    if (!isAlphaNumeric(key[i])) { web.send(400, "text/plain", "Invalid"); return; }
  }
  for (unsigned long i = called; i < issued; ++i) {
    if (keys[i % 4] == key) { sendStatus(); return; }
  }
  if (!paused && issued - called < CAPACITY) {
    keys[issued % 4] = key;
    ++issued;
  }
  sendStatus();
}

void setup() {
  Serial.begin(115200);
  pinMode(NEXT, INPUT_PULLUP);
  pinMode(PAUSE, INPUT_PULLUP);
  WiFi.mode(WIFI_AP);
  session = String(ESP.getChipId(), HEX) + "-" + String(ESP.random(), HEX);
  String password = "Q" + String(ESP.random() | 0x10000000, HEX);
  if (!WiFi.softAP(TEAM, password.c_str())) {
    Serial.println("WiFi failed. Press RST.");
    return;
  }
  web.on("/", HTTP_GET, [](){ web.send_P(200, "text/html; charset=utf-8", PAGE); });
  web.on("/status", HTTP_GET, sendStatus);
  web.on("/ticket", HTTP_POST, takeTicket);
  web.begin();
  Serial.println(TEAM);
  Serial.println("Password: " + password);
  Serial.println(WiFi.softAPIP());
}

void loop() {
  web.handleClient();
  if (pauseButton.pressed(PAUSE)) {
    paused = !paused;
    Serial.println(paused ? "Paused" : "Open");
  }
  if (nextButton.pressed(NEXT) && called < issued) {
    ++called;
    Serial.printf("Calling: %lu\n", called);
  }
}
