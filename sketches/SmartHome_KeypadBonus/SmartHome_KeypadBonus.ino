// โบนัสงานกลุ่ม | Smart Door 4x4 Keypad PIN + Servo + LCD (Uno R3)
// ใช้กับทีมโซน "ประตูหน้าบ้าน" (จะใช้คู่กับ RFID เป็นระบบ 2FA หรือแยกเดี่ยวก็ได้!)
// ต่อขา Keypad แถว (R1-R4) -> D7, D8, D9, D10 · คอลัมน์ (C1-C4) -> D11, D12, D13, A3
// LCD I2C (A4/A5) · Servo (D6) · LED เขียว (D5) · LED แดง (A2) · กด '#' = ยืนยัน · กด '*' = ล้างรหัส
// ไลบรารี: Keypad (by Mark Stanley, Alexander Brevig), LiquidCrystal I2C, Servo

#include <Keypad.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>

// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const uint8_t LCD_ADDR = 0x27;
const String SECRET_PIN = "2570";       // รหัสผ่าน 4 หลัก (เปลี่ยนได้!)
const int LOCK_DEG = 0;
const int UNLOCK_DEG = 90;
const unsigned long AUTO_LOCK_MS = 3500UL;
// ==========================================

const byte ROWS = 4, COLS = 4;
char keys[ROWS][COLS] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};
byte rowPins[ROWS] = {7, 8, 9, 10};
byte colPins[COLS] = {11, 12, 13, A3};

Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);
LiquidCrystal_I2C lcd(LCD_ADDR, 16, 2);
Servo doorServo;

String entered = "";
bool unlocked = false;
int wrongCount = 0;
unsigned long openedAt = 0, detachAt = 0, lockoutUntil = 0;
bool servoActive = false;

void printLine(uint8_t row, const String& text) {
  lcd.setCursor(0, row);
  String out = text;
  while (out.length() < 16) out += ' ';
  lcd.print(out.substring(0, 16));
}

void moveDoor(int deg) {
  doorServo.attach(6);
  doorServo.write(deg);
  servoActive = true;
  detachAt = millis() + 700;
}

void lockDoor() {
  unlocked = false;
  entered = "";
  digitalWrite(5, LOW);
  digitalWrite(A2, HIGH);
  moveDoor(LOCK_DEG);
  printLine(0, "ENTER PIN + #");
  printLine(1, "____  (*=Clear)");
}

void setup() {
  Serial.begin(9600);
  pinMode(5, OUTPUT);
  pinMode(A2, OUTPUT);
  lcd.init();
  lcd.backlight();
  lockDoor();
  Serial.println("KEYPAD DOOR READY");
}

void loop() {
  unsigned long now = millis();
  if (servoActive && now >= detachAt) { doorServo.detach(); servoActive = false; }
  if (unlocked && now - openedAt >= AUTO_LOCK_MS) lockDoor();

  if (lockoutUntil > 0) {
    if (now < lockoutUntil) return;
    lockoutUntil = 0;
    wrongCount = 0;
    lockDoor();
  }

  char key = keypad.getKey();
  if (!key) return;

  if (key == '*') {
    entered = "";
    printLine(1, "____  (*=Clear)");
    return;
  }
  if (key == '#') {
    if (entered == SECRET_PIN) {
      unlocked = true;
      openedAt = now;
      wrongCount = 0;
      digitalWrite(5, HIGH);
      digitalWrite(A2, LOW);
      moveDoor(UNLOCK_DEG);
      printLine(0, "PIN CORRECT!");
      printLine(1, "Door Unlocked");
      Serial.println("PIN OK -> UNLOCKED");
    } else {
      wrongCount++;
      entered = "";
      printLine(0, "WRONG PIN! (" + String(wrongCount) + "/3)");
      printLine(1, "Try again...");
      Serial.println("WRONG PIN");
      if (wrongCount >= 3) {
        lockoutUntil = now + 10000UL;
        printLine(0, "!! LOCKED 10s !!");
        printLine(1, "Too many tries");
      }
    }
    return;
  }

  if (entered.length() < 6) {
    entered += key;
    String mask = "";
    for (unsigned int i = 0; i < entered.length(); i++) mask += '*';
    printLine(1, mask);
  }
}
