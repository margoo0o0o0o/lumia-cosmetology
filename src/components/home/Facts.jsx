import { FACTS } from '../../data/home.js';
import './Facts.css';

export default function Facts() {
  return (
    <section aria-label="Коротко о враче">
      <ul className="facts">
        {FACTS.map((fact) => (
          <li key={fact.title} className="facts__item">
            <strong>{fact.title}</strong>
            <span>{fact.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}