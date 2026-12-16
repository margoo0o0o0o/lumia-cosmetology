import { useRef, useState } from 'react';
import './ServiceGallery.css';

const SWIPE_MIN = 40; // минимальная длина свайпа, px

// галерея фото услуги
export default function ServiceGallery({ photos, label }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const count = photos.length;
  const several = count > 1;

  const go = (step) => setIndex((current) => (current + step + count) % count);

  const handleKeyDown = (event) => {
    if (!several) return;
    if (event.key === 'ArrowLeft') go(-1);
    if (event.key === 'ArrowRight') go(1);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null || !several) return;
    const diff = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > SWIPE_MIN) go(diff < 0 ? 1 : -1);
  };

  return (
    <div
      className="card-gallery"
      role="group"
      aria-roledescription="карусель"
      aria-label={label}
      tabIndex={several ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {photos.map((photo, i) => (
        <img
          key={photo.src}
          className={i === index ? 'active' : undefined}
          src={photo.src}
          alt={photo.alt}
          aria-hidden={i === index ? undefined : true}
          loading="lazy"
          decoding="async"
        />
      ))}

      {several && (
        <div className="dots">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className={i === index ? 'on' : undefined}
              aria-label={`Фото ${i + 1} из ${count}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
