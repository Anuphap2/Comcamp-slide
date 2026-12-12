import { useState, useEffect, useRef } from 'react';

const levels = ['ลงมือทดลอง', 'เก็บหลักฐาน', 'ชวนเพื่อนคิดต่อ'];

export function Mission({ mission, slideId }) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [done, setDone] = useState([false, false, false]);
  const button = useRef();
  const id = slideId + '-tasks';

  useEffect(() => {
    const slide = button.current.closest('section');
    function close() {
      setOpen(false);
    }
    function escape(event) {
      if (
        event.key === 'Escape' &&
        open &&
        !slide.hidden &&
        !document.querySelector('.modal-backdrop:not([hidden]), .script-drawer:not([hidden])')
      ) {
        close();
        button.current.focus();
      }
    }
    slide.addEventListener('slideleave', close);
    document.addEventListener('keydown', escape);
    return () => {
      slide.removeEventListener('slideleave', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <>
      <button
        className="mission-toggle"
        aria-expanded={open}
        aria-controls={id}
        ref={button}
        onClick={() => setOpen(!open)}
      >
        {open ? 'กลับไปดูวิธีทำ' : 'ภารกิจทีม · ' + done.filter(Boolean).length + '/3'}
      </button>
      <div id={id} className="mission-panel" hidden={!open}>
        <div className="prediction">
          <h2>{mission.question}</h2>
          <div className="answers">
            {mission.options.map((option, i) => (
              <button
                key={option}
                className={answer === i && i === mission.correct ? 'solved' : ''}
                aria-pressed={answer === i}
                onClick={() => setAnswer(i)}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="feedback" aria-live="polite">
            {answer === null
              ? 'โหวตพร้อมกันทั้งโต๊ะ แล้วเลือกคำตอบ'
              : answer === mission.correct
                ? mission.why
                : 'ลองอีกครั้ง · ' + mission.hint}
          </div>
          <button
            className="retry"
            onClick={() => {
              setAnswer(null);
              setDone([false, false, false]);
            }}
          >
            เริ่มใหม่สำหรับทีมถัดไป
          </button>
        </div>
        <div className="task-list">
          <h2>สลับคนทดลองกับคนจดผล</h2>
          {mission.tasks.map((task, i) => (
            <button
              key={task}
              aria-pressed={done[i]}
              onClick={() => setDone(done.map((value, j) => (j === i ? !value : value)))}
            >
              <span className="task-check">{done[i] ? '✓' : i + 1}</span>
              <span>
                <strong>{levels[i]}</strong>
                {task}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
