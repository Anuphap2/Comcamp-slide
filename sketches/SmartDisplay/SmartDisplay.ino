// LAB 1 (Tinkercad) | Smart Doorbell Display (LCD 1602 I2C + ปุ่ม D2/D3 + Buzzer D8 + LED D5/A2)
// สำหรับรุ่นที่ยังไม่ได้บัดกรีจอ I2C: รันจำลองใน Tinkercad Circuits ได้เลย! (เช็ก I2C Address: จริง=0x27/0x3F · Tinkercad PCF8574=0x20)
// ถ้าต่อบอร์ดจริงที่บัดกรีจอแล้ว ติดตั้งไลบรารี LiquidCrystal I2C (by Frank de Brabander)

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const char* ROOM_LABEL = "ROOM #01";       // เปลี่ยนชื่อห้องของคู่เรา (ไม่เกิน 16 ตัวอักษร)
const uint8_t LCD_ADDR = 0x27;             // Tinkercad (PCF8574) มักใช้ 0x20 · บอร์ดจริง 0x27 หรือ 0x3F
const bool BUZZER_PASSIVE = true;          // true = Buzzer พาสซีฟ, false = Buzzer แอกทีฟ
const int RING_HZ = 880;                   // ความถี่เสียงกริ่ง (Hz)
const unsigned long COOLDOWN_MS = 1000UL;  // กันกดกริ่งรัว (มิลลิวินาที)
// ==========================================

LiquidCrystal_I2C lcd(LCD_ADDR, 16, 2);

const int BTN_BELL = 2;
const int BTN_DND  = 3;
const int LED_OK   = 5;
const int LED_WARN = A2;
const int BUZZER   = 8;

bool dndMode = false;
int missedCount = 0;
bool lastBell = HIGH;
bool lastDnd  = HIGH;
unsigned long lastBellChange = 0;
unsigned long lastDndChange  = 0;
unsigned long lastRingTime   = 0;
unsigned long dndHoldStart   = 0;
unsigned long showBannerUntil = 0;
bool bannerActive = false;

// ส่งเสียงแบบไม่ใช้ Timer2 เพื่อไม่ชนไลบรารีอื่นในแล็บถัดไป
void chirp(int freqHz, int ms) {
  if (!BUZZER_PASSIVE) {
    digitalWrite(BUZZER, HIGH);
    delay(ms);
    digitalWrite(BUZZER, LOW);
    return;
  }
  unsigned long halfPeriodUs = 500000UL / freqHz;
  unsigned long cycles = ((unsigned long)freqHz * ms) / 1000UL;
  for (unsigned long i = 0; i < cycles; i++) {
    digitalWrite(BUZZER, HIGH);
    delayMicroseconds(halfPeriodUs);
    digitalWrite(BUZZER, LOW);
    delayMicroseconds(halfPeriodUs);
  }
}

void printLine(uint8_t row, const String& text) {
  lcd.setCursor(0, row);
  String out = text;
  while (out.length() < 16) out += ' ';
  lcd.print(out.substring(0, 16));
}

void showStatusScreen() {
  printLine(0, ROOM_LABEL);
  if (dndMode) {
    printLine(1, "DND  Missed:" + String(missedCount));
    digitalWrite(LED_OK, LOW);
    digitalWrite(LED_WARN, HIGH);
  } else {
    printLine(1, "READY  Last:" + String(missedCount));
    digitalWrite(LED_OK, HIGH);
    digitalWrite(LED_WARN, LOW);
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN_BELL, INPUT_PULLUP);
  pinMode(BTN_DND,  INPUT_PULLUP);
  pinMode(LED_OK,   OUTPUT);
  pinMode(LED_WARN, OUTPUT);
  pinMode(BUZZER,   OUTPUT);

  lcd.init();
  lcd.backlight();
  printLine(0, ROOM_LABEL);
  printLine(1, "Booting v1.0...");
  Serial.println("LAB1 SMART DISPLAY READY");
  delay(800);
  showStatusScreen();
}

void loop() {
  unsigned long now = millis();

  // 1) รับค่า (Input) พร้อม Debounce 40 ms
  bool rawBell = digitalRead(BTN_BELL);
  bool rawDnd  = digitalRead(BTN_DND);

  // ตรวจจับการกดปุ่ม DND (D3)
  if (rawDnd != lastDnd && now - lastDndChange > 40) {
    lastDndChange = now;
    lastDnd = rawDnd;
    if (rawDnd == LOW) {
      dndHoldStart = now;
    } else {
      // ปล่อยปุ่ม: ถ้ากดสั้น (< 1.5 วิ) = สลับโหมด DND
      if (now - dndHoldStart < 1500) {
        dndMode = !dndMode;
        Serial.print("MODE: ");
        Serial.println(dndMode ? "DND" : "READY");
        if (!dndMode && missedCount > 0) {
          printLine(1, "Missed: " + String(missedCount) + " call");
          chirp(660, 120);
          delay(80);
          chirp(880, 120);
          bannerActive = true;
          showBannerUntil = now + 2200;
        } else {
          chirp(dndMode ? 520 : 1046, 90);
          showStatusScreen();
        }
      }
    }
  }

  // TODO [Lv.1]: กดปุ่ม D3 ค้างเกิน 2 วินาทีให้รีเซ็ต missedCount เป็น 0 พร้อมข้อความบน LCD
  if (lastDnd == LOW && dndHoldStart > 0 && now - dndHoldStart >= 2000) {
    missedCount = 0;
    dndHoldStart = now + 60000UL; // กันรีเซ็ตซ้ำจนกว่าจะปล่อยมือ
    Serial.println("RESET MISSED");
    printLine(1, "Counter Cleared");
    chirp(1200, 100);
    bannerActive = true;
    showBannerUntil = now + 1500;
  }

  // ตรวจจับการกดกริ่ง (D2)
  if (rawBell != lastBell && now - lastBellChange > 40) {
    lastBellChange = now;
    lastBell = rawBell;
    if (rawBell == LOW) {
      if (dndMode) {
        missedCount++;
        Serial.print("DND MISSED -> ");
        Serial.println(missedCount);
        printLine(1, "DND  Missed:" + String(missedCount));
      } else if (now - lastRingTime >= COOLDOWN_MS) {
        lastRingTime = now;
        Serial.println("DING-DONG!");
        printLine(1, ">> DING-DONG! <<");
        chirp(RING_HZ, 150);
        delay(60);
        chirp(RING_HZ * 3 / 4, 220);
        bannerActive = true;
        showBannerUntil = now + 1800;
      }
    }
  }

  // 2) อัปเดตหน้าจอเมื่อหมดช่วงแสดงข้อความแจ้งเตือน
  if (bannerActive && now >= showBannerUntil) {
    bannerActive = false;
    showStatusScreen();
  }

  // TODO [Lv.2]: ลองเปลี่ยนเสียงเป็นเมโลดี้ 3 โน้ต (เช่น 659 -> 784 -> 1046 Hz)
  // TODO [Lv.3]: ลองให้ไฟ LED สีแดงกะพริบเมื่อ missedCount >= 3 ในโหมด DND
}
