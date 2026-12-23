import { Glass } from './Glass.jsx';
import './board-stepper.css';

export function BoardStepper({ children, onBack, onNext, final = false, finished = false }) {
  return (
    <div className="b3d-stepper" role="group" aria-label="เลือกจุดต่อสาย">
      <Glass aria-label="ขั้นก่อนหน้า" onClick={onBack} disabled={!onBack} />
      <Glass as="span" role="status" aria-atomic="true">
        {children}
      </Glass>
      <Glass
        className={final ? 'is-final' : undefined}
        aria-label={finished ? 'ครบทุกขั้นแล้ว' : final ? 'เช็กขั้นสุดท้าย' : 'ขั้นถัดไป'}
        onClick={onNext}
        disabled={finished}
      />
    </div>
  );
}
