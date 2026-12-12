import { LightStudio } from '../LightStudio.jsx';
export const meta = { act: 'LAB 2B · เครื่องดนตรีแสง' };
export default function LightStudioSlide() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">ท้าย LAB 2B · ผลัดกันเล่น</span>
        <span className="time-tag">14.12–14.15</span>
      </div>
      <h1 id="heading-light-studio">ถ้าเปลี่ยนค่าแสงเป็นเสียง เราจะเล่นเพลงได้ไหม?</h1>
      <div className="body" id="studio">
        <LightStudio />
      </div>
    </>
  );
}

