import { SYMPTOMS_QUIZ } from '../../data/guide.js';
// Этап 2: только разметка и стили. Подсчёт признаков и результат — этап 3.
export default function SymptomsQuiz() {
  return (
    <fieldset className="quiz">
      <legend className="quiz__title">{SYMPTOMS_QUIZ.title}</legend>
      <div className="quiz__grid">
        {SYMPTOMS_QUIZ.symptoms.map((symptom) => (
          <label key={symptom} className="quiz__option">
            <input type="checkbox" />
            <span>{symptom}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
