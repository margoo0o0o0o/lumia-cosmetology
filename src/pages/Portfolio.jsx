import { useEffect } from 'react';
import PortfolioCard from '../components/portfolio/PortfolioCard.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';
import { PORTFOLIO_CASES, PORTFOLIO_INTRO, PORTFOLIO_CTA } from '../data/portfolio.js';
import '../components/portfolio/Portfolio.css';

export default function Portfolio() {
  useEffect(() => {
    document.title = 'До и после · Lumia';
  }, []);

  return (
    <div className="container portfolio">
      <section className="portfolio-intro" aria-labelledby="portfolio-title">
        <span className="tag">{PORTFOLIO_INTRO.tag}</span>
        <h1 id="portfolio-title">{PORTFOLIO_INTRO.title}</h1>
        <p>{PORTFOLIO_INTRO.text}</p>
      </section>

      <ul className="portfolio-grid">
        {PORTFOLIO_CASES.map((item) => (
          <li key={item.id}>
            <PortfolioCard item={item} />
          </li>
        ))}
      </ul>

      <CtaBanner title={PORTFOLIO_CTA.title} text={PORTFOLIO_CTA.text} button={PORTFOLIO_CTA.button} />
    </div>
  );
}
