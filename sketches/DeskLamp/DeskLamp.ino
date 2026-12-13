// LAB 2 | Uno จริง (ต่อเพิ่มจาก LAB 1): D3 สลับโหมด, A1 ตัวหมุน, A0 แสง LDR, D9/10/11 RGB
// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const int LIMIT = 450;        // เกณฑ์ความมืดในโหมด AUTO (ต่ำกว่านี้ = เปิดไฟ)
const int WARM_R = 255;       // สีส้มอุ่นเวลาโหมด AUTO เปิดไฟ (0–255)
const int WARM_G = 140;
const int WARM_B = 40;
// ==========================================

bool automatic = false;       // false = MANUAL (หมุนหรี่เอง), true = AUTO (ตามแสง)
bool lastMode = HIGH;

void setup() {
  Serial.begin(9600);
  pinMode(3, INPUT_PULLUP);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  pinMode(11, OUTPUT);
  Serial.println("MANUAL");
}

void loop() {
  // 1) รับค่า (Input)
  bool modeBtn = digitalRead(3);
  int knob = analogRead(A1);     // 0–1023 จากตัวหมุน
  int light = analogRead(A0);    // 0–1023 จาก LDR + R 10 kOhm

  // 2) ตัดสินใจ (Rule + State)
  if (modeBtn == LOW && lastMode == HIGH) {
    automatic = !automatic;
    Serial.println(automatic ? "AUTO" : "MANUAL");
  }
  lastMode = modeBtn;

  int r = 0, g = 0, b = 0;
  if (automatic) {
    if (light < LIMIT) {         // มืดกว่าเกณฑ์ -> เปิดไฟส้มอุ่น
      r = WARM_R; g = WARM_G; b = WARM_B;
    }
  } else {
    int level = map(knob, 0, 1023, 0, 255);   // แปลง 0–1023 เป็นความสว่าง 0–255
    r = level; g = level * 3 / 5; b = level / 4;
  }

  // 3) สั่งงาน (Output)
  analogWrite(9, r);
  analogWrite(10, g);
  analogWrite(11, b);

  Serial.print(automatic ? "AUTO   " : "MANUAL ");
  Serial.print("knob:");  Serial.print(knob);
  Serial.print(",light:"); Serial.print(light);
  Serial.print(",R:");    Serial.println(r);
  delay(100);
}
