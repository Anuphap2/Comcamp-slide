// LAB 4 | Smart Security Sensor Lab (Uno R3 · เลือกเซนเซอร์ได้ 1 จาก 3 · ไม่บังคับจอ LCD!)
// เลือกโหมดด้านล่าง: 1=Flame Sensor (ไฟไหม้), 2=Sound Sensor (ปรบมือ/เสียงดัง), 3=Water Level (น้ำรั่ว/ล้น)
// ต่อสัญญาณอนาล็อก (AO/S) เข้าขา A1 · ปุ่ม D3 (Mute/Acknowledge) · Buzzer D8 · LED แดง A2 / เขียว D5
// (โบนัส: ต่อตัวรับ IR ที่ D7 หรือใช้ 4x4 Keypad ในรอบงานกลุ่มได้โดยไม่ชน Timer!)

#define USE_LCD 0  // 0 = ใช้ Serial Plotter + LED + Buzzer (ไม่ต้องมีจอ!) · 1 = เปิดจอ LCD I2C

#if USE_LCD
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#endif

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
#define SENSOR_MODE 1           // 1 = Flame (ไฟไหม้), 2 = Sound (เสียง), 3 = Water (น้ำรั่ว)
const uint8_t LCD_ADDR = 0x27;  // ถ้าจอไม่ขึ้น ลอง 0x3F
const bool BUZZER_PASSIVE = true;
const int SENSOR_LIMIT = 450;   // ค่าเกณฑ์จาก Serial Monitor (ต้องวัดค่าจริงก่อนตั้ง!)
const int REQUIRED_HITS = 3;    // ต้องเกินเกณฑ์กี่รอบติดกันถึงเตือน (กันเตือนผิด/Noise!)
// ==========================================

const int SENSOR_PIN = A1;
const int BTN_ACK    = 3;
const int LED_OK     = 5;
const int LED_WARN   = A2;
const int BUZZER     = 8;

#if USE_LCD
LiquidCrystal_I2C lcd(LCD_ADDR, 16, 2);
#endif

int hitStreak = 0;
bool alarmLatched = false;
bool lastAck = HIGH;
unsigned long lastSample = 0, lastBeep = 0;

void chirp(int freqHz, int ms) {
  if (!BUZZER_PASSIVE) {
    digitalWrite(BUZZER, HIGH); delay(ms); digitalWrite(BUZZER, LOW); return;
  }
  unsigned long halfUs = 500000UL / freqHz;
  unsigned long cycles = ((unsigned long)freqHz * ms) / 1000UL;
  for (unsigned long i = 0; i < cycles; i++) {
    digitalWrite(BUZZER, HIGH); delayMicroseconds(halfUs);
    digitalWrite(BUZZER, LOW);  delayMicroseconds(halfUs);
  }
}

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

const char* sensorTitle() {
#if SENSOR_MODE == 1
  return "FLAME GUARD";
#elif SENSOR_MODE == 2
  return "SOUND GUARD";
#else
  return "WATER GUARD";
#endif
}

bool isTriggered(int raw) {
  // หมายเหตุ: Flame module ส่วนใหญ่ค่าจะ "ลดลง" เมื่อเจอเปลวไฟ!
#if SENSOR_MODE == 1
  return raw < SENSOR_LIMIT;
#else
  return raw > SENSOR_LIMIT;
#endif
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN_ACK,  INPUT_PULLUP);
  pinMode(LED_OK,   OUTPUT);
  pinMode(LED_WARN, OUTPUT);
  pinMode(BUZZER,   OUTPUT);

#if USE_LCD
  lcd.init();
  lcd.backlight();
#endif
  printLine(0, sensorTitle());
  printLine(1, "Monitoring...");
  Serial.print("LAB4 READY: ");
  Serial.println(sensorTitle());
}

void loop() {
  unsigned long now = millis();

  // ปุ่ม D3: กดรับทราบ / ปิดเสียงสัญญาณเตือน (Acknowledge & Reset Latch)
  bool ackBtn = digitalRead(BTN_ACK);
  if (ackBtn == LOW && lastAck == HIGH) {
    alarmLatched = false;
    hitStreak = 0;
    Serial.println("ALARM ACKNOWLEDGED");
    printLine(1, "Cleared! Watch..");
  }
  lastAck = ackBtn;

  // อ่านค่าเซนเซอร์ทุก 200 ms + กรองสัญญาณรบกวน (Debounce by streak)
  if (now - lastSample >= 200) {
    lastSample = now;
    int raw = analogRead(SENSOR_PIN);
    bool danger = isTriggered(raw);

    if (danger) hitStreak++;
    else hitStreak = 0;

    // Latch Alarm: เมื่อเกินเกณฑ์ต่อเนื่องครบ REQUIRED_HITS ให้ค้างสถานะเตือนจนกว่าจะกด D3!
    if (hitStreak >= REQUIRED_HITS && !alarmLatched) {
      alarmLatched = true;
      Serial.println("!!! SECURITY ALARM LATCHED !!!");
    }

    Serial.print("raw:"); Serial.print(raw);
    Serial.print(",limit:"); Serial.print(SENSOR_LIMIT);
    Serial.print(",streak:"); Serial.print(hitStreak);
    Serial.print(",alarm:"); Serial.println(alarmLatched ? 1 : 0);

    printLine(0, String(sensorTitle()) + " " + String(raw));
    if (alarmLatched) {
      printLine(1, "!! ALARM (D3) !!");
      digitalWrite(LED_OK, LOW);
      digitalWrite(LED_WARN, HIGH);
    } else {
      printLine(1, "OK  Hits:" + String(hitStreak) + "/" + String(REQUIRED_HITS));
      digitalWrite(LED_OK, HIGH);
      digitalWrite(LED_WARN, LOW);
    }
  }

  // เสียงเตือนแบบไม่บล็อก loop (ถ้า alarmLatched)
  if (alarmLatched && now - lastBeep >= 500) {
    lastBeep = now;
    chirp(1480, 120);
  }

  // TODO [Lv.1]: ทดสอบเปิด Serial Plotter แล้ววัดค่าปกติ vs ค่าตอนเกิดเหตุจริง -> ปรับ SENSOR_LIMIT
  // TODO [Lv.2]: ลองเปลี่ยน REQUIRED_HITS เป็น 1 กับ 5 แล้วเทียบความต่างเรื่อง False Alarm!
  // TODO [Lv.3]: (โหมด Sound) ลองเพิ่ม logic ปรบมือ 2 ครั้งติดกันเพื่อสลับเปิด-ปิด LED!
}
