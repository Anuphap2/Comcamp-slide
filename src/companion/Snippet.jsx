// Keep source text intact, including whitespace, when students copy a snippet.
const tokens = /(\/\/[^\n]*|"[^"\n]*"|\b(?:const|char|int|bool|void|if|else|true|false|HIGH|LOW)\b|\b\d+\b|\b\w+(?=\())/g;

const paint = (code, marks) => code.split(tokens).map((part, i) => {
  if (i % 2 === 0) return part;
  if (marks.includes(part)) return <mark key={i}>{part}</mark>;
  const tone = part.startsWith('//') ? 'comment' : /^["0-9]/.test(part) ? 'value' : 'keyword';
  return <span key={i} className={tone}>{part}</span>;
});

// For simulators. `live`: the lines (from 0) running right now. `notes`: { line: value } shown at the end
// of a line; it is drawn by CSS, so it is never copied along with the code.
export function Snippet({ code, marks = [], live, notes }) {
  return <pre className="lesson-code"><code>{live || notes
    ? code.split('\n').map((line, i) => <span key={i} className="code-line"
        data-live={live?.includes(i)} data-note={notes?.[i]}>{paint(line + '\n', marks)}</span>)
    : paint(code, marks)}</code></pre>;
}
