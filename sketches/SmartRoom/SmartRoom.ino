// LAB 5 | NodeMCU 1.0 | USB เดียว | ปุ่ม D7 ลง GND
// D1 D2 D5: RGB ขาลบร่วมมีตัวต้านทานแยกสี | D6: DHT11 (3.3V) | A0: LDR+10kΩ (เฉพาะบอร์ดที่รับ 3.3V)
#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <ESP8266HTTPUpdateServer.h>
#include <DHT.h>

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const char* ROOM_NAME = "Room_Name"; // เปลี่ยน Name เป็นชื่อเล่นอังกฤษของตัวเอง (ห้ามเว้นวรรค เช่น Room_Ton)
const char* FW_VER = "v1";           // ส่วนเสริม OTA: เปลี่ยนเป็น "v2" แล้ว Export Compiled Binary
#define USE_LAB_WIFI 0               // 0 = AP ห้องตัวเอง · 1 = ลองต่อ Hotspot กลางก่อน (ไม่เจอจะตกเป็น AP เอง!)
const char* LAB_SSID = "SmartHome_25";
const char* LAB_PASS = "comcamp25";
int limit = 400;                     // เกณฑ์ Auto: เปิดเมื่อ < limit-30 · ดับเมื่อ > limit+30
const int FADE_SECONDS = 10;         // ระยะเวลาหรี่แสงของโหมด Sleep / Morning (วินาที)
// ==========================================
const int R = D1, G = D2, B = D5, KEY = D7;
DHT climate(D6, DHT11);
ESP8266WebServer web(80);
ESP8266HTTPUpdateServer otaUpdater;
enum Scene { AUTO_ROOM, FOCUS, GAME, SLEEP_ROOM, MORNING, CUSTOM };
unsigned long focusMs = 0;
int scene = AUTO_ROOM;
const char* names[] = {"Auto","Focus","Gaming","Sleep","Morning","Custom"};
int light = 0, red = 0, green = 0, blue = 0;
long custom = 0x67DBFF;
float temp = NAN, hum = NAN;
bool dark = false;
String wifiMode = "AP";
// กฎอัตโนมัติ IF-THEN ที่แก้ไขสดจากหน้าเว็บมือถือได้!
bool ruleEnabled = false, ruleHit = false;
String ruleMetric = "temp";   // "temp", "hum", "light"
String ruleOp = ">";          // ">", "<"
float ruleVal = 30.0;
int ruleAction = 0;           // 0=Alert Red, 1=Warm On, 2=Focus, 3=Off
unsigned long since = 0;
String events[5];
int cursor = 0;
void record(String text) {
  events[cursor] = String(millis()/1000) + "s  " + text;
  cursor = (cursor+1)%5;
}
void choose(int index, const char* source) {
  focusMs = 0;
  scene = index;
  since = millis();
  record(String(source) + " / " + names[scene]);
}
void rgb(int r, int g, int b) {
  if (r==red && g==green && b==blue) return;
  red=r; green=g; blue=b;
  analogWrite(R,r); analogWrite(G,g); analogWrite(B,b);
}
bool evalUserRule() {
  if (!ruleEnabled) return false;
  float v = 0;
  if (ruleMetric == "temp") { if (isnan(temp)) return false; v = temp; }
  else if (ruleMetric == "hum") { if (isnan(hum)) return false; v = hum; }
  else v = light;
  float band = (ruleMetric == "light") ? 25.0 : 0.8;
  if (ruleOp == ">") {
    if (v > ruleVal + band) return true;
    if (v < ruleVal - band) return false;
  } else {
    if (v < ruleVal - band) return true;
    if (v > ruleVal + band) return false;
  }
  return ruleHit;
}
void updateRoom() {
  bool prevHit = ruleHit;
  ruleHit = evalUserRule();
  if (ruleHit != prevHit) {
    record(String(ruleHit ? "Rule HIT: " : "Rule CLR: ") + ruleMetric + " " + ruleOp + " " + String(ruleVal, 1));
  }
  if (ruleHit) {
    if (ruleAction == 0) rgb(255, 25, 25);
    else if (ruleAction == 1) rgb(255, 145, 50);
    else if (ruleAction == 2) rgb(120, 210, 255);
    else rgb(0, 0, 0);
    return;
  }
  unsigned long age = millis()-since;
  int fade = min(255UL, age*255UL/(FADE_SECONDS*1000UL));
  if (age >= FADE_SECONDS*1000UL) fade=255;
  switch (scene) {
    case AUTO_ROOM:
      if (dark) rgb(255,145,50); else rgb(0,0,0);
      break;
    case FOCUS: {
      int level = map(light,0,1023,255,35);
      rgb(level,level*4/5,level/2);
      break;
    }
    case GAME: {
      int n = (age/10)%510;
      if (n>255) n=510-n;
      rgb(n,30,255-n);
      break;
    }
    case SLEEP_ROOM: rgb(255-fade,(255-fade)/3,0); break;
    case MORNING: rgb(fade,fade*2/3,fade/4); break;
    case CUSTOM: rgb((custom>>16)&255,(custom>>8)&255,custom&255); break;
  }
}
const char PAGE[] PROGMEM = R"ROOM(<!doctype html>
<html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Smart Living Lab</title>
<style>
*{box-sizing:border-box}body{max-width:520px;margin:auto;padding:16px;background:#0a182c;color:#edf6ff;font:16px system-ui}
header,.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
h1{font-size:22px;margin:0}small{color:#acc3dd}#live{color:#72ecd1}
#room{display:block;width:100%;height:clamp(145px,28vh,270px);background:radial-gradient(ellipse,#273f66,transparent 68%)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}
.grid div,button,section{padding:11px 6px;border-radius:14px;background:#152b46;text-align:center}
b{display:block;font-size:19px}button{color:white;border:1px solid #36516f;font:inherit;cursor:pointer}
button[aria-pressed=true],#apply{background:#7cf4d3;color:#0d2d37;font-weight:bold}
section{text-align:left;padding:14px;margin:12px 0}input[type=range]{width:100%;accent-color:#61e6c4}
input[type=color]{background:transparent;width:70px;height:38px;border:0}#log{white-space:pre-line;line-height:1.6;font-size:14px}
</style>
<header><h1 id="team">Smart Room</h1><small id="live" role="status">กำลังเชื่อมต่อ</small></header>
<svg id="room" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 448" style="color:#ffb456" role="img" aria-label="โมเดลห้องนอน โต๊ะอ่านหนังสือและหน้าต่าง">
<defs>
<radialGradient id="halo">
<stop stop-color="currentColor" stop-opacity=".8"/>
<stop offset="1" stop-color="currentColor" stop-opacity="0"/>
</radialGradient>
<linearGradient id="sky" x2="0" y2="1">
<stop stop-color="#4750a3"/>
<stop offset="1" stop-color="#edabb9"/>
</linearGradient>
</defs>
<ellipse cx="300" cy="327" rx="264" ry="102" fill="#081631" opacity=".16"/>
<polygon points="18.8,299.8 300,433.5 300,417.5 18.8,283.8" fill="#253356"/>
<polygon points="581.3,299.8 300,433.5 300,417.5 581.3,283.8" fill="#162344"/>
<polygon points="300,150 581.3,283.8 300,417.5 18.8,283.8" fill="#43557c"/>
<polygon points="18.8,283.8 300,417.5 300,413.5 18.8,279.8" fill="#c38668"/>
<polygon points="581.3,283.8 300,417.5 300,413.5 581.3,279.8" fill="#995e50"/>
<polygon points="300,146 581.3,279.8 300,413.5 18.8,279.8" fill="#ffdaa5"/>
<polygon points="36.8,288.3 37.7,288.8 37.7,288.7 36.8,288.2" fill=""/>
<polygon points="318.9,155 37.7,288.8 37.7,288.7 318.9,154.9" fill=""/>
<polygon points="318,154.5 318.9,154.9 37.7,288.7 36.8,288.2" fill="#dda27d"/>
<polygon points="57,297.9 57.9,298.4 57.9,298.3 57,297.8" fill=""/>
<polygon points="339.2,164.6 57.9,298.4 57.9,298.3 339.2,164.5" fill=""/>
<polygon points="338.3,164.1 339.2,164.5 57.9,298.3 57,297.8" fill="#dda27d"/>
<polygon points="77.3,307.6 78.2,308 78.2,307.9 77.3,307.5" fill=""/>
<polygon points="359.4,174.3 78.2,308 78.2,307.9 359.4,174.2" fill=""/>
<polygon points="358.5,173.7 359.4,174.2 78.2,307.9 77.3,307.5" fill="#dda27d"/>
<polygon points="97.5,317.2 98.4,317.6 98.4,317.5 97.5,317.1" fill=""/>
<polygon points="379.7,183.9 98.4,317.6 98.4,317.5 379.7,183.8" fill=""/>
<polygon points="378.8,183.3 379.7,183.8 98.4,317.5 97.5,317.1" fill="#dda27d"/>
<polygon points="117.8,326.8 118.7,327.3 118.7,327.2 117.8,326.7" fill=""/>
<polygon points="399.9,193.5 118.7,327.3 118.7,327.2 399.9,193.4" fill=""/>
<polygon points="399,193 399.9,193.4 118.7,327.2 117.8,326.7" fill="#dda27d"/>
<polygon points="138,336.5 138.9,336.9 138.9,336.8 138,336.4" fill=""/>
<polygon points="420.2,203.2 138.9,336.9 138.9,336.8 420.2,203.1" fill=""/>
<polygon points="419.3,202.6 420.2,203.1 138.9,336.8 138,336.4" fill="#dda27d"/>
<polygon points="158.3,346.1 159.2,346.5 159.2,346.4 158.3,346" fill=""/>
<polygon points="440.4,212.8 159.2,346.5 159.2,346.4 440.4,212.7" fill=""/>
<polygon points="439.5,212.2 440.4,212.7 159.2,346.4 158.3,346" fill="#dda27d"/>
<polygon points="178.5,355.7 179.4,356.2 179.4,356.1 178.5,355.6" fill=""/>
<polygon points="460.7,222.4 179.4,356.2 179.4,356.1 460.7,222.3" fill=""/>
<polygon points="459.8,221.9 460.7,222.3 179.4,356.1 178.5,355.6" fill="#dda27d"/>
<polygon points="198.8,365.4 199.7,365.8 199.7,365.7 198.8,365.3" fill=""/>
<polygon points="480.9,232 199.7,365.8 199.7,365.7 480.9,231.9" fill=""/>
<polygon points="480,231.5 480.9,231.9 199.7,365.7 198.8,365.3" fill="#dda27d"/>
<polygon points="219,375 219.9,375.4 219.9,375.3 219,374.9" fill=""/>
<polygon points="501.2,241.7 219.9,375.4 219.9,375.3 501.2,241.6" fill=""/>
<polygon points="500.3,241.1 501.2,241.6 219.9,375.3 219,374.9" fill="#dda27d"/>
<polygon points="239.3,384.6 240.2,385.1 240.2,385 239.3,384.5" fill=""/>
<polygon points="521.4,251.3 240.2,385.1 240.2,385 521.4,251.2" fill=""/>
<polygon points="520.5,250.8 521.4,251.2 240.2,385 239.3,384.5" fill="#dda27d"/>
<polygon points="259.5,394.2 260.4,394.7 260.4,394.6 259.5,394.1" fill=""/>
<polygon points="541.7,260.9 260.4,394.7 260.4,394.6 541.7,260.8" fill=""/>
<polygon points="540.8,260.4 541.7,260.8 260.4,394.6 259.5,394.1" fill="#dda27d"/>
<polygon points="279.8,403.9 280.7,404.3 280.7,404.2 279.8,403.8" fill=""/>
<polygon points="561.9,270.6 280.7,404.3 280.7,404.2 561.9,270.5" fill=""/>
<polygon points="561,270 561.9,270.5 280.7,404.2 279.8,403.8" fill="#dda27d"/>
<polygon points="293.3,153.2 574.5,287 574.5,147 293.3,13.2" fill="#adbde0"/>
<polygon points="581.3,283.8 574.5,287 574.5,147 581.3,143.8" fill="#63749e"/>
<polygon points="300,10 581.3,143.8 574.5,147 293.3,13.2" fill="#eef5ff"/>
<polygon points="18.8,283.8 25.5,287 25.5,147 18.8,143.8" fill="#7a8fb0"/>
<polygon points="306.8,153.2 25.5,287 25.5,147 306.8,13.2" fill="#d4e1fd"/>
<polygon points="300,10 306.8,13.2 25.5,147 18.8,143.8" fill="#fff"/>
<polygon points="165,170.6 169.5,172.8 169.5,102.8 165,100.6" fill="#d7e1f6"/>
<polygon points="273,123.5 169.5,172.8 169.5,102.8 273,53.5" fill="#a2b7e1"/>
<polygon points="268.5,51.4 273,53.5 169.5,102.8 165,100.6" fill="#ffffff"/>
<polygon points="268.5,121.7 174,166.6 174,104.6 268.5,59.7" fill="url(#sky)"/>
<circle cx="244" cy="87" r="9" fill="#fff5c7"/>
<polygon points="257.3,127 257.3,127 257.3,115 257.3,115" fill="#253356"/>
<polygon points="268.5,121.7 257.3,127 257.3,115 268.5,109.7" fill="#162344"/>
<polygon points="268.5,109.7 268.5,109.7 257.3,115 257.3,115" fill="#43557c"/>
<polygon points="243.8,133.4 243.8,133.4 243.8,125.4 243.8,125.4" fill="#253356"/>
<polygon points="255,128.1 243.8,133.4 243.8,125.4 255,120.1" fill="#162344"/>
<polygon points="255,120.1 255,120.1 243.8,125.4 243.8,125.4" fill="#43557c"/>
<polygon points="230.3,139.9 230.3,139.9 230.3,119.9 230.3,119.9" fill="#253356"/>
<polygon points="241.5,134.5 230.3,139.9 230.3,119.9 241.5,114.5" fill="#162344"/>
<polygon points="241.5,114.5 241.5,114.5 230.3,119.9 230.3,119.9" fill="#43557c"/>
<polygon points="216.8,146.3 216.8,146.3 216.8,130.3 216.8,130.3" fill="#253356"/>
<polygon points="228,140.9 216.8,146.3 216.8,130.3 228,124.9" fill="#162344"/>
<polygon points="228,124.9 228,124.9 216.8,130.3 216.8,130.3" fill="#43557c"/>
<polygon points="203.3,152.7 203.3,152.7 203.3,140.7 203.3,140.7" fill="#253356"/>
<polygon points="214.5,147.4 203.3,152.7 203.3,140.7 214.5,135.4" fill="#162344"/>
<polygon points="214.5,135.4 214.5,135.4 203.3,140.7 203.3,140.7" fill="#43557c"/>
<polygon points="189.8,159.1 189.8,159.1 189.8,151.1 189.8,151.1" fill="#253356"/>
<polygon points="201,153.8 189.8,159.1 189.8,151.1 201,145.8" fill="#162344"/>
<polygon points="201,145.8 201,145.8 189.8,151.1 189.8,151.1" fill="#43557c"/>
<polygon points="176.3,165.6 176.3,165.6 176.3,145.6 176.3,145.6" fill="#253356"/>
<polygon points="187.5,160.2 176.3,165.6 176.3,145.6 187.5,140.2" fill="#162344"/>
<polygon points="187.5,140.2 187.5,140.2 176.3,145.6 176.3,145.6" fill="#43557c"/>
<polygon points="220.1,144.7 222.4,145.8 222.4,83.8 220.1,82.7" fill="#d7e1f6"/>
<polygon points="225.8,144.2 222.4,145.8 222.4,83.8 225.8,82.2" fill="#a2b7e1"/>
<polygon points="223.5,81.1 225.8,82.2 222.4,83.8 220.1,82.7" fill="#ffffff"/>
<polygon points="174,130.6 176.3,131.7 176.3,129.7 174,128.6" fill="#d7e1f6"/>
<polygon points="270.8,86.8 176.3,131.7 176.3,129.7 270.8,84.8" fill="#a2b7e1"/>
<polygon points="268.5,83.7 270.8,84.8 176.3,129.7 174,128.6" fill="#ffffff"/>
<polygon points="160.5,174.8 171.8,180.1 171.8,176.1 160.5,170.8" fill="#d7e1f6"/>
<polygon points="284.3,126.6 171.8,180.1 171.8,176.1 284.3,122.6" fill="#a2b7e1"/>
<polygon points="273,117.3 284.3,122.6 171.8,176.1 160.5,170.8" fill="#ffffff"/>
<polygon points="68.3,186.6 72.8,188.8 72.8,146.8 68.3,144.6" fill="#d7e1f6"/>
<polygon points="140.3,156.7 72.8,188.8 72.8,146.8 140.3,114.7" fill="#a2b7e1"/>
<polygon points="135.8,112.5 140.3,114.7 72.8,146.8 68.3,144.6" fill="#ffffff"/>
<polygon points="77.3,182.6 79.5,183.7 79.5,149.7 77.3,148.6" fill="#24aab5"/>
<polygon points="138,155.9 79.5,183.7 79.5,149.7 138,121.9" fill="#167186"/>
<polygon points="135.8,120.8 138,121.9 79.5,149.7 77.3,148.6" fill="#60e5ce"/>
<polygon points="138,155.9 115.5,144.6 102,161 90.8,150.4 79.5,183.7" fill="#fff4d5"/>
<polygon points="437.3,148.5 536.3,195.6 536.3,191.6 437.3,144.5" fill="#c38668"/>
<polygon points="549.8,189.2 536.3,195.6 536.3,191.6 549.8,185.2" fill="#995e50"/>
<polygon points="450.8,138.1 549.8,185.2 536.3,191.6 437.3,144.5" fill="#ffdaa5"/>
<polygon points="448.5,147.7 454.1,150.4 454.1,134.4 448.5,131.7" fill="#24aab5"/>
<polygon points="463.1,146.1 454.1,150.4 454.1,134.4 463.1,130.1" fill="#167186"/>
<polygon points="457.5,127.5 463.1,130.1 454.1,134.4 448.5,131.7" fill="#60e5ce"/>
<polygon points="455.3,150.9 460.9,153.6 460.9,135.6 455.3,132.9" fill="#d7e1f6"/>
<polygon points="469.9,149.3 460.9,153.6 460.9,135.6 469.9,131.3" fill="#a2b7e1"/>
<polygon points="464.3,128.7 469.9,131.3 460.9,135.6 455.3,132.9" fill="#ffffff"/>
<polygon points="462,154.2 467.6,156.8 467.6,136.8 462,134.2" fill="#f78875"/>
<polygon points="476.6,152.6 467.6,156.8 467.6,136.8 476.6,132.6" fill="#c85768"/>
<polygon points="471,129.9 476.6,132.6 467.6,136.8 462,134.2" fill="#ffbc88"/>
<polygon points="468.8,157.4 474.4,160 474.4,144 468.8,141.4" fill="#24aab5"/>
<polygon points="483.4,155.8 474.4,160 474.4,144 483.4,139.8" fill="#167186"/>
<polygon points="477.8,137.1 483.4,139.8 474.4,144 468.8,141.4" fill="#60e5ce"/>
<polygon points="475.5,160.6 481.1,163.3 481.1,145.3 475.5,142.6" fill="#d7e1f6"/>
<polygon points="490.1,159 481.1,163.3 481.1,145.3 490.1,141" fill="#a2b7e1"/>
<polygon points="484.5,138.3 490.1,141 481.1,145.3 475.5,142.6" fill="#ffffff"/>
<polygon points="482.3,163.8 487.9,166.5 487.9,146.5 482.3,143.8" fill="#f78875"/>
<polygon points="496.9,162.2 487.9,166.5 487.9,146.5 496.9,142.2" fill="#c85768"/>
<polygon points="491.3,139.5 496.9,142.2 487.9,146.5 482.3,143.8" fill="#ffbc88"/>
<polygon points="297.8,33.5 563.3,159.8 563.3,155.8 297.8,29.5" fill="currentColor"/>
<polygon points="565.5,158.7 563.3,159.8 563.3,155.8 565.5,154.7" fill="currentColor"/>
<polygon points="300,28.4 565.5,154.7 563.3,155.8 297.8,29.5" fill="currentColor"/>
<polygon points="32.3,159.8 34.5,160.8 34.5,156.8 32.3,155.8" fill="currentColor"/>
<polygon points="300,34.6 34.5,160.8 34.5,156.8 300,30.6" fill="currentColor"/>
<polygon points="297.8,29.5 300,30.6 34.5,156.8 32.3,155.8" fill="currentColor"/>
<ellipse cx="300" cy="131" rx="252" ry="132" fill="url(#halo)" opacity=".5"/>
<polygon points="149.3,299 270.8,356.8 270.8,354.8 149.3,297" fill="#24aab5"/>
<polygon points="414.8,288.3 270.8,356.8 270.8,354.8 414.8,286.3" fill="#167186"/>
<polygon points="293.3,228.5 414.8,286.3 270.8,354.8 149.3,297" fill="#60e5ce"/>
<polygon points="158.3,297 270.8,350.5 270.8,350.3 158.3,296.8" fill="#4f8baf"/>
<polygon points="405.8,286.3 270.8,350.5 270.8,350.3 405.8,286.1" fill="#4f8baf"/>
<polygon points="293.3,232.6 405.8,286.1 270.8,350.3 158.3,296.8" fill="#2e94a3"/>
<polygon points="288.8,238.8 390,287 390,286.6 288.8,238.4" fill="#d7e1f6"/>
<polygon points="392.3,285.9 390,287 390,286.6 392.3,285.5" fill="#a2b7e1"/>
<polygon points="291,237.4 392.3,285.5 390,286.6 288.8,238.4" fill="#ffffff"/>
<polygon points="169.5,295.5 270.8,343.7 270.8,343.3 169.5,295.1" fill="#d7e1f6"/>
<polygon points="273,342.6 270.8,343.7 270.8,343.3 273,342.2" fill="#a2b7e1"/>
<polygon points="171.8,294.1 273,342.2 270.8,343.3 169.5,295.1" fill="#ffffff"/>
<polygon points="318,173.8 322.5,176 322.5,136 318,133.8" fill="#253356"/>
<polygon points="327,173.8 322.5,176 322.5,136 327,133.8" fill="#162344"/>
<polygon points="322.5,131.7 327,133.8 322.5,136 318,133.8" fill="#43557c"/>
<polygon points="286.5,188.8 291,190.9 291,150.9 286.5,148.8" fill="#253356"/>
<polygon points="295.5,188.8 291,190.9 291,150.9 295.5,148.8" fill="#162344"/>
<polygon points="291,146.7 295.5,148.8 291,150.9 286.5,148.8" fill="#43557c"/>
<polygon points="417,220.9 421.5,223 421.5,183 417,180.9" fill="#253356"/>
<polygon points="426,220.9 421.5,223 421.5,183 426,180.9" fill="#162344"/>
<polygon points="421.5,178.8 426,180.9 421.5,183 417,180.9" fill="#43557c"/>
<polygon points="385.5,235.9 390,238 390,198 385.5,195.9" fill="#253356"/>
<polygon points="394.5,235.9 390,238 390,198 394.5,195.9" fill="#162344"/>
<polygon points="390,193.7 394.5,195.9 390,198 385.5,195.9" fill="#43557c"/>
<polygon points="275.3,147.7 394.5,204.4 394.5,200.4 275.3,143.7" fill="#c38668"/>
<polygon points="439.5,183 394.5,204.4 394.5,200.4 439.5,179" fill="#995e50"/>
<polygon points="320.3,122.3 439.5,179 394.5,200.4 275.3,143.7" fill="#ffdaa5"/>
<polygon points="356.3,154.4 367.5,159.8 367.5,147.8 356.3,142.4" fill="#253356"/>
<polygon points="372,157.6 367.5,159.8 367.5,147.8 372,145.6" fill="#162344"/>
<polygon points="360.8,140.3 372,145.6 367.5,147.8 356.3,142.4" fill="#43557c"/>
<polygon points="331.5,132.7 392.3,161.6 392.3,131.6 331.5,102.7" fill="#253356"/>
<polygon points="396.8,159.4 392.3,161.6 392.3,131.6 396.8,129.4" fill="#162344"/>
<polygon points="336,100.5 396.8,129.4 392.3,131.6 331.5,102.7" fill="#43557c"/>
<polygon points="333.1,132.1 389.3,158.8 389.3,132.8 333.1,106.1" fill="currentColor"/>
<polygon points="390,158.5 389.3,158.8 389.3,132.8 390,132.5" fill="currentColor"/>
<polygon points="333.8,105.7 390,132.5 389.3,132.8 333.1,106.1" fill="currentColor"/>
<polygon points="322.5,159.8 358.5,176.9 358.5,174.9 322.5,157.8" fill="#d7e1f6"/>
<polygon points="369.8,171.6 358.5,176.9 358.5,174.9 369.8,169.6" fill="#a2b7e1"/>
<polygon points="333.8,152.4 369.8,169.6 358.5,174.9 322.5,157.8" fill="#ffffff"/>
<polygon points="374.3,182.3 381,185.5 381,183.5 374.3,180.3" fill="#253356"/>
<polygon points="390,181.2 381,185.5 381,183.5 390,179.2" fill="#162344"/>
<polygon points="383.3,176 390,179.2 381,183.5 374.3,180.3" fill="#43557c"/>
<polygon points="313.5,134.1 315.8,135.2 315.8,111.2 313.5,110.1" fill="#253356"/>
<polygon points="318,134.1 315.8,135.2 315.8,111.2 318,110.1" fill="#162344"/>
<polygon points="315.8,109 318,110.1 315.8,111.2 313.5,110.1" fill="#43557c"/>
<polygon points="302.3,109 318,116.5 318,108.5 302.3,101" fill="#f78875"/>
<polygon points="331.5,110.1 318,116.5 318,108.5 331.5,102.1" fill="#c85768"/>
<polygon points="315.8,94.6 331.5,102.1 318,108.5 302.3,101" fill="#ffbc88"/>
<ellipse cx="321" cy="138" rx="76" ry="54" fill="url(#halo)"/>
<polygon points="315.8,230.5 322.5,233.7 322.5,211.7 315.8,208.5" fill="#253356"/>
<polygon points="329.3,230.5 322.5,233.7 322.5,211.7 329.3,208.5" fill="#162344"/>
<polygon points="322.5,205.3 329.3,208.5 322.5,211.7 315.8,208.5" fill="#43557c"/>
<polygon points="291,207.5 324.8,223.5 324.8,217.5 291,201.5" fill="#f78875"/>
<polygon points="354,209.6 324.8,223.5 324.8,217.5 354,203.6" fill="#c85768"/>
<polygon points="320.3,187.6 354,203.6 324.8,217.5 291,201.5" fill="#ffbc88"/>
<polygon points="291,201.5 324.8,217.5 324.8,191.5 291,175.5" fill="#f78875"/>
<polygon points="329.3,215.4 324.8,217.5 324.8,191.5 329.3,189.4" fill="#c85768"/>
<polygon points="295.5,173.3 329.3,189.4 324.8,191.5 291,175.5" fill="#ffbc88"/>
<polygon points="318,306.5 401.3,346.1 401.3,330.1 318,290.5" fill="#253356"/>
<polygon points="540.8,279.8 401.3,346.1 401.3,330.1 540.8,263.8" fill="#162344"/>
<polygon points="457.5,224.2 540.8,263.8 401.3,330.1 318,290.5" fill="#43557c"/>
<polygon points="453,240.2 540.8,281.9 540.8,229.9 453,188.2" fill="#c38668"/>
<polygon points="547.5,278.7 540.8,281.9 540.8,229.9 547.5,226.7" fill="#995e50"/>
<polygon points="459.8,184.9 547.5,226.7 540.8,229.9 453,188.2" fill="#ffdaa5"/>
<polygon points="320.3,289.4 403.5,329 403.5,319 320.3,279.4" fill="#d7e1f6"/>
<polygon points="538.5,264.8 403.5,329 403.5,319 538.5,254.8" fill="#a2b7e1"/>
<polygon points="455.3,215.2 538.5,254.8 403.5,319 320.3,279.4" fill="#ffffff"/>
<polygon points="437.3,232.4 500.3,262.3 500.3,254.3 437.3,224.4" fill="#d7e1f6"/>
<polygon points="522.8,251.6 500.3,262.3 500.3,254.3 522.8,243.6" fill="#a2b7e1"/>
<polygon points="459.8,213.7 522.8,243.6 500.3,254.3 437.3,224.4" fill="#ffffff"/>
<polygon points="318,280.5 401.3,320.1 401.3,314.1 318,274.5" fill="#5458ab"/>
<polygon points="498,274.1 401.3,320.1 401.3,314.1 498,268.1" fill="#485694"/>
<polygon points="414.8,228.5 498,268.1 401.3,314.1 318,274.5" fill="#7e8bf0"/>
<polygon points="401.3,234.9 484.5,274.5 484.5,272.5 401.3,232.9" fill="#d7e1f6"/>
<polygon points="493.5,270.2 484.5,274.5 484.5,272.5 493.5,268.2" fill="#a2b7e1"/>
<polygon points="410.3,228.6 493.5,268.2 484.5,272.5 401.3,232.9" fill="#ffffff"/>
<polygon points="72.8,271.2 124.5,295.8 124.5,279.8 72.8,255.2" fill="#c38668"/>
<polygon points="201,259.4 124.5,295.8 124.5,279.8 201,243.4" fill="#995e50"/>
<polygon points="149.3,218.8 201,243.4 124.5,279.8 72.8,255.2" fill="#ffdaa5"/>
<polygon points="70.5,256.3 122.3,280.9 122.3,268.9 70.5,244.3" fill="#24aab5"/>
<polygon points="203.3,242.4 122.3,280.9 122.3,268.9 203.3,230.4" fill="#167186"/>
<polygon points="151.5,205.7 203.3,230.4 122.3,268.9 70.5,244.3" fill="#60e5ce"/>
<polygon points="68.3,245.2 81.8,251.6 81.8,229.6 68.3,223.2" fill="#24aab5"/>
<polygon points="162.8,213.1 81.8,251.6 81.8,229.6 162.8,191.1" fill="#167186"/>
<polygon points="149.3,184.7 162.8,191.1 81.8,229.6 68.3,223.2" fill="#60e5ce"/>
<polygon points="133.5,225 147,231.4 147,215.4 133.5,209" fill="#f78875"/>
<polygon points="165,222.9 147,231.4 147,215.4 165,206.9" fill="#c85768"/>
<polygon points="151.5,200.4 165,206.9 147,215.4 133.5,209" fill="#ffbc88"/>
<polygon points="95.3,243.2 108.8,249.6 108.8,233.6 95.3,227.2" fill="#d7e1f6"/>
<polygon points="126.8,241.1 108.8,249.6 108.8,233.6 126.8,225.1" fill="#a2b7e1"/>
<polygon points="113.3,218.6 126.8,225.1 108.8,233.6 95.3,227.2" fill="#ffffff"/>
<polygon points="194.3,297 230.3,314.1 230.3,298.1 194.3,281" fill="#c38668"/>
<polygon points="282,289.5 230.3,314.1 230.3,298.1 282,273.5" fill="#995e50"/>
<polygon points="246,256.4 282,273.5 230.3,298.1 194.3,281" fill="#ffdaa5"/>
<polygon points="185.3,281 230.3,302.4 230.3,298.4 185.3,277" fill="#d7e1f6"/>
<polygon points="291,273.5 230.3,302.4 230.3,298.4 291,269.5" fill="#a2b7e1"/>
<polygon points="246,248.1 291,269.5 230.3,298.4 185.3,277" fill="#ffffff"/>
<polygon points="230.3,264.2 252.8,274.9 252.8,272.9 230.3,262.2" fill="#f78875"/>
<polygon points="270.8,266.3 252.8,274.9 252.8,272.9 270.8,264.3" fill="#c85768"/>
<polygon points="248.3,253.6 270.8,264.3 252.8,272.9 230.3,262.2" fill="#ffbc88"/>
<polygon points="228,286.6 234.8,289.9 234.8,281.9 228,278.6" fill="#24aab5"/>
<polygon points="241.5,286.6 234.8,289.9 234.8,281.9 241.5,278.6" fill="#167186"/>
<polygon points="234.8,275.4 241.5,278.6 234.8,281.9 228,278.6" fill="#60e5ce"/>
<polygon points="300,366.4 322.5,377.1 322.5,353.1 300,342.4" fill="#d7e1f6"/>
<polygon points="345,366.4 322.5,377.1 322.5,353.1 345,342.4" fill="#a2b7e1"/>
<polygon points="322.5,331.7 345,342.4 322.5,353.1 300,342.4" fill="#ffffff"/>
<path transform="translate(322.5 342.4) rotate(-72.5)" d="M0 0Q-17 -23 0 -29Q13 -19 0 0" fill="#40ce97"/>
<path transform="translate(322.5 342.4) rotate(-43.5)" d="M0 0Q-17 -23 0 -38Q13 -19 0 0" fill="#088878"/>
<path transform="translate(322.5 342.4) rotate(-14.5)" d="M0 0Q-17 -23 0 -47Q13 -19 0 0" fill="#40ce97"/>
<path transform="translate(322.5 342.4) rotate(14.5)" d="M0 0Q-17 -23 0 -29Q13 -19 0 0" fill="#088878"/>
<path transform="translate(322.5 342.4) rotate(43.5)" d="M0 0Q-17 -23 0 -38Q13 -19 0 0" fill="#40ce97"/>
<path transform="translate(322.5 342.4) rotate(72.5)" d="M0 0Q-17 -23 0 -47Q13 -19 0 0" fill="#088878"/>
<ellipse cx="295" cy="246" rx="240" ry="146" fill="url(#halo)" opacity=".25"/>
</svg>
<div class="row"><span id="scene"></span><small id="rgb"></small></div>
<div class="grid"><div><small>แสง A0</small><b id="light">—</b></div><div><small>อุณหภูมิ</small><b id="temp">—</b></div><div><small>ความชื้น</small><b id="hum">—</b></div></div>
<div class="grid" id="modes"></div>
<section><div class="row"><button onclick="sync('timer=20')">ลอง 20 วินาที</button><button onclick="sync('timer=1500')">อ่าน 25 นาที</button></div><small id="timer">Focus → Auto</small></section>
<section>
<label class="row">สีโหมด Custom <input id="color" type="color" value="#67dbff"></label>
<div class="row"><button id="apply">ใช้สีนี้</button><button id="off">ปิดไฟ</button></div>
</section>
<section>
<div class="row"><label for="limit">เกณฑ์ Auto</label><b id="label"></b></div>
<input id="limit" type="range" min="31" max="992" value="400">
<small id="range"></small>
<svg viewBox="0 0 300 64" width="100%" aria-label="ค่าแสงสด 30 จุดล่าสุด"><polyline id="graph" stroke="#7cf4d3" stroke-width="2" fill="none"/></svg>
<small>แสง 30 จุดล่าสุดบนหน้านี้ · ขวาสุดคือปัจจุบัน</small>
</section>
<section>
<div class="row"><strong>กฎอัตโนมัติ IF-THEN</strong><label><input id="rOn" type="checkbox"> เปิดใช้</label></div>
<div class="grid" style="grid-template-columns:1.1fr .6fr .8fr">
<select id="rMet"><option value="temp">Temp °C</option><option value="hum">Hum %</option><option value="light">Light A0</option></select>
<select id="rOp"><option value=">">&gt;</option><option value="<">&lt;</option></select>
<input id="rVal" type="number" step="0.5" value="30" style="padding:6px;border-radius:8px;border:1px solid #36516f;background:#0f2238;color:#fff">
</div>
<div class="row" style="margin-top:6px">
<select id="rAct" style="flex:1"><option value="0">THEN เตือนสีแดง</option><option value="1">THEN เปิดไฟอุ่น</option><option value="2">THEN โหมด Focus</option><option value="3">THEN ปิดไฟ</option></select>
<button id="rSave">บันทึกกฎ</button>
</div>
<small id="rState">ปิดอยู่</small>
</section>
<section>เหตุการณ์ตั้งแต่เปิดบอร์ด<div id="log"></div></section>
<script>
const el=id=>document.getElementById(id);
const names=['Auto','Focus','Gaming','Sleep','Morning','Custom'];
const trace=[];
let editing=false, sent=0, shown=0;
names.forEach((name,i)=>{
  const b=document.createElement('button');
  b.textContent=name; b.onclick=()=>sync('mode='+i);
  el('modes').appendChild(b);
});
el('apply').onclick=()=>sync('color='+el('color').value.slice(1));
el('off').onclick=()=>sync('color=000000');
el('rSave').onclick=()=>sync('rOn='+(el('rOn').checked?1:0)+'&rMet='+el('rMet').value+'&rOp='+encodeURIComponent(el('rOp').value)+'&rVal='+el('rVal').value+'&rAct='+el('rAct').value);
el('limit').oninput=()=>{editing=true;el('label').textContent=el('limit').value};
el('limit').onchange=()=>{editing=false;sync('limit='+el('limit').value)};
const sync=async(body)=>{
  const seq=++sent, ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),3500);
  try {
    const res=await fetch(body?'/control':'/status',{method:body?'POST':'GET',
      body:body?new URLSearchParams(body):undefined,cache:'no-store',signal:ctl.signal});
    if(!res.ok)throw Error();
    const d=await res.json();
    if(seq<shown)return;
    shown=seq;
    el('live').textContent='● จากบอร์ด';
    el('team').textContent=d.team;
    el('room').style.color='rgb('+d.rgb.join(',')+')';
    el('rgb').textContent='RGB  '+d.rgb.join(' / ');
    el('timer').textContent=d.left ? 'Focus อีก '+d.left+' วินาที → Auto' : 'จับเวลา Focus แล้วกลับ Auto เอง';
    el('scene').textContent=names[d.mode]+' · '+(d.rgb.some(n=>n)?'ไฟเปิด':'ไฟดับ');
    el('temp').textContent=d.temp==null?'—':d.temp+' °C';
    el('hum').textContent=d.hum==null?'—':d.hum+' %';
    el('light').textContent=d.light;
    Array.from(el('modes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===d.mode));
    if(!editing){el('limit').value=d.limit;el('label').textContent=d.limit}
    el('range').textContent='เปิดต่ำกว่า '+(d.limit-30)+' · ดับสูงกว่า '+(d.limit+30);
    trace.push(d.light);if(trace.length>30)trace.shift();
    el('graph').setAttribute('points',trace.map((n,i)=>((30-trace.length+i)*10+5)+','+(62-n/1023*60)).join(' '));
    if(d.rule){
      const actNames=['เตือนสีแดง','เปิดไฟอุ่น','โหมด Focus','ปิดไฟ'];
      el('rState').textContent=(d.rule.on?(d.rule.hit?'● ทำงานอยู่! ':'รอเงื่อนไข '):'ปิดอยู่ ')+d.rule.metric+' '+d.rule.op+' '+d.rule.val+' → '+actNames[d.rule.action];
    }
    el('log').textContent=d.log.join('\n');
  } catch {if(seq>=shown)el('live').textContent='ข้อมูลอาจเก่า · ตรวจ Wi-Fi'}
  finally{clearTimeout(timer)}
}
const poll=async()=>{await sync();setTimeout(poll,750)}
poll();
</script></html>)ROOM";

void statusPage() {
  String out;
  out.reserve(720);
  out = "{\"team\":\""; out += ROOM_NAME; out += " · "; out += FW_VER;
  out += "\",\"temp\":"; out += isnan(temp) ? "null" : String(temp,1);
  out += ",\"hum\":"; out += isnan(hum) ? "null" : String(hum,0);
  out += ",\"light\":"; out += light;
  unsigned long elapsed = millis()-since;
  out += ",\"left\":"; out += elapsed < focusMs ? (focusMs-elapsed+999)/1000 : 0;
  out += ",\"mode\":"; out += scene;
  out += ",\"wifi\":\""; out += wifiMode;
  out += "\",\"limit\":"; out += limit;
  out += ",\"rule\":{\"on\":"; out += ruleEnabled ? "true" : "false";
  out += ",\"hit\":"; out += ruleHit ? "true" : "false";
  out += ",\"metric\":\""; out += ruleMetric;
  out += "\",\"op\":\""; out += ruleOp;
  out += "\",\"val\":"; out += String(ruleVal,1);
  out += ",\"action\":"; out += ruleAction;
  out += "},\"rgb\":["; out += red; out += ","; out += green; out += ","; out += blue;
  out += "],\"log\":[";
  for(int i=1;i<=5;i++){
    if(i>1)out+=",";
    out+="\"";out+=events[(cursor+5-i)%5];out+="\"";
  }
  web.sendHeader("Cache-Control","no-store");
  web.send(200,"application/json",out+"]}");
}
void control() {
  String code=web.arg("color");
  if(web.hasArg("timer")) {
    choose(FOCUS,"Timer");
    focusMs = web.arg("timer") == "1500" ? 1500000UL : 20000UL;
  } else if(web.hasArg("mode")) choose(constrain(web.arg("mode").toInt(),0L,5L),"Web");
  else if(code.length()==6) {
    custom=strtol(code.c_str(),nullptr,16);
    choose(CUSTOM,"Web");
  } else if(web.hasArg("limit")){
    limit=constrain(web.arg("limit").toInt(),31L,992L);
    record(String("Auto limit = ")+limit);
  }
  if(web.hasArg("rOn") || web.hasArg("rMet") || web.hasArg("rVal")){
    if(web.hasArg("rOn")) ruleEnabled = (web.arg("rOn")=="1" || web.arg("rOn")=="true");
    if(web.hasArg("rMet")) ruleMetric = web.arg("rMet");
    if(web.hasArg("rOp")) ruleOp = web.arg("rOp")=="<" ? "<" : ">";
    if(web.hasArg("rVal")) ruleVal = web.arg("rVal").toFloat();
    if(web.hasArg("rAct")) ruleAction = constrain(web.arg("rAct").toInt(),0L,3L);
    record(String("Rule ")+(ruleEnabled?"ON ":"OFF ")+ruleMetric+" "+ruleOp+" "+String(ruleVal,1));
  }
  updateRoom();
  statusPage();
}
void setup(){
  Serial.begin(115200);
  pinMode(KEY,INPUT_PULLUP);
  pinMode(R,OUTPUT);pinMode(G,OUTPUT);pinMode(B,OUTPUT);
  analogWriteRange(255);
  climate.begin();
  String pass="R"+String(ESP.random()|0x10000000,HEX);
  String otaPass = pass;
#if USE_LAB_WIFI
  WiFi.mode(WIFI_STA);
  WiFi.begin(LAB_SSID, LAB_PASS);
  Serial.print("Trying Lab Wi-Fi: " + String(LAB_SSID));
  unsigned long t0 = millis();
  while(WiFi.status() != WL_CONNECTED && millis() - t0 < 8000){ delay(400); Serial.print("."); }
  if(WiFi.status() == WL_CONNECTED){
    wifiMode = "STA";
    otaPass = LAB_PASS;
    Serial.println("\nConnected! Open: http://" + WiFi.localIP().toString());
  } else {
    Serial.println("\nLab Wi-Fi unavailable -> Fallback to AP");
    WiFi.mode(WIFI_AP);
    if(!WiFi.softAP(ROOM_NAME,pass.c_str())) { Serial.println("Wi-Fi error"); return; }
  }
#else
  WiFi.mode(WIFI_AP);
  if(!WiFi.softAP(ROOM_NAME,pass.c_str())) { Serial.println("Wi-Fi error"); return; }
#endif
  web.on("/",HTTP_GET,[](){web.send_P(200,"text/html; charset=utf-8",PAGE);});
  web.on("/status",HTTP_GET,statusPage);
  web.on("/api/status",HTTP_GET,statusPage);
  web.on("/api/rules",HTTP_GET,[](){
    String r = String("{\"on\":")+(ruleEnabled?"true":"false")+",\"hit\":"+(ruleHit?"true":"false")+",\"metric\":\""+ruleMetric+"\",\"op\":\""+ruleOp+"\",\"val\":"+String(ruleVal,1)+",\"action\":"+ruleAction+"}";
    web.send(200,"application/json",r);
  });
  web.on("/control",HTTP_POST,control);
  web.on("/api/control",HTTP_POST,control);
  otaUpdater.setup(&web, "/update", "admin", otaPass.c_str()); // ส่วนเสริม OTA: /update
  web.begin();
  Serial.println(String(ROOM_NAME) + " (" + FW_VER + ") [" + wifiMode + "]");
  if(wifiMode == "AP") {
    Serial.println("Password: " + pass);
    Serial.println("Web: http://192.168.4.1  |  OTA: http://192.168.4.1/update (user: admin)");
  } else {
    Serial.println("Web: http://" + WiFi.localIP().toString() + "  |  OTA: /update (user: admin)");
  }
  choose(AUTO_ROOM,"Boot");
}
void loop(){
  web.handleClient();
  if(focusMs && millis()-since >= focusMs) choose(AUTO_ROOM,"Time up");
  static unsigned long changed=0,lastLight=0,lastClimate=0,lastFrame=0;
  static bool prev=HIGH,stable=HIGH;
  unsigned long now=millis();
  bool key=digitalRead(KEY);
  if(key!=prev){prev=key;changed=now;}
  if(key!=stable && now-changed>40){
    stable=key;
    if(key==LOW)choose((scene+1)%6,"D7");
  }
  if(now-lastLight>=150){
    lastLight=now;
    light=analogRead(A0);
    bool before=dark;
    if(light<limit-30)dark=true;
    if(light>limit+30)dark=false;
    if(before!=dark && scene==AUTO_ROOM)
      record(String("A0 ")+light+(dark?" / dark, ON":" / bright, OFF"));
  }
  if(now-lastClimate>=2200){
    lastClimate=now;
    temp=climate.readTemperature();
    hum=climate.readHumidity();
    Serial.printf("A0=%d T=%.1f RH=%.0f mode=%d\n",light,temp,hum,scene);
  }
  if(now-lastFrame>=35){lastFrame=now;updateRoom();}
}


