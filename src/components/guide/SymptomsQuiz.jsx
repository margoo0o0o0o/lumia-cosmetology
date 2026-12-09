import { useState } from 'react';
import { SYMPTOMS_QUIZ } from '../../data/guide.js';

export default function SymptomsQuiz() {
  const [checked, setChecked] = useState(() => SYMPTOMS_QUIZ.symptoms.map(() => false));

  const count = checked.filter(Boolean).length;
  const result = count > 0 ? SYMPTOMS_QUIZ.results[count - 1] : '';

  const toggle = (index) => {
    setChecked((prev) => prev.map((value, i) => (i === index ? !value : value)));
  };

  return (
    <fieldset className="quiz">
      <legend className="quiz__title">{SYMPTOMS_QUIZ.title}</legend>

      <div className="quiz__grid">
        {SYMPTOMS_QUIZ.symptoms.map((symptom, index) => (
          <label key={symptom} className={`quiz__option${checked[index] ? ' is-checked' : ''}`}>
            <input type="checkbox" checked={checked[index]} onChange={() => toggle(index)} />
            <span>{symptom}</span>
          </label>
        ))}
      </div>

      <p className={`quiz__result${result ? ' is-visible' : ''}`} aria-live="polite">
        {result}
      </p>
    </fieldset>
  );
}
