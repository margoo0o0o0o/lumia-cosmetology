import Reveal from './Reveal.jsx';
import { PERSONAL_NOTE } from '../../data/about.js';

export default function PersonalNote() {
  const [quoteStart, quoteAccent] = PERSONAL_NOTE.quote;

  return (
    <section className="ab-sec" aria-labelledby="personal-title">
      <Reveal className="ab-me">
        <blockquote>
          {quoteStart}
          <em>{quoteAccent}</em>
        </blockquote>
        <div>
          <span className="tag">{PERSONAL_NOTE.tag}</span>
          <h2 id="personal-title" className="ab-me__title">
            {PERSONAL_NOTE.title}
          </h2>
          {PERSONAL_NOTE.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
