import { FAQ } from '../../data/contacts.js';
import './Faq.css';

export default function Faq() {
  return (
    <section className="ct-sec" aria-labelledby="faq-title">
      <div className="ct-head">
        <span className="tag">{FAQ.tag}</span>
        <h2 id="faq-title">{FAQ.title}</h2>
      </div>

      <div className="ct-faq">
        {FAQ.items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
