import './board-stepper.css';

export function BoardStepper({ children, onBack, onNext, final = false, finished = false }) {
  return (
    <div className="b3d-stepper" role="group" aria-label="เลือกจุดต่อสาย">
      <button type="button" aria-label="ขั้นก่อนหน้า" onClick={onBack} disabled={!onBack} />
      <span role="status" aria-atomic="true">{children}</span>
      <button
        type="button"
        className={final ? 'is-final' : undefined}
        aria-label={finished ? 'ครบทุกขั้นแล้ว' : final ? 'เช็กขั้นสุดท้าย' : 'ขั้นถัดไป'}
        onClick={onNext}
        disabled={finished}
      />
    </div>
  );
}
