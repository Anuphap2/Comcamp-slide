import { Icon } from './icons.jsx';

// The slide title already sits in the app bar; this card only says where to look.
export function Fallback() {
  return (
    <article className="cmp-fallback">
      <span className="cmp-fallback-icon">
        <Icon name="desktop" />
      </span>
      <h2 className="cmp-fallback-title">ดูหน้านี้บนจอใหญ่ได้เลย</h2>
      <p className="cmp-fallback-note">สไลด์นี้ยังไม่มีคำอธิบายเพิ่มบนมือถือ พอวิทยากรเปลี่ยนหน้า มือถือจะเปลี่ยนตามเอง</p>
    </article>
  );
}
