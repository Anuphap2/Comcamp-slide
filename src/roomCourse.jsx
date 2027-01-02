import { IdeaWallVisual } from './IdeaWallVisual.jsx';
import { RuleDemo } from './RuleDemo.jsx';
import { RoomDemo, RoomCheck } from './SmartRoom.jsx';
import { BoardGuide, Wiring } from './QueueLab.jsx';
import { Walk, Predict } from './HubSlides.jsx';
import { DoorbellBoard, LampBoard, LdrBoard, DhtBoard, IrBoard, EspRoomBoard, SmartDisplayBoard, RfidDoorBoard, SmartCurtainBoard, SecuritySensorBoard } from './BreadboardDiagrams.jsx';
import { UnoWebBonus } from './UnoWebBonus.jsx';
import { KeepTerms, Syntax } from './SlideText.jsx';
import { thaiKeep } from './thaiWrap.js';
import { EspWifiFigure, EspPowerFigure } from './EspPhoto.jsx';
import {
  CampRoadmapVisual,
  SmartHomeRoadmapVisual,
  RfidAuthFlowVisual,
  SmartHomeZonesVisual,
  SecurityFlowVisual,
  LcdVisual,
  ServoDetachVisual,
  AiPromptVisual,
  DoorbellFlowVisual,
  ButtonMapVisual,
  RfidTapVisual,
  SignalChips,
  DeskLampModesVisual,
  DeskCheckVisual,
  CalibrateLimitVisual,
  AfternoonAddVisual,
  FocusColorsVisual,
  SilentTestVisual,
  DayOneWrapVisual,
  EspConnectVisual,
  LocalWifiVisual,
  MapScaleVisual,
  SixModesVisual,
  OfflineTimerVisual,
  DeadbandVisual,
  OtaEditVisual,
  RulePredictData,
  QcBadgesVisual,
} from './LessonVisuals.jsx';
import { PitchClock, SharkRound, PortfolioEvidence, HelpTable } from './WrapUp.jsx';
const wifi = 'SmartRoom.ino',
  team = 'RoomProject.ino';
const lesson = (act, time, title, steps, check, notes, extra = {}) => ({
  act,
  time,
  title,
  steps,
  check,
  notes,
  ...extra,
});
const demo = <RoomDemo />;
// Sketch excerpt under the figure; `marks` are the snippets the cues tell students to edit.
const labCode = (code, marks) => (
  <pre className="lab-code">
    <Syntax marks={marks}>{code}</Syntax>
  </pre>
);
// The step that opens the board's own web page. It is the same step on both pages that use it.
const openBoard = (before, after) => ({
  keep: 'open-step',
  text: (
    <>
      <KeepTerms>{thaiKeep(before)}</KeepTerms>
      {' '}
      <span data-keep="board-address" data-lift="">http://192.168.4.1</span>
      <KeepTerms>{thaiKeep(after)}</KeepTerms>
    </>
  ),
});
// One sketch over two slides: the parts of loop() are marked so the page turn can open it up.
const loopSketch = (setup, body) => (
  <pre data-keep="sketch">
    {setup}
    <span data-keep="loop-head" data-lift=""><Syntax>{'void loop() {'}</Syntax></span>
    <span data-keep="loop-body" data-lift="" style={{ display: 'block' }}>{body}</span>
    <span data-keep="loop-end" data-lift="">{'}'}</span>
  </pre>
);
const scene = (act, time, title, check, notes) =>
  lesson(act, time, title, null, check, notes, { view: demo });
const day = 'วันแรก · เริ่มจากศูนย์',
  bell = 'LAB 1 · Tinkercad',
  knob = 'LAB 2 · Smart Desk Lamp',
  desk = 'LAB 3 · Smart Focus Station',
  ir = 'LAB 4 · Universal Remote',
  wifiLab = 'LAB 5.1 · Go Wireless',
  phone = 'LAB 5.2 · Live Dashboard',
  rule = 'LAB 5.3 · Automation',
  project = 'ชิ้นงาน 2 · โปรเจกต์อิสระ',
  delivery = 'ชิ้นงาน 1 · Smart Room Hub';
