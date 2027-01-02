// สำหรับซิม Wokwi เท่านั้น (ใช้ DHT22) บอร์ดจริงให้ใช้ sketches/SmartCurtain/SmartCurtain.ino
// LAB 3 | Smart Climate & Auto-Curtain (Uno R3 · ไม่บังคับจอ LCD!)
// ต่อ DHT11 (DATA->D4, 5V, GND) และ LDR+10kΩ (->A0) · Servo=D6 · LED เขียว=D5 / แดง=A2
// ปุ่ม D2: สลับหน้าข้อมูล · ปุ่ม D3: สลับ AUTO / MANUAL
// ไลบรารี: DHT sensor library (Adafruit), Adafruit Unified Sensor, Servo

#define USE_LCD 0  // 0 = ใช้ Serial Monitor/Plotter + LED + Servo (ไม่ต้องมีจอ!) · 1 = เปิดจอ LCD I2C

#include <DHT.h>
#include <Servo.h>
#if USE_LCD
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#endif

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const uint8_t LCD_ADDR = 0x27;        // ถ้าไม่ขึ้นข้อความ ลอง 0x3F
const int LIGHT_CLOSE = 360;          // มืดกว่านี้ -> ปิดม่าน (Hysteresis ขอบล่าง)
const int LIGHT_OPEN  = 460;          // สว่างกว่านี้ -> เปิดม่าน (Hysteresis ขอบบน)
const float HOT_ALARM = 31.0;         // อุณหภูมิเกินนี้ (°C) -> เตือนไฟแดง
const int CURTAIN_OPEN_DEG  = 10;     // มุมม่านเปิด
const int CURTAIN_CLOSE_DEG = 100;    // มุมม่านปิด
// ==========================================

const int DHT_PIN   = 4;
const int LDR_PIN   = A0;
const int SERVO_PIN = 6;
const int BTN_PAGE  = 2;
const int BTN_MODE  = 3;
const int LED_OK    = 5;
const int LED_WARN  = A2;
const int BUZZER    = 8;

DHT dht(DHT_PIN, DHT22);
#if USE_LCD
LiquidCrystal_I2C lcd(LCD_ADDR, 16, 2);
#endif
Servo curtainServo;

float tempC = NAN, humPct = NAN;
int lightVal = 0;
bool autoMode = true;
bool curtainClosed = false;
int lcdPage = 0;

unsigned long lastAir = 0, lastLight = 0, lastUi = 0, detachAt = 0;
bool servoActive = false;
bool lastPageBtn = HIGH, lastModeBtn = HIGH;
unsigned long lastPageChange = 0, lastModeChange = 0;

void printLine(uint8_t row, const String& text) {
#if USE_LCD
  lcd.setCursor(0, row);
  String out = text;
  while (out.length() < 16) out += ' ';
  lcd.print(out.substring(0, 16));
#else
  (void)row;
  (void)text;
#endif
}

void setCurtain(bool closeIt) {
  if (closeIt == curtainClosed) return;
  curtainClosed = closeIt;
  curtainServo.attach(SERVO_PIN);
  curtainServo.write(curtainClosed ? CURTAIN_CLOSE_DEG : CURTAIN_OPEN_DEG);
  servoActive = true;
  detachAt = millis() + 700;
  Serial.println(curtainClosed ? "CURTAIN -> CLOSED" : "CURTAIN -> OPEN");
}

