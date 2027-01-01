// WiringCheck | ตรวจสายของ LAB 1-5 ก่อนลงโค้ดจริง
// 1) ตั้ง LAB ด้านล่างให้ตรง (NodeMCU เป็น LAB 5 ให้เอง)  2) อัปโหลด
// 3) เปิด Serial Monitor: Uno = 9600, NodeMCU = 115200  4) ทำตามข้อความ PRESS / LOOK / COVER
// PASS = ผ่าน, FAIL = ต้องแก้สาย, LOOK = ให้ดูด้วยตา  ความหมายแต่ละข้อความอยู่ใน WIRING_GUIDE.md
// LAB 1 รันใน Tinkercad ได้ ไม่ต้องใช้ไลบรารีเพิ่ม

#define LAB 1

#if defined(ESP8266)
#undef LAB
#define LAB 5
#elif LAB == 5
#error "LAB 5 uses NodeMCU 1.0 (ESP-12E Module)"
#endif

#if LAB == 1
#include <Wire.h>
#endif
#if LAB == 2
#include <SPI.h>
#include <MFRC522.h>
MFRC522 rfid(10, 9);
#endif
#if LAB == 2 || LAB == 3
#include <Servo.h>
Servo servo;
#endif
#if LAB == 3
#include <DHT.h>
DHT dht(4, DHT11);
#endif
#if LAB == 5
#include <DHT.h>
DHT dht(D6, DHT11);
#endif

#if LAB == 1 || LAB == 3
const int BTN_COUNT = 2;
const int BTNS[] = {2, 3};
#elif LAB == 2
const int BTN_COUNT = 1;
const int BTNS[] = {2};
#elif LAB == 4
const int BTN_COUNT = 1;
const int BTNS[] = {3};
#else
const int BTN_COUNT = 1;
const int BTNS[] = {D7};
#endif

const unsigned long WAIT_MS = 15000UL;
int fails = 0;
bool wrongPin[13];  // Uno D2-D12 where a button turned up by mistake

void pass(const String& text) {
  Serial.println("PASS  " + text);
}

void fail(const String& text) {
  fails++;
  Serial.println("FAIL  " + text);
}

String btnName(int i) {
#if LAB == 5
  return "D7";
#else
  return "D" + String(BTNS[i]);
#endif
}

bool isButton(int pin) {
  for (int i = 0; i < BTN_COUNT; i++) {
    if (BTNS[i] == pin) return true;
  }
  return false;
}

// Runs before any pin is driven, so a button on the wrong pin cannot short an output to GND.
void checkButtons() {
  bool seen[2] = {false, false};
  bool idleHigh[13];
  int left = BTN_COUNT;

#if LAB != 5
  for (int p = 2; p <= 12; p++) pinMode(p, INPUT_PULLUP);
  delay(50);
  for (int p = 2; p <= 12; p++) idleHigh[p] = digitalRead(p) == HIGH;
#endif
  for (int i = 0; i < BTN_COUNT; i++) pinMode(BTNS[i], INPUT_PULLUP);
  delay(50);

  for (int i = 0; i < BTN_COUNT; i++) {
    if (digitalRead(BTNS[i]) == LOW) {
      fail("button " + btnName(i) + " is ON without a press: use diagonal legs");
      seen[i] = true;
      left--;
    }
  }

  if (left > 0) Serial.println("PRESS every button once (15 s)");
  unsigned long start = millis();
  while (left > 0 && millis() - start < WAIT_MS) {
    for (int i = 0; i < BTN_COUNT; i++) {
      if (!seen[i] && digitalRead(BTNS[i]) == LOW) {
        seen[i] = true;
        left--;
        pass("button " + btnName(i));
      }
    }
#if LAB != 5
    for (int p = 2; p <= 12; p++) {
      if (!isButton(p) && idleHigh[p] && !wrongPin[p] && digitalRead(p) == LOW) {
        wrongPin[p] = true;
        fail("a button is on D" + String(p) + ": move that wire");
      }
    }
#endif
    delay(10);
  }
  for (int i = 0; i < BTN_COUNT; i++) {
    if (!seen[i]) fail("no press on " + btnName(i) + ": check its wire and the GND side");
  }
}

