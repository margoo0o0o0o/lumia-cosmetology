import { MAP } from '../../data/contacts.js';
import './MapBlock.css';

export default function MapBlock() {
  return (
    <section className="ct-sec" aria-labelledby="map-title">
      <div className="ct-head">
        <span className="tag">{MAP.tag}</span>
        <h2 id="map-title">{MAP.title}</h2>
        <p>{MAP.text}</p>
      </div>

      <div className="ct-map">
        <iframe
          title={MAP.frameTitle}
          src={MAP.frameSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="ct-pin">
          <h3>{MAP.pin.title}</h3>
          <p>
            {MAP.pin.lines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
          <ul className="ct-routes" aria-label="Построить маршрут">
            {MAP.routes.map((route) => (
              <li key={route.label}>
                <a href={route.href} target="_blank" rel="noopener noreferrer">
                  {route.label}
                  <span className="visually-hidden"> (откроется в новой вкладке)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="ct-find">
        {MAP.steps.map((step) => (
          <li key={step.title}>
            <b aria-hidden="true">{step.mark}</b>
            <span>
              <strong>{step.title}</strong>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
