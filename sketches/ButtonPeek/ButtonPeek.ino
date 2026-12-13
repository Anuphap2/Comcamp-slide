// LAB 1A | Uno จริง: ทดลองอ่านปุ่ม D2 ตัวเดียว (6 บรรทัด)
// ต่อปุ่มคร่อมร่อง e12-f12-e14-f14 · D2 -> a12 · GND -> j14
void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);   // ดึงขา 2 ขึ้น HIGH ไว้ก่อน
}

void loop() {
  int btn = digitalRead(2);   // 1) รับค่า: ปล่อย = 1, กด = 0
  Serial.println(btn);        // 2) แสดงผลบน Serial Monitor (9600)
  delay(150);                 // ลองกดค้าง 2 วินาที แล้วดูเลข 0 วิ่งรัว!
}
