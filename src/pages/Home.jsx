import { useEffect } from 'react';
import Hero from '../components/home/Hero.jsx';
import Facts from '../components/home/Facts.jsx';
import Cases from '../components/home/Cases.jsx';
import Steps from '../components/home/Steps.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Главная · Lumia';
  }, []);

  return (
    <div className="container">
      <Hero />
      <Facts />
      <Cases />
      <Steps />
      <CtaBanner />
    </div>
  );
}