void blink(int pin, const String& text) {
  if (pin <= 12 && wrongPin[pin]) return;
  Serial.println("LOOK  " + text);
  pinMode(pin, OUTPUT);
  for (int i = 0; i < 3; i++) {
    digitalWrite(pin, HIGH);
    delay(300);
    digitalWrite(pin, LOW);
    delay(300);
  }
}

void beep(int pin) {
  if (wrongPin[pin]) return;
  Serial.println("LOOK  buzzer D8 beeps now");
  pinMode(pin, OUTPUT);
  for (int i = 0; i < 400; i++) {
    digitalWrite(pin, HIGH);
    delayMicroseconds(568);
    digitalWrite(pin, LOW);
    delayMicroseconds(568);
  }
}

// An analog sensor passes only if the reading moves when the student changes the input.
void checkAnalog(int pin, const String& name, const String& todo) {
  Serial.println(todo + " (10 s)");
  int low = 1023;
  int high = 0;
  unsigned long start = millis();
  while (millis() - start < 10000UL) {
    int v = analogRead(pin);
    if (v < low) low = v;
    if (v > high) high = v;
    delay(50);
  }
  String range = name + " " + String(low) + " to " + String(high);
  if (high - low >= 80) pass(range);
  else fail(range + ": did not change, check the signal wire");
}

#if LAB == 1
void checkLcd() {
  Wire.begin();
#if defined(WIRE_HAS_TIMEOUT)
  Wire.setWireTimeout(25000, true);
#endif
  int found = 0;
  for (int a = 8; a < 120; a++) {
    Wire.beginTransmission(a);
    if (Wire.endTransmission() == 0) {
      found++;
      pass("LCD at 0x" + String(a, HEX) + ": use this as LCD_ADDR");
    }
  }
  if (found == 0) fail("no LCD: check VCC, GND, SDA=A4, SCL=A5");
}
#endif

#if LAB == 2
void checkRfid() {
  SPI.begin();
  rfid.PCD_Init();
  byte v = rfid.PCD_ReadRegister(MFRC522::VersionReg);
  if (v == 0x00 || v == 0xFF) fail("no RC522: check 3.3V, GND, D9-D13 and the solder");
  else pass("RC522 version 0x" + String(v, HEX));
}
#endif

#if LAB == 2 || LAB == 3
void checkServo() {
  if (wrongPin[6]) return;
  Serial.println("LOOK  servo D6 turns and comes back");
  servo.attach(6);
  servo.write(10);
  delay(600);
  servo.write(60);
  delay(600);
  servo.write(10);
  delay(600);
  servo.detach();
}
#endif

#if LAB == 3 || LAB == 5
void checkDht() {
  dht.begin();
  for (int i = 0; i < 3; i++) {
    delay(2200);
    float t = dht.readTemperature();
    if (!isnan(t)) {
      pass("DHT11 " + String(t, 1) + " C");
      return;
    }
  }
  fail("no DHT11: check + - and DATA");
}
#endif

void setup() {
#if LAB == 5
  Serial.begin(115200);
#else
  Serial.begin(9600);
#endif
  delay(300);
  Serial.println();
  Serial.println("WIRING CHECK LAB " + String(LAB));

  checkButtons();
#if LAB == 5
  blink(D1, "RGB turns RED");
  blink(D2, "RGB turns GREEN");
  blink(D5, "RGB turns BLUE");
#else
  blink(5, "green LED D5 blinks 3 times");
  blink(A2, "red LED A2 blinks 3 times");
  beep(8);
#endif
#if LAB == 1
  checkLcd();
#endif
#if LAB == 2
  checkRfid();
#endif
#if LAB == 2 || LAB == 3
  checkServo();
#endif
#if LAB == 3 || LAB == 5
  checkDht();
  checkAnalog(A0, "LDR A0", "COVER the LDR with a hand, then let go");
#endif
#if LAB == 4
  checkAnalog(A1, "sensor A1", "TRIGGER the sensor, then stop");
#endif

  if (fails == 0) Serial.println("DONE  0 FAIL. If every LOOK was right, upload the lab code");
  else Serial.println("DONE  " + String(fails) + " FAIL. Unplug USB, fix, run again");
}

void loop() {
}