void renderLcd() {
  if (lcdPage == 0) {
    String tStr = isnan(tempC) ? "--" : String(tempC, 1);
    String hStr = isnan(humPct) ? "--" : String(humPct, 0);
    printLine(0, "T:" + tStr + "C H:" + hStr + "%");
    printLine(1, "L:" + String(lightVal) + " " + (curtainClosed ? "CLOSED" : "OPEN  "));
  } else {
    printLine(0, String(autoMode ? "AUTO" : "MAN ") + " <" + String(LIGHT_CLOSE) + " >" + String(LIGHT_OPEN));
    printLine(1, (!isnan(tempC) && tempC > HOT_ALARM) ? "ALARM: TOO HOT!" : "STATUS: NORMAL");
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN_PAGE, INPUT_PULLUP);
  pinMode(BTN_MODE, INPUT_PULLUP);
  pinMode(LED_OK,   OUTPUT);
  pinMode(LED_WARN, OUTPUT);
  pinMode(BUZZER,   OUTPUT);

  dht.begin();
#if USE_LCD
  lcd.init();
  lcd.backlight();
#endif
  printLine(0, "Smart Climate");
  printLine(1, "Init sensors...");
  curtainServo.attach(SERVO_PIN);
  curtainServo.write(CURTAIN_OPEN_DEG);
  servoActive = true;
  detachAt = millis() + 700;
  Serial.println("LAB3 CLIMATE & AUTO-CURTAIN READY");
}

void loop() {
  unsigned long now = millis();

  if (servoActive && now >= detachAt) {
    curtainServo.detach();
    servoActive = false;
  }

  // ปุ่ม D2: สลับหน้าจอ LCD (Debounce 40 ms กันหน้าสัมผัสเด้งแล้วนับซ้ำ)
  bool pageBtn = digitalRead(BTN_PAGE);
  if (pageBtn != lastPageBtn && now - lastPageChange > 40) {
    lastPageChange = now;
    lastPageBtn = pageBtn;
    if (pageBtn == LOW) {
      lcdPage = (lcdPage + 1) % 2;
      renderLcd();
    }
  }

  // ปุ่ม D3: สลับ AUTO / MANUAL (ในโหมด MANUAL กดแล้วบังคับสลับเปิด-ปิดม่าน)
  bool modeBtn = digitalRead(BTN_MODE);
  if (modeBtn != lastModeBtn && now - lastModeChange > 40) {
    lastModeChange = now;
    lastModeBtn = modeBtn;
    if (modeBtn == LOW) {
      autoMode = !autoMode;
      if (!autoMode) setCurtain(!curtainClosed);
      Serial.println(autoMode ? "MODE: AUTO" : "MODE: MANUAL");
      renderLcd();
    }
  }

  // อ่านแสงทุก 150 ms + Hysteresis 2 เกณฑ์ (กันม่านกระตุก!)
  if (now - lastLight >= 150) {
    lastLight = now;
    lightVal = analogRead(LDR_PIN);

    // TODO [Lv.1]: ทดลองเปลี่ยนเกณฑ์ LIGHT_CLOSE / LIGHT_OPEN ให้เหมาะกับแสงในห้อง!
    if (autoMode) {
      if (lightVal < LIGHT_CLOSE) setCurtain(true);
      else if (lightVal > LIGHT_OPEN) setCurtain(false);
    }
  }

  // อ่านอุณหภูมิ/ความชื้น DHT11 ทุก 2200 ms (ข้อจำกัดของเซนเซอร์!)
  if (now - lastAir >= 2200) {
    lastAir = now;
    tempC = dht.readTemperature();
    humPct = dht.readHumidity();

    bool hot = !isnan(tempC) && tempC > HOT_ALARM;
    digitalWrite(LED_WARN, hot ? HIGH : LOW);
    digitalWrite(LED_OK,   hot ? LOW  : HIGH);

    Serial.print("L:"); Serial.print(lightVal);
    Serial.print(",T:"); Serial.print(isnan(tempC) ? -1 : tempC, 1);
    Serial.print(",H:"); Serial.print(isnan(humPct) ? -1 : humPct, 0);
    Serial.print(",CURTAIN:"); Serial.println(curtainClosed ? "CLOSED" : "OPEN");

    // TODO [Lv.2]: ถ้า hot == true ให้ส่งเสียงเตือนสั้น ๆ โดยไม่ใช้ delay() นาน
    // TODO [Lv.3]: ลองเพิ่มเงื่อนไข "ร้อนจัด + แดดแรง" -> ปิดม่านช่วยลดความร้อนอัตโนมัติ!
  }

  if (now - lastUi >= 400) {
    lastUi = now;
    renderLcd();
  }
}
