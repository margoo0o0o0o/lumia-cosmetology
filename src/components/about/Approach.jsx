import Reveal from './Reveal.jsx';
import { APPROACH } from '../../data/about.js';

export default function Approach() {
  return (
    <section className="ab-sec" aria-labelledby="approach-title">
      <Reveal className="ab-approach-head">
        <div>
          <span className="tag">{APPROACH.tag}</span>
          <h2 id="approach-title">{APPROACH.title}</h2>
        </div>
        <p>{APPROACH.text}</p>
      </Reveal>

      <Reveal as="ol" className="ab-approach-grid">
        {APPROACH.items.map((item, index) => (
          <li key={item.title} className="ab-approach-item">
            <div className="ab-approach-num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
