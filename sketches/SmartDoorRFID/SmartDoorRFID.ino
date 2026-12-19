// LAB 2 | Smart Door Lock ด้วย RFID + 9G Servo (Uno R3 · USB เดียว · ไม่บังคับจอ LCD!)
// [!] กฎเหล็ก: RC522 ใช้ไฟ 3.3V เท่านั้น! (ห้ามต่อ 5V!) · Servo ใช้ 5V
// ขา Uno: RC522 (RST=D9, SS=D10, MOSI=D11, MISO=D12, SCK=D13)
//         Servo=D6 · ปุ่มออกในบ้าน=D2 · Buzzer=D8 · LED เขียว=D5 · LED แดง=A2
//         (ถ้าบัดกรีจอ LCD I2C แล้ว ให้เปลี่ยน USE_LCD เป็น 1 แล้วต่อ A4=SDA, A5=SCL)
// ไลบรารี: MFRC522 (by GithubCommunity), Servo (มีมาในตัว)

#define USE_LCD 0  // 0 = ใช้ Serial + LED + Buzzer (ไม่ต้องมีจอจริง!) · 1 = เปิดจอ LCD I2C

#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>
#if USE_LCD
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#endif

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const uint8_t LCD_ADDR = 0x27;             // ถ้าจอไม่ขึ้นข้อความ ลอง 0x3F
const bool BUZZER_PASSIVE = true;          // true = Passive, false = Active
const int LOCK_ANGLE = 0;                  // มุมล็อกประตู (°)
const int UNLOCK_ANGLE = 90;               // มุมปลดล็อกประตู (°)
const unsigned long AUTO_LOCK_MS = 3500UL; // ปิดล็อกอัตโนมัติ (มิลลิวินาที)
const int MAX_WRONG_TRIES = 3;             // แตะผิดกี่ครั้งถึง Lockout
const unsigned long LOCKOUT_MS = 10000UL;  // เวลาล็อกระบบกันสุ่มบัตร (10 วิ)

// TODO [Lv.1]: แตะบัตรครั้งแรก ดูเลข UID ใน Serial Monitor แล้วนำมาแทนค่าด้านล่าง!
const char* ALLOW_UIDS[] = {
  "AA:BB:CC:DD", // บัตรขาว (ใส่ UID จริงของคู่เรา)
  "11:22:33:44"  // พวงกุญแจฟ้า (ใส่ UID จริงของคู่เรา)
};
const int ALLOW_COUNT = sizeof(ALLOW_UIDS) / sizeof(ALLOW_UIDS[0]);
// ==========================================

const int RST_PIN  = 9;
const int SS_PIN   = 10;
const int SERVO_PIN = 6;
const int BTN_EXIT = 2;
const int LED_OK   = 5;
const int LED_WARN = A2;
const int BUZZER   = 8;

MFRC522 rfid(SS_PIN, RST_PIN);
#if USE_LCD
LiquidCrystal_I2C lcd(LCD_ADDR, 16, 2);
#endif
Servo doorServo;

bool doorOpen = false;
unsigned long doorOpenedAt = 0;
unsigned long servoDetachAt = 0;
bool servoAttached = false;

int wrongTries = 0;
unsigned long lockoutUntil = 0;
bool lastExit = HIGH;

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
  Serial.println("[DISPLAY] " + text);
#endif
}

// หมุน Servo แล้วปลดสัญญาณหลัง 700 ms เพื่อไม่ให้มอเตอร์สั่นหรือกินกระแสค้าง
void moveDoor(int angle) {
  doorServo.attach(SERVO_PIN);
  doorServo.write(angle);
  servoAttached = true;
  servoDetachAt = millis() + 700;
}

String readCardUid() {
  String uid = "";
  for (byte i = 0; i < rfid.uid.size; i++) {
    if (i > 0) uid += ":";
    if (rfid.uid.uidByte[i] < 0x10) uid += "0";
    uid += String(rfid.uid.uidByte[i], HEX);
  }
  uid.toUpperCase();
  return uid;
}

