import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { STORY_INTRO } from '../../data/about.js';
import './StoryPlayer.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function StoryPlayer({ slides }) {
  const [current, setCurrent] = useState(0);
  // Меняется при каждом переключении, чтобы полоска прогресса стартовала заново
  const [run, setRun] = useState(0);
  // Если человек просил убрать анимации, автопереключения нет
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  // Автопереключение стоит, пока на кадр наведена мышь, он зажат пальцем или на нём клавиатурный фокус
  const [holds, setHolds] = useState({ hover: false, press: false, focus: false });

  const paused = !playing || holds.hover || holds.press || holds.focus;
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const total = slides.length;

  const show = (index) => {
    setCurrent((index + total) % total);
    setRun((value) => value + 1);
  };

  const hold = (key, value) => setHolds((prev) => ({ ...prev, [key]: value }));

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current - 1);
    }
  };

  // Клик мышью не должен «залипать» в паузе: учитываем только фокус с клавиатуры
  const handleFocus = (event) => {
    if (event.target.matches(':focus-visible')) hold('focus', true);
  };

  return (
    <Reveal className="ab-story">
      <div className="ab-left">
        <section
          className={`ab-phone${paused ? ' is-paused' : ''}`}
          tabIndex={0}
          aria-roledescription="карусель"
          aria-label="История Дарьи в формате сторис. Стрелки влево и вправо переключают кадры."
          onKeyDown={handleKeyDown}
          onPointerEnter={(event) => event.pointerType === 'mouse' && hold('hover', true)}
          onPointerLeave={(event) => event.pointerType === 'mouse' && hold('hover', false)}
          onPointerDown={() => hold('press', true)}
          onPointerUp={() => hold('press', false)}
          onPointerCancel={() => hold('press', false)}
          onFocus={handleFocus}
          onBlur={() => hold('focus', false)}
        >
          <div className="ab-bars" aria-hidden="true">
            {slides.map((slide, index) => (
              <i
                key={index === current ? `${slide.id}-${run}` : slide.id}
                className={index === current ? 'is-cur' : index < current ? 'is-done' : ''}
                onAnimationEnd={() => {
                  if (index === current && !pausedRef.current) show(current + 1);
                }}
              />
            ))}
          </div>

          <div className="ab-who">
            {/* Рядом написано имя, поэтому у аватара пустой alt */}
            <img src={STORY_INTRO.avatar.src} alt="" width="32" height="32" />
            <div>
              {STORY_INTRO.who} <span>· {STORY_INTRO.whoNote}</span>
            </div>
          </div>

          {/* Во время автопереключения кадры не озвучиваются, при ручном листании — озвучиваются */}
          <div className="ab-slides" aria-live={playing && !paused ? 'off' : 'polite'}>
            {slides.map((slide, index) => (
              <article
                key={slide.id}
                className={`ab-slide ab-slide--${slide.tone}${index === current ? ' is-on' : ''}`}
                style={slide.image ? { '--ab-img': `url(${slide.image})` } : undefined}
                role="group"
                aria-roledescription="кадр"
                aria-label={`${index + 1} из ${total}`}
                aria-hidden={index === current ? undefined : true}
              >
                <div className="ab-year">{slide.year}</div>
                <p>{slide.text}</p>
              </article>
            ))}
          </div>

          {/* Зоны нажатия для мыши и пальца. Клавиатуре и скринридеру хватает кнопок ниже */}
          <button
            type="button"
            className="ab-tap ab-tap--l"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => show(current - 1)}
          />
          <button
            type="button"
            className="ab-tap ab-tap--r"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => show(current + 1)}
          />
        </section>

        <div className="ab-ctrl">
          <button type="button" aria-label="Предыдущая глава" onClick={() => show(current - 1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label={playing ? 'Пауза' : 'Продолжить'}
            onClick={() => setPlaying((value) => !value)}
          >
            <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
          </button>
          <button type="button" aria-label="Следующая глава" onClick={() => show(current + 1)}>
            <span aria-hidden="true">→</span>
          </button>
          <span className="hint">
            {current + 1} / {total}
          </span>
        </div>
      </div>

      <div>
        <ol className="ab-chapters">
          {slides.map((slide, index) => (
            <li key={slide.id}>
              <button
                type="button"
                className={`ab-ch${index === current ? ' is-on' : ''}`}
                aria-current={index === current ? 'true' : undefined}
                onClick={() => show(index)}
              >
                <span className="y">{slide.chapter.year}</span>
                <span>
                  <b>{slide.chapter.title}</b>
                  <small>{slide.chapter.note}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <a className="ab-ig" href={STORY_INTRO.instagramHref} target="_blank" rel="noopener noreferrer">
          {STORY_INTRO.instagramLink}
          <span className="visually-hidden"> (откроется в новой вкладке)</span>
        </a>
      </div>
    </Reveal>
  );
}
