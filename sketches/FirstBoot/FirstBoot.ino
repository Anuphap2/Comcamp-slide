// พื้นฐาน | Uno จริง เสียบสาย USB ข้อมูล
// === ส่วนที่ลองแก้ได้ (Safe Edit Zone) ===
const char* MY_NAME = "COMCAMP";   // เปลี่ยนเป็นชื่อเล่นภาษาอังกฤษของตัวเอง (เช่น "TON")
const int WAIT_MS = 1000;          // ลองเปลี่ยนเป็น 500 แล้วดูความเร็ว
// ==========================================

void setup() {
  Serial.begin(9600);              // เปิดช่องคุยกับคอม 9600
  Serial.println(MY_NAME);         // พิมพ์ชื่อของเราครั้งเดียวตอนเริ่ม
}

void loop() {
  Serial.println("READY");         // พิมพ์ซ้ำทุก ๆ WAIT_MS มิลลิวินาที
  delay(WAIT_MS);
}