bool isAuthorized(const String& uid) {
  for (int i = 0; i < ALLOW_COUNT; i++) {
    if (uid == String(ALLOW_UIDS[i])) return true;
  }
  return false;
}

void unlockDoor(const String& reason) {
  doorOpen = true;
  doorOpenedAt = millis();
  wrongTries = 0;
  digitalWrite(LED_OK, HIGH);
  digitalWrite(LED_WARN, LOW);
  printLine(0, "ACCESS GRANTED");
  printLine(1, reason);
  Serial.println("UNLOCK: " + reason);
  moveDoor(UNLOCK_ANGLE);
  chirp(880, 100); delay(50); chirp(1318, 160);
}

void lockDoor() {
  doorOpen = false;
  digitalWrite(LED_OK, LOW);
  digitalWrite(LED_WARN, HIGH);
  printLine(0, "SMART DOOR LOCK");
  printLine(1, "Tap RFID Card...");
  Serial.println("LOCKED");
  moveDoor(LOCK_ANGLE);
}

void setup() {
  Serial.begin(9600);
  pinMode(BTN_EXIT, INPUT_PULLUP);
  pinMode(LED_OK,   OUTPUT);
  pinMode(LED_WARN, OUTPUT);
  pinMode(BUZZER,   OUTPUT);

  SPI.begin();
  rfid.PCD_Init();
#if USE_LCD
  lcd.init();
  lcd.backlight();
#endif
  lockDoor();
  Serial.println("LAB2 RFID READY - Tap any card to see its UID!");
}

void loop() {
  unsigned long now = millis();

  // ปลด Servo เมื่อหมุนถึงมุม (ประหยัดไฟ USB และกันมอเตอร์ร้อน)
  if (servoAttached && now >= servoDetachAt) {
    doorServo.detach();
    servoAttached = false;
  }

  // ล็อกประตูกลับอัตโนมัติด้วย millis() (ไม่ใช้ delay!)
  if (doorOpen && now - doorOpenedAt >= AUTO_LOCK_MS) {
    lockDoor();
  }

  // เช็กสถานะ Lockout กันสุ่มบัตร
  if (lockoutUntil > 0) {
    if (now < lockoutUntil) {
      int secLeft = (lockoutUntil - now + 999) / 1000;
      static int lastSec = -1;
      if (secLeft != lastSec) {
        lastSec = secLeft;
        printLine(0, "!! LOCKED OUT !!");
        printLine(1, "Wait " + String(secLeft) + " sec...");
      }
      return;
    } else {
      lockoutUntil = 0;
      wrongTries = 0;
      lockDoor();
    }
  }

  // ปุ่มกดออกจากในบ้าน (D2)
  bool exitBtn = digitalRead(BTN_EXIT);
  if (exitBtn == LOW && lastExit == HIGH && !doorOpen) {
    unlockDoor("Exit Button D2");
  }
  lastExit = exitBtn;

  // อ่านบัตร RFID
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;

  String uid = readCardUid();
  Serial.print("CARD UID: ");
  Serial.println(uid);

  if (isAuthorized(uid)) {
    unlockDoor("UID " + uid.substring(0, 11));
  } else {
    wrongTries++;
    Serial.print("DENIED (" + String(wrongTries) + "/");
    Serial.println(String(MAX_WRONG_TRIES) + ")");
    printLine(0, "ACCESS DENIED!");
    printLine(1, "UID:" + uid);
    digitalWrite(LED_WARN, HIGH);
    chirp(320, 260);
    // TODO [Lv.2]: เมื่อแตะผิดครบ MAX_WRONG_TRIES ให้เข้า Lockout 10 วินาที
    if (wrongTries >= MAX_WRONG_TRIES) {
      lockoutUntil = now + LOCKOUT_MS;
      Serial.println("BRUTE-FORCE LOCKOUT!");
      chirp(220, 350);
    }
  }

  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();

  // TODO [Lv.3]: ลองเพิ่ม Master Card ที่แตะแล้วเปลี่ยนสถานะ "OPEN ALWAYS" (โหมดงานปาร์ตี้)
}
