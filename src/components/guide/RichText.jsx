import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import { INSTAGRAM } from '../../data/navigation.js';

// куда ведут ссылки внутри текста статей
function TextLink({ target, children }) {
  if (target === 'instagram') {
    return (
      <a className="rich-link" href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="visually-hidden"> (откроется в новой вкладке)</span>
      </a>
    );
  }

  return (
    <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="rich-link">
      {children}
    </SiteLink>
  );
}

export default function RichText({ parts }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part;
    if (part.strong) return <strong key={index}>{part.strong}</strong>;
    return (
      <TextLink key={index} target={part.link}>
        {part.text}
      </TextLink>
    );
  });
}
