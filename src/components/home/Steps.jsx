import { STEPS } from '../../data/home.js';
import './Steps.css';

export default function Steps() {
  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="section__head">
        <div>
          <span className="tag">Этапы работы</span>
          <h2 id="steps-title">Как проходит приём</h2>
        </div>
        <p>Последовательный медицинский подход без спешки и навязанных лишних процедур.</p>
      </div>

      <ol className="steps" role="list">
        {STEPS.map((step) => (
          <li key={step.num} className="step">
            <span className="step__num" aria-hidden="true">
              {step.num}
            </span>
            <h3 className="step__title">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}