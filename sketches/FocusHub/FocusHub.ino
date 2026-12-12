// LAB 3–4 | Uno. See slide #uno-map. Passive piezo only.
// 0 = buttons, 1 = also listen for IR commands (Arduino-IRremote 4.4.1)
#define USE_REMOTE 0
const int REMOTE_KEY = -1;   // replace with the decimal command you observed
const unsigned long UNIT_MS = 1000UL; // 60000UL for real minutes
const int LIGHT_LIMIT = 400;
const int HOT = 30;
#include <DHT.h>
#if USE_REMOTE
#include <IRremote.hpp>
#endif
DHT climate(4, DHT11);
bool focus = false, oldStart = HIGH, oldBell = HIGH;
unsigned long started, duration, lastAir, lastReport;
int missed = 0;
float temp = NAN, rh = NAN;

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
  for (int p = 9; p <= 11; p++) pinMode(p, OUTPUT);
  climate.begin();
#if USE_REMOTE
  IrReceiver.begin(7, DISABLE_LED_FEEDBACK);
#endif
  Serial.println("READY");
}

// Short software chirp to avoid sharing the IR receiver's timer.
void chirp() {
  pinMode(8, OUTPUT);
  for (int i=0; i<80; i++) {
    digitalWrite(8, HIGH); delayMicroseconds(500);
    digitalWrite(8, LOW); delayMicroseconds(500);
  }
}

void finishSession() {
  focus = false;
  Serial.print("BREAK missed:");
  Serial.println(missed);
  chirp();
}

void loop() {
  bool start = digitalRead(3);
  bool bell = digitalRead(2);
  bool toggle = start == LOW && oldStart == HIGH;
#if USE_REMOTE
  if (IrReceiver.decode()) {
    if (IrReceiver.decodedIRData.protocol != UNKNOWN &&
        !(IrReceiver.decodedIRData.flags & IRDATA_FLAGS_IS_REPEAT)) {
      int command = IrReceiver.decodedIRData.command;
      Serial.print("remote:"); Serial.println(command);
      if (REMOTE_KEY >= 0 && command == REMOTE_KEY) toggle = true;
    }
    IrReceiver.resume();
  }
#endif
  int units = map(analogRead(A1), 0, 1023, 5, 25);
  unsigned long now = millis();
  if (toggle) {
    if (focus) finishSession();
    else {
      duration = units * UNIT_MS;
      started = now;
      missed = 0;
      focus = true;
      Serial.println("FOCUS");
    }
  }
  if (focus && now - started >= duration) finishSession();
  if (bell == LOW && oldBell == HIGH) {
    if (focus) missed++;
    else chirp();
  }
  oldStart = start;
  oldBell = bell;
  if (now - lastAir >= 2500) {
    lastAir = now;
    temp = climate.readTemperature();
    rh = climate.readHumidity();
  }
  int light = analogRead(A0);
  bool warn = (light < LIGHT_LIMIT || temp > HOT);
  digitalWrite(9, focus && warn);
  digitalWrite(10, !focus);
  digitalWrite(11, focus && !warn);
  if (now - lastReport >= 500) {
    lastReport = now;
    Serial.print("light:"); Serial.print(light);
    Serial.print(",temp:"); Serial.print(temp);
    Serial.print(",rh:"); Serial.print(rh);
    Serial.print(",set:"); Serial.print(units);
    Serial.print(",left:"); Serial.print(focus ? (duration - (now - started) + 999) / 1000 : 0);
    Serial.print(",missed:"); Serial.println(missed);
  }
  delay(25);
}
