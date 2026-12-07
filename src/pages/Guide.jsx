import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GuideHero from '../components/guide/GuideHero.jsx';
import GuideToc from '../components/guide/GuideToc.jsx';
import GuideArticle from '../components/guide/GuideArticle.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';
import { ARTICLES, GUIDE_BOTTOM_CTA } from '../data/guide.js';
import '../components/guide/Guide.css';

export default function Guide() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Полезное · Lumia';
  }, []);

  // если страницу открыли по ссылке вида /blog#post-spf, на момент загрузки статей ещё нет — прокручиваем к ней сами
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="container">
      <GuideHero />

      <div className="guide">
        <GuideToc />

        <div className="guide__feed">
          {ARTICLES.map((article, index) => (
            <GuideArticle key={article.id} article={article} number={index + 1} />
          ))}
        </div>
      </div>

      <CtaBanner
        title={GUIDE_BOTTOM_CTA.title}
        text={GUIDE_BOTTOM_CTA.text}
        button={GUIDE_BOTTOM_CTA.button}
      />
    </div>
  );
}
