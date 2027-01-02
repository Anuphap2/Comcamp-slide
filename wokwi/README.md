# วงจร Wokwi ของ LAB 2–4

วงจรชุดที่รันผ่านในซิม สายตรงกับ [WIRING_GUIDE.md](../WIRING_GUIDE.md) ทุกเส้น

## เปิดจากลิงก์

| LAB | ลิงก์ |
| :--- | :--- |
| 2 | https://wokwi.com/projects/485098895867273217 |
| 3 | https://wokwi.com/projects/485098940382475265 |
| 4 | https://wokwi.com/projects/485098972723708929 |

กดปุ่ม Play สีเขียวเพื่อรัน แก้ลองได้ ต้นฉบับไม่เปลี่ยน

## ถ้าลิงก์เปิดไม่ได้ ให้วางไฟล์เอง

1. เปิด https://wokwi.com/projects/new/arduino-uno
2. แท็บ `diagram.json` ลบของเดิม แล้ววางไฟล์ `diagram.json` ของ LAB นั้น
3. แท็บ `sketch.ino` ลบของเดิม แล้ววางไฟล์ `sketch.ino`
4. LAB 2 และ 3 กดลูกศรข้างแท็บ เลือก New file ตั้งชื่อ `libraries.txt` แล้ววางไฟล์ `libraries.txt`
5. กดปุ่ม Play สีเขียว

## ต่างจากของจริงตรงไหน

| LAB | ในซิม | ของจริง |
| :--- | :--- | :--- |
| 3, 4 | ตัวหมุน `LDR` ต่อที่ f1, f3, f6 | LDR ที่ f1–f3 และ R 10 kΩ ที่ g3–g6 |
| 3, 4 | DHT22 | DHT11 โมดูล 3 ขา ต่อตามตัวอักษร S + − |
| 4 | ตัวหมุน `A1 sensor` | Flame, Sound หรือ Water Level หนึ่งตัว |

บอร์ดจริงให้ใช้โค้ดในโฟลเดอร์ [sketches](../sketches) เพราะโค้ด LAB 3 ในนี้ตั้งเป็น DHT22

LAB 5 ไม่มีไฟล์ซิม เพราะ Wokwi ไม่มี NodeMCU ให้ต่อตาม [ผัง LAB 5](../wiring_diagrams/5_LAB5_SmartRoom_ESP8266.png)
