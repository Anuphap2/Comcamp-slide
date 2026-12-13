// LAB 1B | Uno จริง: D2 กริ่ง, D3 ปุ่มเงียบ, D8 Piezo (พาสซีฟ)
// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const int RING_HZ = 880;               // ความถี่เสียงกริ่ง (ลอง 660 หรือ 1046)
const int RING_MS = 180;               // ความยาวเสียง (มิลลิวินาที)
const unsigned long COOLDOWN = 1000;   // เว้นระยะกันกดรัว (มิลลิวินาที)
// ==========================================

bool quiet = false;
int missed = 0;
bool lastBell = HIGH, lastMode = HIGH;
unsigned long lastRing = 0;
bool rang = false;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
  Serial.println("READY");
}

void loop() {
  // 1) รับค่า (Input)
  bool bell = digitalRead(2);
  bool mode = digitalRead(3);

  // 2) ตัดสินใจ + สั่งงานปุ่มเงียบ (D3)
  if (mode == LOW && lastMode == HIGH) {
    quiet = !quiet;
    Serial.println(quiet ? "QUIET" : "READY");
    if (!quiet) {
      Serial.print("missed:");
      Serial.println(missed);
      missed = 0;
    }
  }

  // 3) ตัดสินใจ + สั่งงานกริ่ง (D2)
  if (bell == LOW && lastBell == HIGH) {
    if (quiet) {
      missed++;
    } else if (!rang || millis() - lastRing >= COOLDOWN) {
      tone(8, RING_HZ, RING_MS);
      Serial.println("RING");
      lastRing = millis();
      rang = true;
    }
  }

  lastBell = bell;
  lastMode = mode;
  delay(25);
}