export const roomCourse = {
  welcome: {
    room: true,
    notes:
      '**09.00** เปิดด้วยเสียงกริ่งจากชุดสาธิตของพี่ ถามว่าใครเคยหยิบมือถือมาตั้งเวลาอ่านหนังสือแล้วหลุดไปดูคลิป ให้หนึ่งคนลองกดกริ่งตอน Focus และตอนว่าง ถ้ายังไม่มีชุดจริง ให้ใช้สถานการณ์หน้าถัดไป',
  },
  'night-before': lesson(
    day,
    '09.00–09.05',
    'ถ้าให้ของหนึ่งอย่าง "คิดเองได้" จะเลือกอะไร?',
    null,
    'เลือกคำตอบบนมือถือ',
    'ชวนน้องยกมือเลือกตามประสบการณ์จริง (ไม่มีใครต้องเดาคำตอบหลอก!) แล้วเชื่อมกลับไปที่หน้าแรกว่าทั้ง 3 ข้อใช้หลักการเดียวกันหมดคือ Sense → Decide → Act',
    {
      view: (
        <Predict
          quizId="night-before"
          solution="poll"
          prompt={null}
          choices={[
            ['ไฟหรือม่านที่ปรับเองตามแสงรอบตัว', '', 'lamp'],
            ['ประตูที่ล็อกกลับเองหลังเดินผ่าน', '', 'lock'],
            ['ตัวเตือนเมื่อมีเรื่องผิดปกติ (ไฟ · น้ำ · เสียง)', '', 'bell'],
          ]}
        />
      ),
    },
  ),
  'room-demo': scene(
    'Smart Room Hub · ลองก่อนสร้าง',
    '09.05–09.09',
    'ถ้าห้องอ่านหนังสือปรับตัวได้ อยากให้มันทำอะไร?',
    'เลื่อนแสงใน Auto ไปทางขวาจนไฟดับ แล้วเลือก Focus โดยไม่ขยับแถบแสง ไฟเปลี่ยนอย่างไร?',
    'เริ่มที่ Auto เลื่อนแสงขึ้นเกิน 430 ไฟจะดับ เลือก Focus ที่แสงเดิม ไฟจะหรี่ลงแต่ยังติดอยู่ ถามว่าถ้าอ่านหนังสืออยู่ อยากให้ห้องทำแบบไหน',
  ),
  'two-builds': lesson(
    day,
    '09.09–09.12',
    '3 วันนี้เราจะเดินทางไปไหนกัน?',
    null,
    '',
    'อย่าเพิ่งเฉลยคำตอบหรือ Project Demo เก็บไว้เฉลยตอนจบวันแรก (หน้า day-one)!',
    {
      view: (
        <div className="roadmap-stage">
          <SmartHomeRoadmapVisual />
          <div className="slide-legend" aria-label="กติกาสีสไลด์">
            <span className="lg-concept">ขาว = ฟังคอนเซปต์</span>
            <span className="lg-quiz">น้ำเงิน = ลองตอบบนมือถือ (Quiz)</span>
            <span className="lg-lab">ดำ = ลงมือทำ (LAB)</span>
          </div>
        </div>
      ),
    },
  ),
  'lab-map': lesson(
    day,
    '09.12–09.15',
    'จากกริ่งหนึ่งปุ่ม สู่ห้องที่ทำงานได้เอง',
    [
      ['เช้า · Uno จริง (ชั้น 1–2)', '1  ทำกริ่งห้ามรบกวนที่นับครั้งตอนโหมดเงียบ\n2  เติมตัวหมุน + RGB + แสง LDR เป็นโคมไฟโต๊ะ'],
      ['บ่าย · Uno จริง (ชั้น 3–4)', '3  เติม DHT11 แค่ 3 เส้น รวมเป็นตัวจับเวลาอ่านหนังสือ\n4  เพิ่มตัวรับรีโมต IR สั่งเริ่มจากอีกฝั่งโต๊ะ'],
      ['พรุ่งนี้ · ESP8266', '5  ย้ายขึ้น NodeMCU ใช้มือถือปรับกฎและลองปิด Wi-Fi ก่อนส่งงาน'],
    ],
    'ตอนจบทุกคนต้องชี้ได้ว่าอะไรรับค่า (Input) อะไรตัดสินใจ (Rule) และผลออกที่ไหน (Output)',
    'ชี้กรอบ Input → Rule → Output ที่ใช้ซ้ำในทุกแล็บ วันแรกต่อสะสมบน Uno เดิม วันที่สองเปลี่ยนบอร์ดขึ้น Wi-Fi',
  ),
  'meet-board': lesson(
    day,
    '09.15–09.27',
    'จับขอบบอร์ด หันช่องสีเงินไปทางซ้าย',
    null,
    'ลองชี้ช่อง USB เลข 2 และ GND โดยยังไม่เสียบไฟ พับเก็บสายไว้จนถึงช่วงบ่าย',
    'ให้เด็กดูของจริงที่ยังไม่จ่ายไฟ มือแห้ง วางบอร์ดบนโต๊ะเรียบที่ไม่มีเศษโลหะ รูสีดำเป็นช่องเสียบสาย เรียกแต่ละจุดว่าขา ให้คนหนึ่งชี้ อีกคนอ่านตัวหนังสือ ถ้ารุ่นไม่ตรงภาพให้อ่านป้ายจริงก่อน',
    {
      view: (
        <div className="grid-2">
          <BoardGuide />
          <div className="card">
            <h2>Arduino Uno R3 คืออะไร?</h2>
            <p>คอมพิวเตอร์เล็ก ๆ ที่รับข้อมูลแล้วทำตามคำสั่ง เช่น อ่านว่ากดปุ่มไหม แล้วสั่งให้ไฟติด</p>
            <br />
            <p>USB ส่งไฟและโปรแกรมจากคอม ขา 2 รับสัญญาณปุ่ม ส่วน GND เป็นทางกลับของวงจร</p>
          </div>
        </div>
      ),
    },
  ),
  'circuit-path': {
    notes:
      '**09.27–09.31** ชวนชี้เส้นทางจากขา 8 ผ่านตัวต้านทานและหลอดไฟกลับ GND ทดลองตัดเส้นทางบนจอ ตัวต้านทานช่วยจำกัดกระแส เลขกระแสเป็นตัวอย่างสำหรับ LED ที่มีแรงดันตกคร่อมประมาณ 2V บน Uno เท่านั้น',
  },
  breadboard: {
    notes:
      '**09.31–09.40** แผงสีขาวใช้เสียบขาแทนการบัดกรี แตะ a12 แล้วถามว่า e12 ต่อถึงไหม ลองข้ามไป f12 ให้เห็นว่าร่องกลางแยกสองฝั่ง เลขเดียวกันต้องอยู่ฝั่งเดียวกันด้วย รางยาวอาจแบ่งช่วง ให้พี่ตรวจแผงจริง',
  },
  'first-path': lesson(
    day,
    '09.40–09.45',
    'สั่งงานบอร์ดครั้งแรก เริ่มอ่านตรงไหน?',
    null,
    'ชี้วงเล็บปีกกาที่ครอบแต่ละชุดคำสั่ง และเครื่องหมาย ; ที่ปิดท้ายคำสั่ง',
    'ให้น้องคนหนึ่งเป็น setup พูดว่าเปิดช่อง แล้วอีกคนเป็น loop พูด READY ซ้ำ นับจังหวะก่อนเปิดคอม',
    {
      view: (
        <Walk
          code={
            'void setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  Serial.println("READY");\n  delay(1000);\n}'
          }
          rows={[
            ['setup ทำครั้งเดียว', 'เปิดช่องคุยกับคอมที่ความเร็ว 9600 บิตต่อวินาที เมื่อรีเซ็ตจะกลับมาเริ่มใหม่'],
            ['loop ทำซ้ำ', 'พิมพ์ READY ขึ้นบรรทัดใหม่ แล้วรอ 1,000 มิลลิวินาที หรือ 1 วินาที'],
            ['ลองทาย', 'ถ้าเปลี่ยน 1000 เป็น 500 ในเวลาเท่าเดิม จะเห็นข้อความมากขึ้นหรือน้อยลง?'],
          ]}
        />
      ),
    },
  ),
  'tinkercad-demo': {
    notes:
      '**09.43–09.55** วิทยากรต่อวงจรจำลองบน Tinkercad ฉายจอใหญ่และถามให้น้องช่วยทายทีละขั้น (ไม่ต้องเสียเวลาให้น้องล็อกอินเอง) แล้วเข้าสู่ LAB 1 ต่อปุ่มบน Uno จริง',
  },
  'first-run': lesson(
    day,
    '09.55–10.00',
    'เตรียมเข้าสู่ LAB 1 บนบอร์ดจริง',
    [
      ['1 · พร้อมลงมือ', 'เข้าใจวงจรปิด รางไฟ และโครงสร้าง setup/loop แล้ว'],
      ['2 · กฎเหล็ก', 'ถอดสาย USB ทุกครั้งก่อนเสียบหรือย้ายสายบนเบรดบอร์ด'],
      ['3 · สลับหน้าที่', 'ตกลงกันว่าใครเป็นคนต่อสายและใครเป็นคนตรวจใน LAB 1'],
    ],
    'หน้าถัดไปเริ่มโจทย์ LAB 1 และจะเปิด Arduino IDE เมื่อต่อปุ่มแรกเสร็จ',
    'ใช้เมื่อเปิดโหมดคู่มือเต็ม โหมดสอนหลักจะเข้าสู่ LAB 1 ทันทีหลังจบช่วงปูพื้นฐาน',
    { codeFile: 'FirstBoot.ino' },
  ),
  'bell-hook': lesson(
    bell,
    '10.05–10.09',
    'กดกริ่งค้าง 3 วินาที ควรนับกี่ครั้ง?',
    null,
    'โหวตบนมือถือ แล้วดูตัวอย่างกริ่งสำเร็จ',
    'ใช้นิ้วแตะโต๊ะค้างให้เห็นความต่างระหว่างกำลังกดกับเพิ่งกด คำตอบคือข้อ 2 (นับเฉพาะจังหวะเปลี่ยนจากปล่อยเป็นกด = edge detection)',
    {
      view: (
        <Predict
          quizId="bell-hook"
          solution={2}
          prompt={null}
          choices={[
            ['นับทุกครั้งที่อ่านได้ LOW', ''],
            ['นับเฉพาะตอนเปลี่ยนจากปล่อยเป็นกด', ''],
          ]}
        />
      ),
    },
  ),
  'button-map': lesson(
    bell,
    '10.14–10.21',
    'ปุ่มกริ่งตัวแรก\nใช้สายแค่สองเส้น\nต่อที่ไหนบ้าง?',
    null,
    'หยุด Simulation ก่อนแก้สาย',
    'ใช้วงจรของตัวเอง ต่อปุ่มในจอเท่านั้น',
    {
      view: <ButtonMapVisual />,
      cues: ['ใช้วงจรที่ตั้งชื่อไว้เมื่อกี้', 'วางปุ่มคร่อมร่องกลางที่แถว 12 กับ 14', 'ต่อ D2 → a12 และ GND → j14'],
      numbered: true,
      warn: true,
    },
  ),
  digital: { notes: 'ลองกดปุ่มจำลองแล้วเทียบ HIGH กับ LOW' },
  'arduino-ide-steps': lesson(
    bell, '10.09–10.14', 'สร้างวงจรกริ่งคนละ 1 วงจร', null, '',
    'ให้ทุกคนตั้งชื่อวงจรแล้ววางอุปกรณ์ก่อนเริ่มต่อ',
    { view: <pre style={{fontSize:'1.75cqw',lineHeight:1.8}}>{'Tinkercad Circuits\n  → Create new Circuit\n\nArduino Uno R3\nBreadboard Small\nPushbutton'}</pre>, cues: ['เข้าห้องเรียนจากลิงก์ที่พี่แจก', 'สร้างวงจรใหม่ ตั้งชื่อด้วยชื่อเล่นและเลขที่', 'วาง Uno แผงเสียบ และปุ่ม 1 ตัว ยังไม่ต้องเริ่มจำลอง'], numbered: true },
  ),
  'first-boot': lesson(
    bell, '10.24–10.28', 'ตั้งให้ D2 รับค่าจากปุ่ม', null, '',
    'เริ่มจากโครงโปรแกรมอ่านปุ่ม',
    {
      view: loopSketch(
        <Syntax marks={['Serial.begin(9600)', 'INPUT_PULLUP']}>
          {'void setup() {\n  Serial.begin(9600);\n  pinMode(2, INPUT_PULLUP);\n}\n\n'}
        </Syntax>,
        <Syntax>{'  // อ่านปุ่มตรงนี้'}</Syntax>,
      ),
      cues: ['เปิด Code เลือก Text แล้วแทนที่โค้ดเดิม', 'Serial.begin เปิดช่องส่งข้อความ', 'pinMode ตั้ง D2 ให้ปล่อยแล้วอ่านได้ 1 เว้น loop ไว้เติมหน้าถัดไป'],
      numbered: true,
    },
  ),
  'button-peek': lesson(
    bell,
    '10.28–10.34',
    'เติม loop แล้วอ่านค่าปุ่ม',
    null,
    'ไม่ได้กดปุ่มแต่เลข 0 ค้าง?\nหยุดจำลองแล้วเช็ก a12 กับ j14',
    'ขั้นกลางที่สำคัญมากก่อนเข้า Doorbell: ให้ลอง ButtonPeek.ino ใน Tinkercad เห็นกับตาว่าปล่อย=1 กดค้าง=0 วิ่งรัว! น้องจะเข้าใจเหตุผลของ INPUT_PULLUP และ edge detection ทันที',
    {
      view: loopSketch(
        <Syntax marks={['9600']}>
          {'void setup() {\n  Serial.begin(9600);\n  pinMode(2, INPUT_PULLUP);\n}\n'}
        </Syntax>,
        <Syntax marks={['digitalRead(2)']}>
          {'  int btn = digitalRead(2);\n  Serial.println(btn);\n  delay(150);'}
        </Syntax>,
      ),
      codeFile: 'ButtonPeek.ino',
      cues: ['เติม 3 บรรทัดใน loop แล้วกด Start Simulation', 'เปิด Serial Monitor 9600 แล้วกดปุ่ม D2 ค้างไว้ 2 วินาที'],
      numbered: true,
      warn: true,
    },
  ),
  'i2c-spi': lesson(
    'LAB 1 · Tinkercad',
    '10.36–10.41',
    'ให้จอ LCD แสดงจำนวนครั้งที่กดกริ่ง',
    null, '',
    'ใช้จอจำลองใน Tinkercad',
    { view: <LcdVisual />, cues: ['เลือก LCD 16×2 (I2C) ในวงจรจำลอง', 'ตั้ง Type เป็น PCF8574 และ Address เป็น 32 (เท่ากับ 0x20)', 'ต่อรางลบกับ GND แล้วต่อจอตามผัง 4 เส้น'] },
  ),
  'servo-pwm': lesson(
    'LAB 2 · Smart Door Lock (RFID)',
    '11.00–11.04',
    'ถ้าเปลี่ยนเสียงกริ่ง\nเป็นกลอนที่ขยับได้ล่ะ?',
    null,
    'ห้ามใช้มือฝืนหรือจับแกน Servo ค้าง',
    'ชี้ให้เห็นความแตกต่างระหว่าง PWM หรี่ไฟ (RGB) กับ PWM สั่งมุม (Servo)',
    { view: <ServoDetachVisual />, codeFile: 'SmartDoorRFID.ino', cues: ['Servo คือมอเตอร์ที่สั่งมุมได้ ใช้หมุนกลอนประตู','attach เริ่มส่งสัญญาณ · write เลือกมุม · detach หยุดส่ง'], warn: true },
  ),
  'ai-prompting': lesson(
    'Smart Home Hackathon · AI Engineering',
    '13.30–13.35',
    'ใช้ AI ยังไงให้เป็นวิศวกร\n(ไม่โดนกรรมการจับโป๊ะ!)',
    null,
    '',
    'ค่ายนี้ไม่ห้าม AI แต่สอนใช้แบบวิศวกรมืออาชีพ: Prompt ชัด → อ่านเข้าใจ → เทสกับของจริง',
    {
      view: <AiPromptVisual />,
      cues: [
        'บอกชื่อบอร์ดกับขาที่ต่อจริงให้เป๊ะ',
        'บอกสิ่งที่อยากให้ทำ และข้อจำกัดให้ครบ',
        'ทดสอบกับของจริง 2 เคส (ปกติ + แกล้ง) แล้วอธิบายโค้ดให้ได้ทุกบรรทัด',
      ],
      numbered: true,
    },
  ),
  'portfolio-takeaways': lesson(
    'สรุปจบค่าย · ComCamp #25',
    'ก่อนปิดค่าย',
    '3 วันนี้ได้อะไรติดตัว เอาไปใส่พอร์ต TCAS ได้เลย!',
    null,
    '',
    'ให้น้องถ่ายรูปคู่ผลงานและเก็บรวมโฟลเดอร์ไฟล์โค้ดกับคลิปไว้ก่อนเก็บอุปกรณ์',
    { view: <PortfolioEvidence />, tone: 'cue' },
  ),
  'bell-wires': lesson(
    'LAB 1 · Tinkercad (LCD 1602 I2C)',
    '10.41–10.51',
    'เพิ่มปุ่มโหมดเงียบ เสียงกริ่ง และไฟสถานะ',
    null,
    'เก็บ D2 และจอไว้ ต่อเพิ่มทีละส่วนตามพี่',
    'เนื่องจากจอ I2C ชุดจริงยังไม่บัดกรี จึงทำ LAB 1 บน Tinkercad ก่อน แล้วลงบอร์ดจริงตั้งแต่ LAB 2 (RFID ที่บัดกรีเตรียมไว้แล้ว) · ใน Tinkercad ตั้ง Type จอเป็น PCF8574 และ Address 0x20',
    { view: <SmartDisplayBoard />, tone: 'cue' },
  ),
  lab1: lesson(
    'LAB 1 · Tinkercad (LCD 1602 I2C)',
    '10.51–10.57',
    'กดกริ่งตอนห้ามรบกวน\nจอจะบอกอะไร?',
    null,
    '',
    'ถ้าเน็ตมอช้า ให้วิทยากรเปิด Tinkercad บนจอใหญ่แล้วชวนทั้งห้องช่วยกันแก้โค้ดสด',
    {
      view: <DoorbellFlowVisual />,
      codeFile: 'SmartDisplay.ino',
      cues: [
        'คัดลอก SmartDisplay.ino ลง Tinkercad\nจอ Type = PCF8574\nตรวจ LCD_ADDR = 0x20',
        'ตั้ง ROOM_LABEL แล้วกด Start Simulation กด D2 เรียกกริ่ง',
        'แตะ D3 สั้น ๆ เข้าโหมดเงียบ กดแล้วปล่อย D2 สามครั้ง ดูยอด Missed',
      ],
      numbered: true,
    },
  ),
  'rfid-hook': lesson(
    'LAB 2 · Smart Door Lock (RFID)',
    '11.04–11.08',
    'แตะบัตรปลดล็อกประตู\nถ้าบัตรมั่วล่ะ?',
    null,
    'RC522 ใช้ไฟ 3.3V เท่านั้น',
    'ชวนน้องทายก่อนเฉลยเรื่อง Lockout 3 ครั้ง 10 วินาทีตอนลงมือเขียนโค้ดจริง',
    {
      view: <RfidTapVisual />,
      codeFile: 'SmartDoorRFID.ino',
      cues: ['RFID อ่านรหัสบัตร (UID) โดยไม่ต้องเสียบ ถ้ารหัสอยู่ในรายการจึงสั่ง Servo เปิดกลอน', 'RC522 คุยกับ Uno ผ่าน SPI ขา SDA บนตัวอ่านนี้ทำหน้าที่เลือกอุปกรณ์ (SS)'],
      warn: true,
    },
  ),
  'rfid-wires': lesson(
    'LAB 2 · Smart Door Lock (RFID)',
    '11.08–11.32',
    'เริ่มบน Uno จริง · ต่อ RC522 ผ่าน SPI และ Servo',
    null,
    'ถอด USB ก่อน! VCC ของ RC522 เข้าขา 3.3V เท่านั้น',
    'ไลบรารีที่ต้องมี: MFRC522 (by GithubCommunity) + Servo (built-in) · โค้ดตั้ง USE_LCD = 0 ไว้แล้ว ดูสถานะบน Serial + LED D5/A2 + Buzzer D8 ได้ทันที',
    { view: <RfidDoorBoard />, tone: 'caution' },
  ),
  'rfid-lab': lesson(
    'LAB 2 · Smart Door Lock (RFID)',
    '11.32–11.51',
    'ปลดล็อกประตูด้วยบัตรตัวเอง',
    null,
    'พักเที่ยง: ถอดแค่สาย USB · อุปกรณ์อื่นปล่อยไว้',
    '',
    {
      view: (
        <>
          <RfidAuthFlowVisual />
          {labCode(
            'const char* ALLOW_UIDS[] = {\n  "AA:BB:CC:DD", // บัตรขาว\n  "11:22:33:44"  // พวงกุญแจ\n};',
            ['"AA:BB:CC:DD"', '"11:22:33:44"'],
          )}
        </>
      ),
      codeFile: 'SmartDoorRFID.ino',
      cues: [
        'ให้ TA ตรวจสายก่อนเสียบ USB เปิด Arduino IDE เลือก Uno และพอร์ต แล้วกด Upload',
        'เปิด Serial Monitor 9600 แตะบัตร ใส่ UID ใน ALLOW_UIDS แล้วอัปโหลดใหม่',
        'เทียบบัตรที่อนุญาตกับบัตรนอกบัญชี แล้วจับเวลาว่ากลอนล็อกกลับเมื่อไร',
      ],
      numbered: true,
      warn: true,
    },
  ),
  'curtain-wires': lesson(
    'LAB 3 · Smart Climate & Auto-Curtain',
    '13.22–13.50',
    'เพิ่ม DHT11 (D4) และ LDR+10kΩ (A0) ทำม่านอัตโนมัติ',
    null,
    'ถอด USB ก่อน! R 10 kΩ คือแถบสีน้ำตาล-ดำ-ส้ม',
    'ใช้ Servo D6 ต่อจากประตู จอ LAB 1 เป็นจอจำลอง ใช้ Serial แทนจอจริง',
    { view: <SmartCurtainBoard />, tone: 'caution' },
  ),
  'curtain-lab': lesson(
    'LAB 3 · Smart Climate & Auto-Curtain',
    '13.55–15.00',
    'เปลี่ยนจากไฟเป็นม่าน\nใช้สองเกณฑ์เหมือนเดิม',
    null,
    '',
    '',
    {
      view: (
        <pre marks={['360', '460']}>
          {
            'const int LIGHT_CLOSE = 360;\nconst int LIGHT_OPEN = 460;\n\nif (lightVal < LIGHT_CLOSE)\n  setCurtain(true);\nelse if (lightVal > LIGHT_OPEN)\n  setCurtain(false);'
          }
        </pre>
      ),
      codeFile: 'SmartCurtain.ino',
      cues: [
        'อัปโหลด SmartCurtain.ino\nเปิด Serial 9600 ดู L / T / H / CURTAIN',
        'บัง LDR ดูม่านหมุนปิด–เปิด\nกด D3 สลับ AUTO ↔ MANUAL',
        'ลอง 350 → 400 กับ 470 → 400 ตอนไปถึง 400 ม่านอยู่ท่าเดียวกันไหม?',
      ],
      numbered: true,
    },
  ),
  'security-wires': lesson(
    'LAB 4 · Smart Security Sensor Lab',
    '15.15–15.35',
    'เลือกเซนเซอร์กันภัยเอง 1 จาก 3 ต่อเข้าขา A1!',
    null,
    'ถอด USB ก่อน! เสียบทีละ 1 โมดูล · ขาสัญญาณ AO หรือ S เข้า A1',
    'สอนแนวคิด Noise Filtering ด้วย REQUIRED_HITS (ต้องเกินเกณฑ์ติดกันหลายรอบถึงแจ้งเตือน) และ Alarm Latch (ค้างเตือนจนกว่าจะกด D3 รับทราบ)',
    { view: <SecuritySensorBoard />, tone: 'caution' },
  ),
  'security-lab': lesson(
    'LAB 4 · Smart Security Sensor Lab',
    '15.35–16.30',
    'วัดค่าจริง ตั้งเกณฑ์เตือนภัย',
    null,
    'Flame Sensor: เจอเปลวไฟ ค่าจะลดลง',
    '',
    {
      view: (
        <>
          <SecurityFlowVisual />
          {labCode(
            '// 1=Flame 2=Sound 3=Water\n#define SENSOR_MODE 1\nconst int SENSOR_LIMIT = 450;\nconst int REQUIRED_HITS = 3;',
            ['SENSOR_MODE 1', 'SENSOR_LIMIT = 450', 'REQUIRED_HITS = 3'],
          )}
        </>
      ),
      codeFile: 'SmartSecurity.ino',
      cues: [
        'เลือก SENSOR_MODE แล้วอัปโหลด เปิด Serial Plotter ที่ 9600 เพื่อดูกราฟ',
        'วัดตอนปกติกับตอนทดสอบ ตั้ง SENSOR_LIMIT ไว้ระหว่างสองค่าแล้วอัปโหลด',
        'REQUIRED_HITS คือจำนวนครั้งติดกันที่เข้าเกณฑ์ ลอง 1 กับ 5 แล้วกด D3 รับทราบ',
      ],
      numbered: true,
    },
  ),
  'bell-code': lesson(
    'LAB 1 · Tinkercad (LCD 1602 I2C)',
    '10.34–10.36',
    'กดค้างแล้วทำไม\nถึงนับแค่ครั้งเดียว?',
    null,
    '',
    'ตัวอย่างย่อจาก loop ให้เด็กทำตามลำดับ HIGH LOW LOW HIGH LOW มีการกดใหม่สองครั้ง',
    {
      view: (
        <pre marks={['bell == LOW && lastBell == HIGH']}>
          {
            'bool bell = digitalRead(2);\nif (bell == LOW && lastBell == HIGH) {\n  // กดใหม่หนึ่งครั้ง\n}\nlastBell = bell;'
          }
        </pre>
      ),
      codeFile: 'SmartDisplay.ino',
      cues: [
        'lastBell จำค่ารอบก่อน เริ่มที่ HIGH',
        '&& ต้องจริงทั้งคู่ คือรอบก่อนปล่อยและรอบนี้กด',
        {
          node: (
            <SignalChips
              label="กดใหม่กี่ครั้ง?"
              values={['HIGH', 'LOW', 'LOW', 'HIGH', 'LOW']}
            />
          ),
        },
      ],
    },
  ),
  'bell-state': lesson(
    'LAB 1 · Tinkercad (LCD 1602 I2C)',
    '10.57–11.00',
    'จะให้กริ่งเงียบ\nแต่ยังนับคนกดได้ยังไง?',
    null,
    '',
    'ชี้ว่าบรรทัดแรกอยู่ในเหตุการณ์กด D3 และ if ถัดมาอยู่ในเหตุการณ์กด D2 อย่าวางทั้งบล็อกแทน loop',
    {
      view: (
        <pre marks={['missedCount++', 'RING_HZ', '150']}>
          {'const int RING_HZ = 880;\n\n// กด D3\ndndMode = !dndMode;\n\n// กด D2\nif (dndMode) {\n  missedCount++;\n} else {\n  chirp(RING_HZ, 150);\n}'}
        </pre>
      ),
      codeFile: 'SmartDisplay.ino',
      cues: [
        '! พลิกค่าจริงกับเท็จ ส่วน ++ เพิ่มยอดทีละ 1',
        'ตรวจยอด Missed แล้วหยุดจำลองและบันทึกวงจร',
      ],
    },
  ),
  'bell-test': lesson(
    bell,
    '10.38–10.50',
    'สลับบท ใครทำให้กริ่งนับผิดได้บ้าง?',
    [
      ['ทุกคู่ · กดจริง', 'เปิด QUIET กดค้างหนึ่งครั้ง ปล่อยแล้วกดสั้นอีกสองครั้ง กลับ READY ก่อนดูตัวเลขให้ทายพร้อมกัน'],
      ['ถ้าติด · ตรวจทีละจุด', 'ถ้าไม่เห็น QUIET ให้ย้อนดู D3 และ j22 ถ้านับไม่ได้ให้ดู D2 กับ j14 ตรวจว่าปุ่มคร่อมร่อง'],
      ['ถ้าเสร็จเร็ว', 'ปรับช่วงกันเสียงซ้ำจาก 1000 เป็น 2000 แล้วให้เพื่อนหาว่าต่างจากเดิมตรงไหน'],
    ],
    'ถ้ากลับโหมดแล้วเห็น 3 ลองกดเข้าและออก QUIET โดยไม่เรียกอีกครั้ง ควรเหลือเท่าไร?',
    'เฉลย 3 แล้ว 0 เรานับครั้ง ไม่รู้ว่ามีกี่คน ถามว่าถ้าต้องการเลือกความดังหรือมุมม่านหลายระดับ ปุ่มสองสถานะพอไหม พัก 10.50–11.00',
    { codeFile: 'Doorbell.ino' },
  ),
  controller: lesson(
    knob,
    '11.00–11.04',
    'โคมไฟโต๊ะ: หมุนหรี่เอง หรือให้แสงสั่งแทน?',
    [
      ['โหมด MANUAL', 'หมุนตัวหมุน A1 เพื่อหรี่ความสว่างโคมไฟ RGB (D9–11)'],
      ['โหมด AUTO', 'กดปุ่ม D3 สลับโหมด พอมืดกว่าเกณฑ์ ไฟส้มติดอัตโนมัติ'],
      ['ต่อสะสมบนแผงเดิม', 'คงปุ่ม D2, D3 และ Piezo ไว้ ไม่ต้องรื้อ!'],
    ],
    'ถอดสาย USB ทุกครั้งก่อนเสียบอุปกรณ์เพิ่ม',
    '',
    { view: <DeskLampModesVisual /> },
  ),
  'rgb-pwm': {
    notes:
      '**11.04–11.08** กดเลือกตัวอย่างสีทีละแบบบนจอ ชี้ว่า PWM เปิด–ปิดไวมากจนตาเห็นเป็นความสว่าง 0–255 ใช้ขาที่มีเครื่องหมาย ~ (9, 10, 11) ตรวจตัวต้านทานแยกสีกับพี่ก่อนต่อ',
  },
  'dial-wiring': lesson(
    knob,
    '11.08–11.17',
    'ต่อตัวหมุน A1 และโมดูล RGB ลงบนแผงเดิม',
    null,
    'ถอด USB ก่อน! ตรวจรางไฟ 5V / GND, ขากลางตัวหมุนเข้า A1 และป้าย R/G/B บนโมดูล RGB ให้ตรง D9/D10/D11',
    'คลิกทีละขั้นบนผังเบรดบอร์ด ถ้าขาตัวหมุนกว้างให้พี่ช่วยต่อผ่านสายผู้–เมีย ตรวจว่าโมดูล RGB มีตัวต้านทานจำกัดกระแสครบสามสีก่อนเสียบ USB',
    { view: <LampBoard /> },
  ),
  'desk-check': lesson(
    knob,
    '11.17–11.24',
    'เช็กไว 3 จุด ก่อนเติมตัวรับแสง LDR',
    [
      ['1 · หมุน A1', 'โหลด DeskCheck.ino เปิด 9600 หมุนแล้วเลข knob กับไฟแดงต้องเปลี่ยนตาม'],
      ['2 · กด D3 ค้าง', 'เลข start ต้องสลับจาก 1 เป็น 0 ปล่อยแล้วกลับเป็น 1'],
      ['3 · กด D2 สั้น', 'ฟังเสียง Piezo (ถ้าไม่ได้ต่อเสียง ข้ามจุดนี้ได้)'],
    ],
    'ไฟแดงไม่ติด → ถอด USB เช็กขา D9 กับขาลบ (−) ของ RGB',
    '',
    { view: <DeskCheckVisual />, codeFile: 'DeskCheck.ino' },
  ),
  'analog-light': { notes: '**11.24–11.28** เลื่อนแถบแสงบนจอให้เห็นว่าตัวรับแสง LDR คู่ตัวต้านทาน 10 kΩ แปลงความสว่างเป็นตัวเลขดิบ 0–1023 ที่ขา A0' },
  'light-wire': lesson(
    knob,
    '11.28–11.35',
    'ต่อวงจรแบ่งแรงดัน LDR + R 10 kΩ เข้าขา A0',
    null,
    'ถอด USB ก่อน! จุดสำคัญที่สุดคือแถว 34 (ไฮไลต์สีเขียวฟ้า): ขา LDR, ขา R 10 kΩ และสายไป A0 ต้องอยู่แถวเดียวกัน',
    'คลิกไล่ทีละขั้น ตรวจให้ดีว่าใช้ตัวต้านทาน 10 kΩ (น้ำตาล–ดำ–ส้ม) ไม่ใช่ 220/330 Ω ถ้าแผงสั้นเลือก 3 แถวว่างฝั่งเดียวกันแล้วรักษาจุดร่วมตรงกลางไว้',
    { view: <LdrBoard /> },
  ),
  threshold: lesson(
    knob,
    '11.35–11.43',
    'ทดสอบโคมไฟ 2 โหมด · หมุนเอง vs ออโต้',
    [
      ['1 · MANUAL', 'โหลด DeskLamp.ino เปิด 9600 หมุน A1 หรี่ไฟจากดับจนสว่างสุด'],
      ['2 · กด D3 → AUTO', 'เอามือบัง LDR ให้ light ต่ำกว่า 450 ไฟส้มจะติดเอง'],
      ['3 · ปล่อยมือ / กลับโหมด', 'ปล่อยมือไฟดับ กด D3 อีกทีกลับมาหมุนหรี่เองได้'],
    ],
    'ห้องมืดกว่า 450 อยู่แล้ว? จดค่าตอนเปิดมือกับบังมือแล้วแก้ LIMIT หน้าถัดไป',
    '',
    { view: <DeskLampModesVisual />, codeFile: 'DeskLamp.ino' },
  ),
  'map-math': lesson(
    'LAB 5 · เตรียมต่อไฟ RGB',
    '09.00–09.04',
    'เซนเซอร์ให้เลขถึง 1023\nแต่ไฟ RGB รับได้แค่ 255',
    null,
    'ตัวอย่างนี้ย่อช่วงตรง ๆ ถ้าแสงอยู่กลางช่วงที่ 512 จะได้เท่าไร?',
    'เทียบสูตรตัวอย่างกับ SmartRoom ซึ่งกลับช่วงเป็น 255 ถึง 35',
    {
      view: (
        <>
          <pre className="lab-code" data-keep="light-code">
            <Syntax>{'int light = analogRead('}</Syntax>
            <span data-keep="pin-a0"><Syntax>A0</Syntax></span>
            <Syntax marks={['1023', '255']}>{');\nint level = map(light, 0, 1023, 0, 255);\n'}</Syntax>
            <span data-keep="red-write" data-lift="">
              <Syntax>analogWrite(</Syntax>
              <span data-keep="pin-d1"><Syntax>D1</Syntax></span>
              {', level);'}
            </span>
          </pre>
          <MapScaleVisual />
        </>
      ),
      codeFile: 'SmartRoom.ino',
      cues: ['map แปลงช่วงค่าแสง 0–1023 เป็นระดับสี 0–255'],
    },
  ),
  calibrate: lesson(
    knob,
    '11.49–11.53',
    'แสงพอดี 450 โคมไฟควรติดหรือดับ?',
    null,
    'หาคำตอบที่ 449 และ 451 ด้วย ถ้าอยากให้ 450 เปิดไฟด้วยต้องเปลี่ยน < เป็นอะไร?',
    'แยกคำว่าน้อยกว่า (<) ออกจากน้อยกว่าหรือเท่ากับ (<=) ชี้ตำแหน่งเงื่อนไขใน DeskLamp.ino',
    {
      view: (
        <Predict
          quizId="calibrate"
          solution={2}
          situation={'โค้ดกำหนดว่า ถ้า light < 450 ให้เปิดไฟส้มอุ่น กรณีอื่นให้ดับ ตอนนี้วัดแสงได้ 450 พอดี'}
          choices={[
            ['เปิดไฟส้มอุ่น', 'ลองอ่านเครื่องหมาย < อีกครั้ง 450 ยังไม่น้อยกว่า 450 ถ้าอยากให้ติดด้วยต้องใช้ <='],
            ['ดับไฟ', 'ถูกแล้ว 450 ไม่น้อยกว่า 450 พอแสงลดเหลือ 449 ไฟถึงจะเปิด'],
            ['เปิดครึ่งเดียว', 'กฎตอนนี้มีแค่สองทางเลือก ถ้าอยากมีไฟสลัวช่วงกลางต้องเพิ่ม else if'],
          ]}
        />
      ),
      codeFile: 'DeskLamp.ino',
    },
  ),
  'curtain-test': lesson(
    knob,
    '11.53–12.00',
    'ปรับโคมไฟให้พอดีกับแสงโต๊ะเรา',
    [
      ['1 · ตั้งเกณฑ์ LIMIT', 'ดูเลขตอนมือบังกับเปิดมือ แล้วตั้ง LIMIT ให้อยู่ตรงกลาง'],
      ['2 · ผสมสีที่ชอบ', 'ลองแก้ WARM_R, WARM_G, WARM_B (0–255) แล้วอัปโหลดดูสีจริง'],
      ['3 · พักเที่ยงห้ามรื้อสาย!', 'ถอดเฉพาะสาย USB คงแผงเดิมไว้ บ่ายเติมแค่ 3 เส้นก็จบ LAB 3'],
    ],
    'ทดสอบให้ผ่านทั้ง MANUAL และ AUTO ก่อนพักเที่ยง',
    '',
    { view: <CalibrateLimitVisual />, codeFile: 'DeskLamp.ino' },
  ),
  'kit-parts': lesson(
    desk,
    '13.15–13.22',
    'บ่ายนี้เติมแค่ 3 เส้น · รวมเป็น Smart Focus Station',
    [
      ['แผงเช้าอยู่ครบ (80%)', 'ปุ่ม D2/D3 · เสียง D8 · ตัวหมุน A1 · RGB · แสง A0 พร้อมแล้ว'],
      ['เติมเพิ่มแค่ DHT11', 'เสียบเพิ่ม 3 เส้น (5V, GND, DATA → D4) วัด °C และ %RH'],
      ['สิ่งที่จะทำได้', 'หมุนตั้งเวลา กดเริ่มอ่านหนังสือ กริ่งเงียบและไฟเตือนถ้ามืด/ร้อน'],
    ],
    'เช็กว่าสายเช้ายังแน่นทุกเส้น และถอด USB ก่อนต่อ DHT11',
    '',
    { view: <AfternoonAddVisual /> },
  ),
  'uno-map': lesson(
    desk,
    'ภาคอ้างอิง',
    'ผังรวมขาทุกชิ้นบน Uno (สำหรับตรวจสาย)',
    null,
    'ใช้เทียบสายทั้งแผงหากมีจุดไหนหลุดหลังพักเที่ยง',
    'หน้าอ้างอิงรวมขา Uno ทั้งหมด (อยู่ในชุดเสริมเมื่อกด G หรือ ?all=1)',
    { view: <LampBoard /> },
  ),
  'desk-input': lesson(
    desk,
    'ภาคอ้างอิง',
    'ทวนสายปุ่มและตัวหมุน (จากช่วงเช้า)',
    null,
    'ปุ่ม D2, D3 และตัวหมุน A1 ต่อไว้ครบตั้งแต่ LAB 1–2 แล้ว',
    'หน้าอ้างอิงในชุดเสริมสำหรับคู่ที่สายหลุด',
    { view: <DoorbellBoard /> },
  ),
  'desk-output': lesson(
    desk,
    'ภาคอ้างอิง',
    'ทวนสายเสียงและไฟ RGB (จากช่วงเช้า)',
    null,
    'Piezo D8 และ RGB D9/D10/D11 ต่อไว้ครบตั้งแต่ LAB 1–2 แล้ว',
    'หน้าอ้างอิงในชุดเสริมสำหรับคู่ที่สายหลุด',
    { view: <LampBoard /> },
  ),
  'dht-signal': { notes: '**13.22–13.26** เทียบ LDR ที่ส่งตัวเลขดิบ 0–1023 กับ DHT11 ที่ส่งอุณหภูมิ (°C) และความชื้น (%RH) พร้อมหน่วยผ่านขา D4 และย้ำว่าอ่านได้เร็วสุดทุก 2 วินาที' },
  'desk-air': lesson(
    desk,
    '13.26–13.36',
    'เติมโมดูล DHT11 เพียง 3 เส้นที่ขา D4',
    null,
    'ถอด USB ก่อน! อ่านป้ายขาจริง (+ / DATA / −) บนโมดูล DHT11 ห้ามเดาจากสีสาย แล้วให้พี่ตรวจก่อนเสียบ USB',
    'คลิกทีละขั้นตามผังเบรดบอร์ด ระวังอย่าให้แสงจาก RGB ส่องตรงเข้า LDR และตรวจว่าเสียบ DATA ตรงขา D4 ไม่ใช่ A4',
    { view: <DhtBoard /> },
  ),
  climate: lesson(
    desk,
    '14.15–14.25',
    'เปิด FocusHub แล้วอ่านข้อมูลโต๊ะของเรา',
    null,
    'อ่านจากชื่อหน้าตัวเลข เช่น light:620 หมายถึงค่าแสงที่บอร์ดอ่านได้ 620',
    'การอ่านแรกต้องรอ 2.5 วินาที ช่วงแรกอาจเห็น nan ถ้าไม่มี DHT ใช้ชุดสำรอง พัก 14.25–14.35',
    {
      view: (
        <Walk
          code={'light:620,temp:28.0,rh:65.0,\nset:15,left:0,missed:0'}
          rows={[
            [
              '1 · เปิดโปรแกรม',
              'กด C โหลด FocusHub ให้ USE_REMOTE เป็น 0 ส่งลง Uno เปิด Serial Monitor 9600 รออย่างน้อย 3 วินาที',
            ],
            ['2 · หาตัวที่ขยับ', 'บัง LDR แล้วปล่อย ดู light จากนั้นหมุนปุ่ม ดู set ตัวเลขไหนเปลี่ยนโดยที่เราไม่แตะอะไร?'],
            ['3 · ตรวจอากาศ', 'temp คือ °C และ rh คือ %RH ถ้า nan ค้าง ให้พี่ตรวจสาย D4 และชนิดเซนเซอร์'],
          ]}
        />
      ),
      codeFile: 'FocusHub.ino',
    },
  ),
  timer: lesson(
    desk,
    '14.35–14.42',
    'หมุนเลือกเวลาแล้วกดเริ่ม · อ่านสีไฟ 3 สถานะ',
    [
      ['ไฟเขียว · พร้อม', 'หมุน A1 ตั้งเวลา set เป็น 10 (1 หน่วย = 1 วินาทีตอนทดลอง)'],
      ['ไฟน้ำเงิน / แดง', 'กด D3 เริ่มนับ · น้ำเงิน = ปกติ · แดง = แสงน้อยหรือร้อนเกินเกณฑ์'],
      ['ครบเวลา → BREAK', 'เสียงเตือนสั้น ไฟกลับเขียว กด D3 กลางรอบเพื่อหยุดก่อนได้'],
    ],
    'ลองหมุน A1 ระหว่างนับเวลา — เวลาที่เหลือเปลี่ยนไหม? (ล็อกไว้ตอนเริ่ม!)',
    '',
    { view: <FocusColorsVisual />, codeFile: 'FocusHub.ino' },
  ),
  'timer-choice': lesson(
    desk,
    '14.42–14.44',
    'ถ้าแสงพอดีแต่อากาศร้อน ไฟควรเป็นสีอะไร?',
    null,
    'ลองเปลี่ยน HOT ให้ต่ำกว่าอุณหภูมิที่วัดได้ 1 องศา ส่งใหม่แล้วกดเริ่ม ไม่ต้องทำให้เซนเซอร์ร้อน',
    'ใช้เมื่ออ่านค่าอากาศได้แล้ว ให้เด็กสลับคนทายและชี้เงื่อนไข ย้ำว่าเกณฑ์นี้เลือกเพื่อทดลอง ถ้าเวลาไม่พอให้ใช้ตัวเลขบนจอและข้ามการอัปโหลด',
    {
      view: (
        <Walk
          code={
            'bool warn = (light < LIGHT_LIMIT || temp > HOT);\n\ndigitalWrite(9, focus && warn);\ndigitalWrite(10, !focus);\ndigitalWrite(11, focus && !warn);'
          }
          rows={[
            ['ข้อมูลตัวอย่าง', 'กำลังจับเวลา light เท่ากับ 620 เกณฑ์แสง 400 อุณหภูมิ 31°C และ HOT เท่ากับ 30'],
            ['อ่านเครื่องหมาย', '|| แปลว่าอย่างน้อยหนึ่งข้อจริง ส่วน && ต้องจริงทั้งคู่ และ ! กลับค่าจริงเป็นเท็จ'],
            ['ลองไล่สี', 'อากาศร้อนทำให้ warn จริง ขา 9 จึงเปิดสีแดง ถ้าจบรอบแล้วสีอะไรจะติดแทน?'],
          ]}
        />
      ),
      codeFile: 'FocusHub.ino',
    },
  ),
  'timer-code': lesson(
    'LAB 2 · แนวคิดสำคัญ (ไม่บล็อก loop)',
    '11.51–12.00',
    'ประตูนับเวลาล็อกอยู่\nทำไมยังอ่านบัตรได้?',
    null,
    '',
    'ย้ำว่า delay() ยาว ๆ ทำให้บอร์ดตาบอด กดปุ่มหรือเปิดเว็บไม่ตอบสนอง ต้องใช้ millis() เทียบเวลาแทน',
    {
      view: (
        <pre marks={['doorOpenedAt = millis()', 'now - doorOpenedAt >= AUTO_LOCK_MS']}>
          {
            '// ตอนปลดล็อก จดเวลาเริ่ม\ndoorOpenedAt = millis();\n\n// ใน loop() เช็กทุกรอบ\nunsigned long now = millis();\nif (doorOpen &&\n    now - doorOpenedAt >= AUTO_LOCK_MS)\n  lockDoor();'
          }
        </pre>
      ),
      codeFile: 'SmartDoorRFID.ino',
      cues: [
        'millis() นับมิลลิวินาทีตั้งแต่เปิดบอร์ด ลบเวลาเริ่มเพื่อหาเวลาที่ผ่านไป',
        'เริ่ม 2000 ตอนนี้ 5000 ครบ 3500 ms หรือยัง?',
        'ถ้าใช้ delay(10000) แทน\nจะพลาดอะไร?',
      ],
      numbered: true,
    },
  ),
  'silent-test': lesson(
    desk,
    '14.48–14.55',
    'ทดสอบภารกิจคืนก่อนสอบ!',
    [
      ['1 · เริ่มรอบ 20 วิ', 'หมุน set = 20 กด D3 เริ่มอ่านหนังสือ'],
      ['2 · กดกริ่ง 3 ครั้ง + บังแสง', 'กด D2 แยกกัน 3 ครั้ง (ต้องเงียบ!) และลองบัง LDR ดูไฟแดง'],
      ['3 · ตรวจตอนจบรอบ', 'ครบเวลาต้องขึ้น BREAK missed:3 แล้วกด D2 อีกรอบเสียงต้องดัง'],
    ],
    'ทำได้ครบ = แก้โจทย์หน้าแรกของค่ายได้ด้วยบอร์ดจริงแล้ว!',
    '',
    { view: <SilentTestVisual />, codeFile: 'FocusHub.ino' },
  ),
  'data-channel': lesson(
    desk,
    '14.55–15.02',
    'ถ้าบอร์ดส่งมาแค่ 523 เรารู้ไหมว่ามาจากอะไร?',
    null,
    'สลับคน แยกให้ได้ว่าอะไรเป็นค่าจากเซนเซอร์ อะไรเป็นค่าที่โปรแกรมคำนวณ เช่น left',
    'ใช้ Serial Monitor เป็นเครื่องมือของบทนี้ ข้อความสั้นในตัวอย่างแสดงการส่งหนึ่งช่อง ส่วนโปรแกรมรวมคั่นหลายช่องด้วยจุลภาค',
    {
      view: (
        <Walk
          code={
            'int light = analogRead(A0);\nSerial.print("light:");\nSerial.println(light);\n\n// ตัวอย่างที่จอรับ\n// light:523'
          }
          rows={[
            ['อ่าน', 'ทั้งตัวหมุนและตัวรับแสงให้ค่า 523 ได้ เรารู้ที่มาจากสายและโค้ดที่อ่านขา'],
            ['ตั้งชื่อ', 'print พิมพ์ชื่อไว้ก่อน println พิมพ์ค่าแล้วขึ้นบรรทัดใหม่ ลองหา light กับ set ในโค้ดเต็ม'],
            ['พิสูจน์', 'เพื่อนชี้หนึ่งชื่อ อีกคนต้องทำให้ค่าช่องนั้นเปลี่ยน โดยไม่บอกว่าต่อที่ขาไหน'],
          ]}
        />
      ),
      codeFile: 'FocusHub.ino',
    },
  ),
  'twin-lesson': lesson(
    desk,
    '15.02–15.10',
    'จะนำข้อมูลจากโต๊ะไปคุมห้องเสมือนได้อย่างไร?',
    null,
    'ลองเลือกช่องข้อมูลอีกหนึ่งชื่อ อธิบายว่าอยากให้วัตถุบนจอทำอะไรเมื่อค่าเปลี่ยน',
    'บทนี้เป็นการออกแบบ Digital Twin ด้วยคำพูด ยังไม่มีการรับ Web Serial ในสไลด์ ตรวจผลจริงที่ Serial Monitor ถามต่อว่าใครอยากเริ่มจับเวลาโดยไม่ลุกจากเก้าอี้',
    {
      view: (
        <Predict
          quizId="twin-lesson"
          solution={2}
          situation={
            'ออกแบบบนสไลด์ สมมติหน้าต่างเสมือนปิดเมื่อ light > 700 เราอ่าน light:820 จากบอร์ด อะไรเกิดขึ้นจริงบนโต๊ะ?'
          }
          choices={[
            ['มอเตอร์หมุนปิดหน้าต่าง', 'ลองชี้ที่แผงว่าเราต่อมอเตอร์ไว้ตรงไหน วันนี้เรามีเพียงข้อมูลสำหรับจำลอง'],
            ['บอร์ดวัดแสงและส่งเลข 820', 'ถูกต้อง เว็บในอนาคตจะอ่านช่อง light แล้วแสดงม่านที่ปิดตามกฎที่เราออกแบบ'],
            ['บอร์ดรู้ว่าตอนนี้เป็นเวลากลางวัน', 'ไฟฉายก็ทำให้ค่าสูงได้ ค่านี้ยังบอกช่วงเวลาของวันไม่ได้'],
          ]}
        />
      ),
    },
  ),
  'remote-hook': lesson(
    ir,
    '15.10–15.13',
    'ปุ่มไหนบนรีโมตควรเริ่มอ่านหนังสือ?',
    [
      ['คนออกแบบ', 'เลือกปุ่มที่เพื่อนน่าจะเดาออก อย่าเพิ่งบอกเขา เมื่อกดแล้วเราจะให้ผลเหมือนกด D3'],
      ['คนทดลอง', 'ลองเดาปุ่มก่อน แล้วถามว่าถ้ารีโมตส่งตัวเลขมา บอร์ดจะรู้ได้อย่างไรว่าหมายถึงเริ่ม?'],
      ['สิ่งที่ต้องค้นหา', 'เราต้องจับคู่รหัสของปุ่มจริงกับคำสั่งที่มีอยู่แล้วใน FocusHub'],
    ],
    'เตรียมรีโมต ตัวรับ IR และรูปขาของรุ่นจริงที่พี่ยืนยัน ห้ามเดาจากหน้าตา',
    'พี่สาธิตรีโมตที่ทดสอบแล้ว รีโมตต่างรุ่นอาจให้รหัสต่างกัน หากไม่มีรุ่นที่พร้อม ใช้สถานีกลางและให้น้องออกแบบการจับคู่จากข้อมูลตัวอย่าง',
  ),
  'ir-wire': lesson(
    ir,
    '14.55–15.05',
    'ต่อขารับสัญญาณรีโมต IR เข้ากับ D7 (เพิ่ม 3 เส้น)',
    null,
    'ใช้รีโมตสั่งงานแทนปุ่ม D3 · ขอผังขาตัวรับรุ่นจริงจากพี่ก่อนต่อ (ถ้าคู่ไหนยังไม่พร้อม ใช้ปุ่ม D3 ต่อได้เลย)',
    'คลิกทีละขั้นตามผังเบรดบอร์ด อย่าเดาขาจากรุ่นอื่น ถ้าหมายเลขชิ้นส่วนไม่ชัดให้น้องกด D3 แทนแล้วลองรีโมตที่ชุดสาธิต',
    { view: <IrBoard /> },
  ),
  'ir-scan': lesson(
    ir,
    '15.20–15.28',
    'กดปุ่มบนรีโมตแล้วหารหัสบนจอ',
    null,
    'ถ้าไม่ขึ้นรหัส ตรวจ USE_REMOTE ไลบรารี IRremote รุ่นที่พี่เตรียม แบตเตอรี่ และทิศที่เล็ง',
    'หากถอดรหัสไม่ได้ภายใน 3 นาทีให้ลองรีโมตสำรอง อย่าแทน -1 จนกว่าจะเห็นรหัสที่ใช้ซ้ำได้',
    {
      view: (
        <Walk
          code={
            '#define USE_REMOTE 1\nconst int REMOTE_KEY = -1;\n\n// ตัวอย่างบน Serial Monitor\n// remote:69'
          }
          rows={[
            ['เปิดการรับ', 'เปิดไฟล์ FocusHub เดิม เปลี่ยน USE_REMOTE จาก 0 เป็น 1 คง REMOTE_KEY ไว้ที่ -1 ก่อน Upload'],
            ['ค้นหารหัส', 'เปิด Serial Monitor 9600 เล็งไปที่ตัวรับ กดปุ่มที่เลือกสั้น ๆ มองหาคำว่า remote ตามด้วยเลขฐานสิบ'],
            ['ยืนยัน', 'ลองกดซ้ำแล้วกดปุ่มอื่น ค่าควรเหมือนเดิมเฉพาะปุ่มแรก เลข 69 บนจอเป็นตัวอย่าง'],
          ]}
        />
      ),
      codeFile: 'FocusHub.ino',
    },
  ),
  'ir-command': lesson(
    ir,
    '15.28–15.35',
    'เปลี่ยนปุ่มที่เลือกให้สั่งงานแทน D3',
    null,
    'สาธิตทั้งคำสั่งที่ต้องทำงานและปุ่มที่ต้องไม่มีผลกับเวลา',
    'ถ้าเปิดโค้ดต้นฉบับจาก C อีกรอบต้องแก้ทั้งสองค่า ใช้ปุ่มสั้น ๆ ทีละครั้ง โปรแกรมกรองเฟรมซ้ำและไม่รับ UNKNOWN',
    {
      view: (
        <Walk
          code={
            'const int REMOTE_KEY = 69;\n\n// แนวคิดภายใน loop\nif (command == REMOTE_KEY) {\n  toggle = true;\n}'
          }
          rows={[
            ['แก้เลขเดียว', 'ใช้ไฟล์ที่เปิด USE_REMOTE แล้ว แทน -1 ด้วยรหัสที่อ่านได้ อัปโหลดใหม่ ไม่ต้องคัดลอก if ซ้ำ'],
            ['คำสั่งเดียวกัน', 'โค้ดรับรหัสที่ตรงแล้วตั้ง toggle ให้เป็นจริง ทั้งปุ่มบนแผงและรีโมตจึงเริ่มหรือจบรอบได้'],
            ['พิสูจน์', 'เริ่มจากรีโมต จบด้วย D3 แล้วลองกลับกัน กดปุ่มอื่นบนรีโมตด้วย'],
          ]}
        />
      ),
      codeFile: 'FocusHub.ino',
    },
  ),
  'remote-test': lesson(
    ir,
    '15.35–15.40',
    'ส่งรีโมตให้เพื่อน ใครใช้ครั้งแรกแล้วทำได้เลย?',
    [
      ['ลองใช้', 'บอกเพียงว่า “เริ่มจับเวลาให้หน่อย” แล้วดูว่าปุ่มแรกที่เพื่อนเลือกตรงกับที่เราตั้งหรือเปล่า'],
      ['ถ้ายังเดาไม่ถูก', 'ถามว่าคาดหวังปุ่มไหน ปรับ REMOTE_KEY ตามเหตุผลแล้วลองกับอีกคน'],
      ['ถ้าทำได้แล้ว', 'เลือกว่าจะให้ปุ่มเดิมจบรอบได้หรือเริ่มได้อย่างเดียว ลองเพิ่มเงื่อนไขในส่วน IR'],
    ],
    'อธิบายเส้นทางจากปุ่มรีโมต → รหัส → toggle → เริ่มนับเวลา ให้เพื่อนฟังในหนึ่งประโยค',
    'คนที่เลือกเริ่มอย่างเดียวให้เพิ่มการตรวจ !focus ที่เงื่อนไขรีโมต D3 ยังคงจบรอบได้',
  ),
  'day-one': lesson(
    'เฉลยภาพใหญ่! · จบวันแรก',
    '16.30–16.50 · Big Reveal',
    'ลองถอยมามองโต๊ะตัวเอง...\nทั้งหมดนี้คือ Smart Home!',
    null,
    'เซฟไฟล์ทั้ง 4 แล็บเก็บไว้ใช้พรุ่งนี้',
    'จุดพีคทางเรื่องเล่า: ชวนน้องถอยออกมามองว่าสิ่งที่ทำมาทั้งวันประกอบเป็น Smart Home ครบชุดแล้ว!',
    {
      view: <DayOneWrapVisual />,
      cues: ['ปิด Serial Monitor เหลือแค่ไฟ USB\nแล็บล่าสุดยังทำงานเองไหม?'],
    },
  ),
  'uno-web': lesson(
    'ส่วนเสริม (ถ้าทัน) · Uno R3 + Web Serial',
    'เสริม · 10 นาที',
    'Uno R3 ไม่มี Wi-Fi แต่เล่นกับหน้าเว็บสดได้ผ่าน USB!',
    null,
    'ใช้โหมดจำลองก่อน · เชื่อม USB เฉพาะชุดที่เตรียม FocusHub.ino และปิด Serial Monitor แล้ว',
    'ส่วนเสริมสำหรับกลุ่มที่ทำ LAB 3–4 เสร็จไว หรือวิทยากรโชว์หน้าห้อง: ใช้ Web Serial API คุยกับ FocusHub.ino เดิมที่ 9600 แบบ 2 ทาง (รับค่าแสง/อากาศสด และกดปุ่มบนเว็บส่ง T/B สั่ง Uno จริงได้ทันที!) ถ้าเวลาไม่พอข้ามหน้านี้ได้เลย',
    { view: <UnoWebBonus />, codeFile: 'FocusHub.ino', tone: 'caution' },
  ),
  handover: lesson(
    wifiLab,
    '08.45–08.50',
    'เมื่อวานใช้รีโมต วันนี้อยากเห็นคำตอบบนมือถือ',
    [
      ['เก็บอะไรไว้', 'นำความรู้เรื่องการอ่านแสง อากาศ การกดครั้งเดียว และการจับเวลามาใช้อีกครั้ง บันทึกไฟล์ Uno ของตัวเองไว้'],
      ['เปลี่ยนอะไร', 'ใช้ NodeMCU ที่มี Wi-Fi เปิดเว็บจากมือถือ ตั้งเวลาและดูกราฟผ่านเว็บ ใช้ปุ่มจริงเปลี่ยนโหมด'],
      ['พักอะไรไว้', 'เก็บ Uno รีโมต ตัวหมุน และเสียงกริ่ง วันนี้ใช้ปุ่มเดียว RGB LDR และ DHT11 กับบอร์ดใหม่'],
    ],
    'ถอด USB เดิมและปลดสายบนแผงทั้งหมดก่อนจัดวงจรใหม่ ห้ามจ่ายไฟข้ามบอร์ด',
    'ย้ำว่าเป็นชิ้นงานเดียวที่เปลี่ยนวิธีควบคุม รุ่น ESP ไม่ได้รวมกริ่งและ IR โปรแกรมสองบอร์ดทำงานคนละช่วง',
  ),
  'meet-wifi': lesson(
    wifiLab,
    '08.50–08.55',
    'วันนี้ใช้ NodeMCU ให้มือถือคุยกับบอร์ดได้',
    null,
    '',
    'เปิดผังสาย NodeMCU เลือกตำแหน่งเซนเซอร์ก่อนต่อ ให้ TA ยืนยันรุ่นที่รองรับ A0 ช่วง 3.3V เท่านั้น ชิปเปล่ารับได้ถึง 1V ห้ามเดาจากรูปร่าง ห้ามนำแผงที่ยังต่อกับ Uno มาใช้',
    {
      view: <EspWifiFigure />,
      cues: [
        'ถอด Uno ออกทั้งชุด เริ่มจากแผงว่าง',
        'หา USB · D6 · D7 · A0 บน NodeMCU',
        { caution: 'ห้ามใช้ 5V, VIN หรือ VU เลี้ยงวงจรของวันนี้', keep: 'power-rule' },
      ],
    },
  ),
  'room-power': lesson(
    wifiLab,
    '08.55–09.00',
    'กฎเหล็ก 3 ข้อ ก่อนเสียบสาย NodeMCU',
    null,
    '',
    '',
    {
      view: <EspPowerFigure />,
      cues: [
        { caution: 'ใช้ไฟ 3V3 เท่านั้น ห้ามใช้ VIN, VU หรือ 5V', keep: 'power-rule' },
        'ใช้ DHT11 และ RGB ชุด 3.3V ที่พี่ตรวจแล้ว',
        'เก็บ Uno ออกหมด ใช้สาย USB ของ NodeMCU เส้นเดียว',
      ],
    },
  ),
  'room-wiring': lesson(
    wifiLab,
    '09.04–09.16',
    'ต่อแสง อากาศ และไฟ ตามชื่อขาบน NodeMCU (3V3 เท่านั้น)',
    null,
    'ถอด USB ก่อนต่อสายทุกครั้ง',
    'ผังเบรดบอร์ดแสดงทั้ง 4 ขั้น: รางไฟ 3V3/GND → LDR+10kΩ แถว 16 ไป A0 → DHT11 ไป D6 → RGB ไป D1/D2/D5 ส่วนปุ่ม D7 จะต่อในหน้าถัดไป',
    { view: <EspRoomBoard />, tone: 'caution' },
  ),
  'room-button': lesson(
    wifiLab,
    '09.16–09.20',
    'เพิ่มปุ่มเปลี่ยนโหมดที่ขา D7',
    null,
    'ห้ามเสียบซ้อนแถวกับ LDR · ให้ TA ตรวจก่อนเสียบ USB',
    'ใช้แถว 24 กับ 26 ที่ว่างหรือส่วนว่างอื่นบนแผง ปุ่มขาทแยงฝั่งหนึ่งไป D7 อีกฝั่งไปราง − โค้ดเปิด INPUT_PULLUP ให้แล้ว',
    { view: <Wiring room />, tone: 'caution' },
  ),
  'room-connect': lesson(
    wifiLab,
    '09.24–09.37',
    'มือถือจะหาบอร์ดเจอได้อย่างไร?',
    null,
    'STA คือเข้าวง Wi-Fi ห้องเรียน ถ้าเข้าไม่ได้ AP จะเปิดวงให้มือถือต่อเอง',
    '',
    {
      view: <EspConnectVisual />,
      codeFile: 'SmartHome_Starter.ino',
      cues: [
        'เปิด SmartHome_Starter.ino ตั้ง ROOM_NAME ตามเลขของตัวเอง',
        'เลือก NodeMCU 1.0\nตั้ง USE_LAB_WIFI=1 แล้วอัปโหลด',
        'เปิด Serial 115200 กด RST ต่อ Wi-Fi ตามจอ เปิด IP แล้วเติม /api/status',
      ],
      numbered: true,
    },
  ),
  network: lesson(
    wifiLab,
    '09.37–09.45',
    'จากข้อมูลดิบสู่เว็บควบคุม\nเปลี่ยนเป็น SmartRoom.ino',
    null,
    'เอามือบัง LDR แล้วดูกราฟบนมือถือ',
    '',
    {
      view: <LocalWifiVisual />,
      codeFile: wifi,
      cues: [
        'บนคอม: เปิด SmartRoom.ino ใช้ ROOM_NAME เดิม ตั้ง USE_LAB_WIFI 0 แล้วอัปโหลด',
        'เปิด Serial 115200 กด RST แล้วจดรหัสใหม่',
        'มือถือต่อ Wi-Fi ชื่อห้องเรา ถ้าเตือนว่าไม่มีเน็ต กด “เชื่อมต่อต่อไป”',
        'เปิดแท็บใหม่ พิมพ์ http://192.168.4.1',
      ],
      numbered: true,
    },
  ),
  'room-twin': lesson(
    phone,
    '09.45–09.51',
    'ไฟในห้องกับภาพบนมือถือ\nเปลี่ยนพร้อมกันไหม?',
    null,
    'สั่งจากมือถือหรือกดจากบอร์ดก็ได้',
    'ให้น้องลองจริงกับ NodeMCU และมือถือตัวเองแทนการดูเว็บจำลองบนสไลด์',
    {
      view: <SixModesVisual />,
      codeFile: wifi,
      cues: [
        'ต่อ Wi-Fi ห้องเรา แล้วเปิด http://192.168.4.1 บนมือถือ',
        'เลือก Custom → ใช้สีนี้',
        'กดปุ่ม D7 บนบอร์ด แล้วดูชื่อโหมดบนมือถือ',
      ],
      numbered: true,
    },
  ),
  'room-scenes': lesson(
    phone,
    '09.51–10.00',
    'ลอง 6 โหมดสีด้วยปุ่ม D7 บนบอร์ดจริง',
    null,
    '',
    '',
    {
      view: <SixModesVisual />,
      cues: [
        'กดปุ่ม D7 บนบอร์ดวนให้ครบ 6 โหมด',
        'ดูว่ามือถือเปลี่ยนตามทุกโหมดไหม',
        'ใน Auto กับ Focus ลองเอามือบัง LDR',
      ],
      numbered: true,
    },
  ),
  'room-api': lesson(
    phone,
    '09.20–09.24',
    'มือถือรู้ได้ยังไงว่าเรากด D7?',
    null,
    'ค่าไหนมาจากเซนเซอร์ ค่าไหนมาจากโปรแกรม?',
    'ตัวอย่างแสดงเนื้อหาย่อ ไม่ต้องพิมพ์ POST เข้าช่องที่อยู่ ruleOn บอกว่าเปิดกฎไว้หรือไม่',
    {
      view: (
        <pre marks={['GET /api/status', 'POST /api/control']}>
          {'GET /api/status\n\n{\n  "mode": 1,\n  "light": 625,\n  "temp": 28,\n  "ruleOn": true\n}\n\nPOST /api/control\nmode=0'}
        </pre>
      ),
      cues: [
        'API คือช่องทางคุยกับบอร์ด ใช้ GET ถามสถานะ และ POST ส่งคำสั่ง',
        'JSON จับคู่ชื่อกับค่า เช่น light คือค่าแสง',
        'ทายว่าถ้าเรากด D7 ค่าไหนจะเปลี่ยน',
      ],
      numbered: true,
    },
  ),
  'timer-offline': lesson(
    phone,
    '10.06–10.15',
    'ปิด Wi-Fi มือถือกลางรอบ\nบอร์ดยังนับต่อไหม?',
    null,
    'เสียบสาย USB ค้างไว้ตลอด',
    '',
    {
      view: <OfflineTimerVisual />,
      codeFile: 'SmartRoom.ino',
      cues: [
        'เหมือนกลอนที่ล็อกเอง บอร์ดจับเวลาได้ ลองกด “ลอง 20 วินาที”',
        'ปิด Wi-Fi มือถือ ดูไฟบนโต๊ะจนครบ 20 วินาที',
        'ต่อกลับ ดูบันทึกเหตุการณ์ แล้วเริ่มรอบใหม่ ลองกด D7 กลางรอบ',
      ],
      numbered: true,
      warn: true,
    },
  ),
  'rule-intro': lesson(
    rule,
    '10.25–10.32',
    'กฎอัตโนมัติข้อแรก ใครเป็นคนตัดสินใจ?',
    [
      ['เมื่อเกิดอะไร', 'ใน Auto ลองยกหนังสือบังแสง อ่านค่า A0 ก่อนและหลังบัง บอร์ดรู้เพียงค่าที่วัดได้'],
      ['ต้องจริงเมื่อไร', 'เลือกว่าควรมืดแค่ไหนถึงเปิดไฟ เลื่อนเกณฑ์ Auto ในเว็บจริงแล้วลองซ้ำ'],
      ['ให้ทำอะไร', 'ดูไฟจริงและประวัติ เช็กว่าเปลี่ยนตามที่ทายไหม เมื่อเปิดแสงกลับ ควรดับที่ค่าเดิมหรือไม่?'],
    ],
    'วันนี้หน้าเว็บจริงปรับเกณฑ์ Auto ได้ ส่วนกฎใหม่หลายเงื่อนไขเราจะออกแบบและเล่นบทบาทกัน',
    'ถามว่าเหตุใดแสงน้อยจึงไม่ได้แปลว่าต้องเปิดไฟเสมอ ให้ยกตัวอย่างคนนอน เลี่ยงการบอกว่ามีหน้าสร้างกฎหลายข้อแล้ว',
  ),
  hysteresis: {
    notes:
      '**10.32–10.37** ดูตัวอย่างเส้นแบ่งเดียวกับสองเส้นในกราฟจำลอง ตัวเลขหน้านี้เป็นตัวอย่าง กลับไปดูเว็บจริงซึ่งใช้เกณฑ์บวกลบ 30 ถ้าค่าอยู่ระหว่างสองเส้นให้จำว่าครั้งสุดท้ายไฟติดหรือดับ',
  },
  'rule-predict': lesson(
    rule,
    '10.37–10.42',
    'แสงเท่ากันที่ 400 ไฟต้องเหมือนกันไหม?',
    null,
    'เลือกคำตอบบนมือถือ',
    'เฉลยข้อ 2: ห้อง A ยังเปิดอยู่ ส่วนห้อง B ยังดับอยู่ เพราะค่า 400 อยู่กลางช่วงรักษาสถานะเดิม (370–430)',
    {
      quizVisual: <RulePredictData />,
      view: (
        <Predict
          quizId="rule-predict"
          solution={2}
          prompt={null}
          choices={[
            ['เปิดทั้งคู่', ''],
            ['ห้อง A เปิด ส่วนห้อง B ดับ', ''],
            ['ดับทั้งคู่', ''],
          ]}
        />
      ),
    },
  ),
  'room-rule': lesson(
    rule,
    '10.42–10.55',
    'ตั้งกฎ IF-THEN\nสดผ่านมือถือ',
    null,
    '',
    '',
    {
      view: <RuleDemo />,
      codeFile: wifi,
      cues: [
        openBoard('เปิด', ' บนมือถือ เลื่อนหา “กฎอัตโนมัติ IF-THEN”'),
        'IF คือเงื่อนไข เช่น แสงต่ำกว่าเกณฑ์ THEN คือผล เช่น เปิดไฟสีแดง',
        'ติ๊ก “เปิดใช้” และบันทึกกฎ ปิด Wi-Fi มือถือแล้วลองบัง LDR',
      ],
      numbered: true,
    },
  ),
  'rules-design': lesson(
    rule,
    '10.55–11.05',
    'ออกแบบกฎใหม่ ให้เพื่อนเล่นเป็นบอร์ด',
    [
      ['คนแรก · เจ้าของห้อง', 'เลือกปัญหา เช่น ม่านควรปิดตอนแดดแรง หรือกริ่งควรเงียบตอนอ่านหนังสือ บอกสิ่งที่จะให้เพื่อนสังเกต'],
      ['คนที่สอง · บอร์ด', 'ฟังค่าและโหมดทีละรอบ ตอบกลับด้วยคำสั่งเดียว เช่น ปิดม่าน นับครั้ง หรือคงเดิม'],
      ['สลับกัน · คนทดสอบ', 'เปลี่ยนเงื่อนไขเดียว เช่น มีเงาผ่านแวบเดียว หรืออยู่ใน Sleep ดูว่ากฎยังเหมาะไหม'],
    ],
    'บอกแหล่งข้อมูลทุกครั้ง ใช้ค่าแสงจริงได้ ส่วนคนอยู่ในห้อง ฝน และม่านเป็นสถานการณ์สมมติ',
    'กิจกรรมนี้ซ้อมคิดกฎแบบ Automation Builder โดยไม่ใช้หน้าเว็บใหม่ ยกตัวอย่าง ถ้าแดดแรงและไม่ได้เลือก Manual ให้ปิดม่าน มิฉะนั้นคนคุมเอง',
  ),
  'rules-conflict': lesson(
    rule,
    '11.05–11.12',
    'ถ้า Sleep อยากดับไฟ แต่ Auto อยากเปิดล่ะ?',
    null,
    'ลองเลือกโหมดอื่นก่อนกลับ Auto แล้วเล่าผลที่พบ',
    'โปรแกรมจริงประมวลผลตาม scene ครั้งละโหมด ให้ดู switch ใน updateRoom ไม่ต้องแก้โปรแกรมเครือข่าย',
    {
      view: (
        <Predict
          quizId="rules-conflict"
          solution={2}
          situation={'จำลองการออกแบบสองกฎ แสงเหลือ 200 แต่ผู้ใช้เพิ่งเลือก Sleep คำสั่งไหนควรมีสิทธิ์ก่อน?'}
          choices={[
            ['ให้ Auto ทำงานเสมอ', 'สว่างขึ้นทันทีทั้งที่ตั้งใจนอน ลองหาวิธีให้เจ้าของห้องเลือกได้'],
            ['ให้โหมดที่ผู้ใช้เลือกมาก่อน', 'ลอง Sleep จริง รอ 10 วินาทีแล้วบัง LDR ไฟต้องไม่เปิดเอง จนเลือก Auto อีกครั้ง'],
            ['ให้ทั้งสองกฎสั่งไฟพร้อมกัน', 'คำสั่งอาจทับกัน ถ้าให้เลือกเพียงหนึ่งโหมดต่อครั้ง ใครควรเป็นคนเลือก?'],
          ]}
        />
      ),
    },
  ),
  'room-fit': lesson(
    rule,
    '11.12–11.25',
    'สลับโต๊ะ ทำให้ระบบตัดสินใจผิดแล้วแก้ให้ได้',
    [
      ['เจ้าของโต๊ะ', 'บอกเป้าหมายหนึ่งข้อ เช่น ไฟควรติดเฉพาะตอนโต๊ะมืด ให้เพื่อนลองใช้จากหน้าเว็บ'],
      ['คนทดสอบ', 'เลือกท้าทายหนึ่งกรณี บัง LDR ด้วยหนังสือ เปลี่ยนเกณฑ์ไปสุดด้านหนึ่ง หรือเปลี่ยนโหมด ไม่ขยับสาย'],
      ['คนแก้', 'ดูชื่อโหมด กราฟ และเกณฑ์ ทายสาเหตุก่อนแก้เพียงจุดเดียว ให้เพื่อนลองซ้ำทั้งมืดและสว่าง'],
    ],
    'สาธิตกรณีที่ควรทำงานและกรณีที่ควรอยู่นิ่ง อธิบายว่าส่วนไหนเปลี่ยนจากก่อนแก้',
    'ถ้าแก้ด้วยการย้ายตำแหน่งเซนเซอร์ให้ถอด USB ก่อน ปิดกิจกรรมด้วยการให้ตัวแทนเสนอหนึ่งกฎที่อยากพัฒนาต่อ',
  ),
  'room-check': lesson(
    delivery,
    '11.25–12.00',
    'ส่ง Smart Room Hub ให้พี่ตรวจครบ 6 ข้อ',
    null,
    null,
    'ให้น้องตรวจตัวเองตั้งแต่ LAB 5.1 แล้วให้ TA ตรวจซ้ำที่โต๊ะ หากอุปกรณ์เสียให้ใช้สถานีสำรองและอธิบายสิ่งที่ทำจริง เก็บไฟล์ SmartRoom.ino ของตัวเอง ภาพวงจร และคลิปไว้ที่ 01-Room เลือกข้อที่ตรวจผ่านบนจอ ให้พี่ตรวจจากงานจริง พักเที่ยงหลังเก็บงาน',
    { view: <RoomCheck /> },
  ),
  'ota-bonus': lesson(
    'LAB 5.4 · อัปเดตไร้สาย OTA (ทำจริงทุกโต๊ะ!)',
    '11.00–11.25',
    'อัปเกรด SmartRoom v1 → v2\nส่งโค้ดผ่าน Wi-Fi!',
    null,
    '',
    '',
    {
      view: <OtaEditVisual />,
      codeFile: wifi,
      cues: [
        'แก้ FW_VER เป็น "v2" แล้วกด Sketch → Export Compiled Binary',
        openBoard('เครื่องที่มีไฟล์ .bin ต่อ Wi-Fi ห้องเรา แล้วเปิด', '/update'),
        'ล็อกอิน เลือกไฟล์ .bin\nช่อง Firmware แล้วกด Update',
        'รอรีบูต อ่านรหัสใหม่ใน Serial\nต่อ Wi-Fi อีกรอบ แล้วเช็กว่าขึ้น v2',
      ],
      numbered: true,
    },
  ),
  transfer: lesson(
    'Smart Home Hackathon · 44–50 คน (9–10 ทีม)',
    '13.15–13.30',
    'แบ่งทีมละ 4–5 คน\nแล้วจองไอเดีย',
    null,
    '',
    'ใช้หลัก First-Come First-Claim บนกระดาน Idea Wall เพื่อให้ทุกทีมมีไอเดียของตัวเอง 100% โดยไม่ซ้ำกัน',
    {
      view: <IdeaWallVisual />,
      cues: [
        'เลือกผู้ใช้หนึ่งกลุ่ม เขาทำอย่างไรอยู่ตอนนี้? ให้แต่ละบอร์ดช่วยลดคนละขั้นตอน',
        'เขียนลงกระดานให้ครบใน 10 นาที\nชื่อสินค้า · แก้ปัญหาใคร · ทำงานยังไง',
        'ทีมที่เขียนก่อนจองก่อน\nถ้าซ้ำทั้งปัญหาและวิธีแก้ ให้เปลี่ยนผู้ใช้หรือกลไก',
        'ให้พี่ TA เช็กใน 2 นาทีว่าของครบ ทำทันไหม',
      ],
      numbered: true,
    },
  ),
  'team-brief': lesson(
    project,
    '13.30–13.35',
    'เลือกสิ่งที่คนใช้ต้องทำได้ก่อนเลือกอุปกรณ์',
    [
      ['จับเวลา · Uno', 'ยืม FocusHub ทำตัวจับเวลาซ้อมพูด เปลี่ยนช่วงเวลาที่หมุนเลือกได้ ให้ปุ่มกริ่งเป็นปุ่มขอถามระหว่างนำเสนอ'],
      ['เสียง · Uno', 'ยืม DeskCheck ทำปุ่มเรียกผู้ช่วยที่ให้เสียงต่างกันตามปุ่ม ออกแบบจังหวะให้แยกออกแม้หันหลังอยู่'],
      ['ข้อมูล · ESP8266', 'ยืม SmartRoom ทำจอเฝ้าดูมุมอ่านหนังสือ แสดงสถานะจากค่าแสงแทนโหมดห้อง ลองบังแสงเพียงครู่เดียว'],
    ],
    'เลือกเพียงหนึ่งเส้นทาง ตั้งเกณฑ์ทดสอบด้วยคำพูด เช่น เพื่อนแยกเสียงสองปุ่มได้ 3 ครั้งติดกัน',
    'ถ้าเลือก Uno ให้ถอด ESP และปลดสายก่อนต่อใหม่ เปิด G ย้อนดู #uno-map หรือ #desk-output ใช้ปุ่มด้านบนรับไฟล์ต้นฉบับ ทีมที่เลือกเส้นทางนี้เริ่มได้เลย หน้าต่อไปเป็นทางเลือกงานเซนเซอร์',
    {
      view: (
        <div className="grid-2">
          {['FocusHub.ino', 'DeskCheck.ino'].map((f) => (
            <button key={f} className="code-trigger" data-open-code={f}>
              เปิด {f}
            </button>
          ))}
        </div>
      ),
    },
  ),
  'room-project': lesson(
    'Smart Home Hackathon · 1 บ้าน 2 สมอง',
    '13.35–13.45',
    'เลือกงานที่ทำทัน\nแล้วแบ่งหน้าที่ 4–5 คน',
    null,
    'ห้ามต่อสายไฟ Uno กับ ESP8266 เข้าด้วยกัน',
    'ให้ทีมมาเซ็นใบ TA Scope Check ในไฟล์ SharkTank_Kit.html ก่อนลงมือ เพื่อยืนยันของครบและเสร็จทัน 15:40',
    {
      view: <SmartHomeZonesVisual />,
      codeFile: 'SmartRoom.ino',
      cues: [
        '2 คน · เลือกไฟล์ Uno จาก LAB 2–4 ที่ทำงานได้แล้ว ปรับกลไกให้เข้ากับโจทย์',
        '2 คน · ปรับเว็บ SmartRoom.ino และกฎให้ช่วยผู้ใช้คนเดียวกัน',
        'คนที่ 5 หรือผลัดกัน · เทียบวิธีเดิมกับผลงานใหม่ วางแผนทดสอบและหาผู้ใช้กลุ่มแรก',
      ],
      warn: true,
    },
  ),
  'room-starter': lesson(
    project,
    '13.45–14.00',
    'ถ้าเลือกงานเซนเซอร์ เริ่มจากไฟล์ไหน?',
    [
      [
        'Uno · ไฟตอบสนอง',
        'เปิด RoomProject.ino ใช้ RGB ขา 9, 10, 11 แบบ LAB 3 แล้วเลือกเซนเซอร์ตัวเดียวตาม SOURCE ในหน้าถัดไป',
      ],
      [
        'ESP8266 · มีเว็บ',
        'ทำสำเนา SmartRoom.ino ในโฟลเดอร์ใหม่ คงวงจรเช้า แก้เงื่อนไข AUTO_ROOM ใน updateRoom() กับข้อความบนเว็บให้ตรงปัญหา',
      ],
    ],
    'ตั้งชื่อโฟลเดอร์ให้ตรงชื่อไฟล์ .ino ก่อนส่ง ตรวจบอร์ดและพอร์ตอีกครั้ง ห้ามต่อ Uno และ NodeMCU เข้าด้วยกัน',
    'ถ้าเลือก Uno ให้ถอด USB และแยกวงจร ESP ก่อน ใช้ภาพและโค้ดเช้าสำหรับนำเสนอ เปิด G ย้อนดูผังที่ตรงกับอุปกรณ์ได้ นักเรียนไม่ต้องแก้โค้ดเครือข่าย',
    {
      view: (
        <div className="grid-2">
          {[team, wifi].map((f) => (
            <button key={f} className="code-trigger" data-open-code={f}>
              เปิด {f}
            </button>
          ))}
        </div>
      ),
    },
  ),
  'team-rule': lesson(
    project,
    '14.00–14.35 · ทางเลือก Uno',
    'เตือนทันที หรือรอให้เกิดซ้ำก่อน?',
    [
      [
        'เลือกตัววัด',
        'SOURCE 1 คือไมค์ AO ที่ A1 แทนตัวหมุน · 2 คือ LDR A0 จาก LAB 2 · 3 คือ DHT11 D4 จาก LAB 3 เปิด Serial 9600',
      ],
      ['เลือกกฎ', 'วัดสองกรณีแล้วแก้ LIMIT ใช้ BELOW = true เมื่ออยากเตือนค่าต่ำ ลอง REQUIRED = 1 แล้วเปลี่ยนเป็น 3'],
      ['เทียบผล', 'เขียวคือปกติ แดงคือเตือน น้ำเงินคืออ่านอากาศไม่ได้ หนึ่งรอบไมค์หรือแสงราว 0.2 วินาที ส่วนอากาศราว 2.2 วินาที'],
    ],
    'เลือกจำนวนรอบจากระยะเวลาที่ผู้ใช้ยอมรอ อธิบายว่าการรอช่วยอะไรและทำให้พลาดอะไร',
    'ทดสอบอัปโหลดรอบแรกก่อนปรับ ห้ามใช้เลขเกณฑ์ไมค์กับอุณหภูมิโดยไม่วัดใหม่ ถ้าวัดแสงในตู้ ให้วางหลอดนอกตู้เพื่อไม่ให้แสงจากหลอดย้อนเข้า LDR',
    { codeFile: team },
  ),
  'team-web': lesson(
    project,
    '14.00–14.35 · ทางเลือก ESP8266',
    'เปลี่ยน Auto เป็นป้ายแจ้งสถานะของทีม',
    [
      ['เลือกเงื่อนไข', 'ตัวอย่างป้ายอุณหภูมิ แทนเฉพาะส่วน case AUTO_ROOM ถึง break ใน updateRoom() ใช้เลขจากการวัดจริง'],
      ['ตรวจเว็บ', 'ตั้งชื่อทีมต่างจากโต๊ะอื่น เปลี่ยนข้อความชื่อโหมด Auto ในหน้าเว็บให้ตรงกับงาน เลือกโหมดแรกแล้วเทียบสีจริงกับ °C'],
    ],
    'ตัวอย่างนี้ใช้ไฟแดงเมื่อสูงกว่า 30 และมีข้อมูล ถ้าอ่านไม่ได้แสดงสีฟ้า แถบเกณฑ์แสงจะไม่มีผลกับกฎใหม่นี้',
    'ให้แก้ข้อความหรือซ่อนแถบเกณฑ์แสงและเปลี่ยนบันทึกเหตุการณ์เดิมที่ผูกกับ dark ก่อนนำเสนอ ตัวอย่างแสดงเฉพาะการเปลี่ยนกฎไฟ ต้องตรวจว่าผู้ใช้เห็นข้อมูลตรงกับงานจริง เส้นทางนี้เป็นทางเลือกสำหรับทีมทำเว็บ',
    {
      view: (
        <pre className="snippet" style={{ padding: '.75em' }}>
          {
            'case AUTO_ROOM:\n  if (isnan(temp)) rgb(0, 80, 150);\n  else if (temp > 30) rgb(220, 0, 0);\n  else rgb(0, 120, 0);\n  break;'
          }
        </pre>
      ),
      codeFile: wifi,
    },
  ),
  'team-test': lesson(
    'Smart Home Hackathon · Feature Freeze',
    '15.40–16.15',
    '15:40 หยุดเพิ่มงาน\nตรวจคุณภาพ (QC) 3 ด่าน',
    null,
    'ห้ามรื้อสายหลัง 15:40 ถ้าของยังไม่นิ่ง ให้ย้อนกลับไปใช้เวอร์ชันล่าสุดที่รันได้จริง',
    'ใช้ใบตรวจ QC 3 ตราประทับใน SharkTank_Kit.html เพื่อรับรองสินค้าก่อนขึ้นเวที Project Demo วันที่ 3',
    { view: <QcBadgesVisual />, cues: [], warn: true },
  ),
  'room-pitch': lesson(
    'วันที่ 3',
    '',
    'เวลานำเสนอและตอบคำถาม',
    null,
    '',
    'แต่ละทีมจัดสรรเวลาเอง',
    { view: <PitchClock />, tone: 'cue' },
  ),
  'room-show': lesson(
    'วันที่ 3 · เกณฑ์การตัดสิน',
    'ทีมละ 5–10 นาที รวมถามตอบ',
    'Business 5 คะแนน + Computer Science 5 คะแนน',
    null,
    'ทำได้ข้อละ 1 คะแนน ผิดหรือไม่ได้แสดงให้ 0 · ใช้คะแนนเฉลี่ยจากกรรมการทุกคน',
    'พิมพ์ใบคะแนนจาก SharkTank_Kit.html ให้กรรมการคนละชุด',
    { view: <SharkRound />, tone: 'cue' },
  ),
  'room-help': lesson(
    'ภาคอ้างอิง · น้องและ TA',
    'เปิดผ่าน G',
    'ติดที่ไหน ย้อนตรวจทีละจุด',
    null,
    'ถ้าอุปกรณ์ร้อนผิดปกติ ให้หยุดและเรียกพี่ทันที · ถ้าติดเกิน 5 นาที ให้สลับชุดสำรอง',
    'จำแนกปัญหาจาก Serial ก่อน ถ้าค่าเปลี่ยนแต่เว็บค้างให้ดูเครือข่าย ถ้าแสงไม่เปลี่ยนให้ถอด USB และตรวจที่วงจร ห้ามทดลองเพิ่มแรงดัน',
    { view: <HelpTable />, tone: 'caution' },
  ),
  plan: lesson(
    'ภาคอ้างอิง · ตารางสอน',
    '2 วันครึ่ง · 5 LAB',
    'Smart Room Hub · จากวงจรแรกสู่ผลงานสองชิ้น',
    [
      [
        'วันแรก · Uno จริงสะสม',
        '09.00 คืนก่อนสอบ\n09.15 พื้นฐาน + ออกแบบบนจอ + FirstBoot\n10.00 LAB 1 กริ่งห้ามรบกวน (ButtonPeek → Doorbell)\n11.00 LAB 2 โคมไฟโต๊ะ (ตัวหมุน + RGB + LDR)\n13.15 LAB 3 เติม DHT11 จับเวลาบนโต๊ะ\n14.55 LAB 4 รีโมต IR และสาธิต',
      ],
      [
        'วันที่สอง · ESP8266',
        '08.45 เปลี่ยนบอร์ด\n09.45 เว็บมือถือ\n10.25 ออกแบบกฎ\n11.25 สาธิตและสำรอง\n13.15 เลือกปัญหาใหม่\n13.45 สร้างและทดสอบ\n15.30 ทำสไลด์และซ้อม',
      ],
      [
        'วันที่สาม · Demo Day',
        'ช่วงเช้า\nนำเสนอผลงานและถามตอบ\nเก็บไฟล์สำหรับพอร์ต\nสรุปและปิดค่าย\n\nสำรองเวลาสลับทีมและทดสอบเครื่องก่อนขึ้นเวที',
      ],
    ],
    'เตรียมเว็บควบคุม โค้ดออฟไลน์ และบอร์ดที่พี่ตรวจแล้วก่อนวันค่าย',
    'เปิดคู่มือ SMART_ROOM_GUIDE.md ในชุดแจกสำหรับรายการอุปกรณ์และเกณฑ์ตรวจ อัปเดตผ่าน Wi-Fi เป็นกิจกรรมเสริมแยกเท่านั้น เฟิร์มแวร์ SmartRoom ชุดนี้ส่งผ่าน USB',
  ),
  'board-photo-credits': {
    notes:
      'ภาพ Uno โดย oomlout https://creativecommons.org/licenses/by-sa/2.0/ ภาพ NodeMCU โดย Vowstar https://creativecommons.org/licenses/by-sa/4.0/ ภาพ Breadboard โดย Guhuru https://creativecommons.org/publicdomain/zero/1.0/ ภาพเครื่องมือ Tinkercad จากคู่มือ Autodesk',
  },
};
