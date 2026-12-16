import { useId } from 'react';
import SiteLink from '../SiteLink/SiteLink.jsx';
import ServiceGallery from './ServiceGallery.jsx';
import { CONTACTS } from '../../data/home.js';
import { SERVICES_TEXT } from '../../data/services.js';
import { splitLines } from '../../utils/catalog.js';
import './ServiceItem.css';

export default function ServiceItem({ service, tone }) {
  const titleId = useId();

  const photos = (service.photos ?? []).map((src, index) => ({
    src,
    alt: `${service.title}: фото ${index + 1}`,
  }));
  const hasPhotos = photos.length > 0;
  const descriptions = splitLines(service.description);

  return (
    <article className={`srv-item srv-item--${tone}`} aria-labelledby={titleId}>
      <div className={`srv-main${hasPhotos ? '' : ' srv-main--text'}`}>
        {hasPhotos && (
          <div className="srv-media">
            <ServiceGallery photos={photos} label={`Фото услуги: ${service.title}`} />
          </div>
        )}

        <div className="srv-body">
          {service.label && <span className="tag">{service.label}</span>}
          <div className="srv-top">
            <h2 id={titleId}>{service.title}</h2>
            {service.price && <span className="srv-price">{service.price}</span>}
          </div>
          {descriptions.map((text) => (
            <p key={text} className="srv-desc">
              {text}
            </p>
          ))}
        </div>
      </div>

      {(service.forWhom || service.includes) && (
        <div className="srv-info">
          {service.forWhom && (
            <p>
              <strong>Кому подходит</strong>
              {service.forWhom}
            </p>
          )}
          {service.includes && (
            <p>
              <strong>Что входит</strong>
              {service.includes}
            </p>
          )}
        </div>
      )}

      <div className="srv-book">
        <div className="srv-book-text">
          <strong>Как записаться</strong>
          {service.howToBook || SERVICES_TEXT.defaultBook}
        </div>
        <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
          {service.buttonText || SERVICES_TEXT.defaultButton}
        </SiteLink>
      </div>

      {service.hashtags && <span className="srv-tags">{service.hashtags}</span>}
    </article>
  );
}
