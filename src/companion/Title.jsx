import { Fragment } from 'react';
import { KeepTerms } from '../SlideText.jsx';

// Thai leaves a space only where a clause ends, so that is where a title may turn the line.
const clauseEnd = /([\u0e00-\u0e7f"?!.)·]) (?=[\u0e00-\u0e7f"])/g;
// Beside Latin or a number a space says nothing. There a clause starts with a joining word or the closing note.
const clauseStart = / (?=(?:ถ้า|แล้ว|และ|แต่|ให้|ด้วย|บน)|\([^)]*\)$)/g;

export function Title({ children }) {
  const clauses = children.replace(clauseEnd, '$1\n').replace(clauseStart, '\n').split('\n');
  return clauses.map((clause, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="cmp-clause"><KeepTerms>{clause}</KeepTerms></span>
    </Fragment>
  ));
}
