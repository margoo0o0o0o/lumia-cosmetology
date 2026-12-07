import { GUIDE_HERO } from '../../data/guide.js';
import './GuideHero.css';

export default function GuideHero() {
  const [start, accent, end] = GUIDE_HERO.title;

  return (
    <section className="guide-hero" aria-labelledby="guide-title">
      <span className="tag">{GUIDE_HERO.tag}</span>
      <h1 id="guide-title" className="guide-hero__title">
        {start}
        <em>{accent}</em>
        {end}
      </h1>
      <p className="guide-hero__lead">{GUIDE_HERO.lead}</p>
    </section>
  );
}
