import { thaiKeep } from './thaiWrap.js';

// Keep short measurements, logic levels and device names on one line.
const terms = /(LCD_ADDR = 0x[0-9A-F]+|Type(?: จอ)? = PCF8574|ButtonPeek → Doorbell|Smart Focus Station|Smart Room Hub|Wi-Fi|LAB \d+(?:\.\d+)?|\d+ (?:เส้น|โหมด|วินาที|นาที|ครั้ง|จุด|สถานะ|kΩ|Ω|หน้า|โอห์ม)|(?:ปล่อยปุ่ม|กดปุ่ม) → อ่าน [01] \((?:HIGH|LOW)\)|[01] \((?:HIGH|LOW)\)|(?:ขา|ปุ่ม|ตัวหมุน|แสง|กด) [AD]\d+|ราง [−+]|[RGB] → D\d+|ห้ามรบกวน|โคมไฟ|โต๊ะนี้|กดเริ่ม ·|กดเริ่ม|อ่านสีไฟ|ปิดหน้าจอคอมแล้ว|จากห้อง|ไปช่วยคนอื่น|ไม่ต้องกด|คนอื่น|ก่อนบอกวิธี|ให้เพื่อน|ของทีม|ให้ Uno|สู่ห้อง|ไฟต้อง|ขาลบร่วม|ต่อเนื่อง|ถึงเวลา|ไปวาง)/g;

export function KeepTerms({ children }) {
  if (typeof children !== 'string') return children;
  // Match terms on the plain text, then re-apply Thai word joining between them.
  return children.replace(/\u2060/g, '').replace(/\u00a0/g, ' ').split(terms).map((part, i) =>
    i % 2 ? <span key={i} className="keep-together">{part}</span> : thaiKeep(part),
  );
}

// Keep the time or lab number aligned when a description takes two lines.
export function AgendaLines({ children }) {
  return children.split(/(\n)/).map((line, i) => {
    const match = line.match(/^(\d{2}\.\d{2}|\d)( +)(.+)$/);
    if (!match) return line;
    const [, label, space, description] = match;
    return (
      <span className="agenda-line" key={i}>
        <b>{label}</b>
        <span>{space}<KeepTerms>{description}</KeepTerms></span>
      </span>
    );
  });
}

// Preserve the original code, including whitespace and comments.
const syntax = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b(?:const|char|void|int|bool|float|if|else|return|case|break|true|false)\b|\b[A-Za-z_]\w*(?=\()|\b(?:\d+(?:\.\d+)?|[A-Z][A-Z_0-9]+)\b)/g;

export function Syntax({ children }) {
  if (typeof children !== 'string') return children;
  return children.split(syntax).map((token, i) => {
    if (i % 2 === 0) return token;
    const type = token.startsWith('//') ? 'comment'
      : token.startsWith('"') ? 'string'
      : /^[A-Z0-9]/.test(token) ? 'value'
      : /^(const|char|void|int|bool|float|if|else|return|case|break|true|false)$/.test(token) ? 'keyword'
      : 'function';
    return <span key={i} className={'syntax-' + type}>{token}</span>;
  });
}

// Some lesson visuals are preformatted examples supplied by the course.
export function Visual({ element }) {
  if (element?.type !== 'pre') return element;
  const { children, ...attributes } = element.props;
  return <pre {...attributes}><Syntax>{children}</Syntax></pre>;
}
