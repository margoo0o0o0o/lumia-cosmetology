import { useRef, useState } from 'react';

const SWIPE_MIN = 40; // минимальная длина свайпа, px

export default function Gallery({ images, label }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const count = images.length;

  const go = (step) => setIndex((i) => (i + step + count) % count);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > SWIPE_MIN) go(diff < 0 ? 1 : -1);
  };

  return (
    <div
      className="gallery"
      role="group"
      aria-roledescription="карусель"
      aria-label={label}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {images.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          loading="lazy"
          className={i === index ? 'is-active' : ''}
          aria-hidden={i !== index}
        />
      ))}

      {count > 1 && (
        <>
          <button
            type="button"
            className="gallery__arrow gallery__arrow--prev"
            aria-label="Предыдущее фото"
            onClick={() => go(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="gallery__arrow gallery__arrow--next"
            aria-label="Следующее фото"
            onClick={() => go(1)}
          >
            →
          </button>
          <span className="gallery__counter" aria-live="polite">
            {index + 1} / {count}
          </span>
        </>
      )}
    </div>
  );
}