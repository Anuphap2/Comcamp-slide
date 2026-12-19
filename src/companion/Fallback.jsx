export function Fallback({ title, kicker, index, total }) {
  const hasPage = typeof index === 'number' && Number.isFinite(index) && typeof total === 'number' && total > 0;

  return (
    <article className="cmp-fallback">
      {kicker ? <p className="cmp-kicker">{kicker}</p> : null}
      <h2 className="cmp-fallback-title">{title || 'สไลด์นี้'}</h2>
      {hasPage ? (
        <p className="cmp-fallback-page">
          หน้า {index + 1} / {total}
        </p>
      ) : null}
      <div className="cmp-fallback-note">
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </svg>
        <p>ดูบนจอใหญ่ได้เลย หน้านี้ยังไม่มีคำอธิบายเพิ่มบนมือถือ</p>
      </div>
    </article>
  );
}
