import { useEffect } from 'react';
import AboutIntro from '../components/about/AboutIntro.jsx';
import StoryPlayer from '../components/about/StoryPlayer.jsx';
import PersonalNote from '../components/about/PersonalNote.jsx';
import Approach from '../components/about/Approach.jsx';
import Reveal from '../components/about/Reveal.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';
import { ABOUT_CTA, STORY_INTRO, STORY_SLIDES } from '../data/about.js';
import '../components/about/About.css';

export default function About() {
  useEffect(() => {
    document.title = 'Обо мне · Lumia';
  }, []);

  return (
    <div className="container about">
      <AboutIntro />

      <section className="ab-sec" aria-labelledby="story-title">
        <Reveal className="ab-head">
          <span className="tag">{STORY_INTRO.tag}</span>
          <h2 id="story-title">{STORY_INTRO.title}</h2>
          <p>{STORY_INTRO.text}</p>
        </Reveal>

        <StoryPlayer slides={STORY_SLIDES} />
      </section>

      <PersonalNote />
      <Approach />

      <CtaBanner title={ABOUT_CTA.title} text={ABOUT_CTA.text} button={ABOUT_CTA.button} />
    </div>
  );
}
