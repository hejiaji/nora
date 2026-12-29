import React from 'react';
import { Arrow, Heart, Paws, SleepingCat } from '../../illustrations';
import { profile, kitten, memories } from '../../photos';

function Photograph({ photo, onOpen, className = '' }) {
  return (
    <button className={'photo ' + className} type="button" onClick={() => onOpen(photo)}
      aria-label={'Enlarge photo — ' + photo.title} aria-haspopup="dialog">
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      <span className="enlarge" aria-hidden="true">+</span>
    </button>
  );
}

export default function Body({ onOpen }) {
  return (
    <main>
      <section className="story" id="story" aria-labelledby="story-title">
        <div className="letter">
          <h2 id="story-title">Her story</h2>
          <p>Nora was born in March 2015. From the very beginning, she was part of our family.</p>
          <p>She was shy with strangers. If you were new to her, it usually took at least three days for her to warm up to you.</p>
          <p>Once she knew you, she’d tuck her cheek into the crook of your arm or fall asleep in your lap while you worked. That was our sweet girl.</p>
          <p>Nora passed away around October 2018.</p>
          <p className="signoff">We miss you, Nora.<Heart /></p>
        </div>
        <div className="prints">
          <Photograph className="print original" photo={profile} onOpen={onOpen} />
          <Photograph className="print small" photo={kitten} onOpen={onOpen} />
          <Paws />
        </div>
      </section>
      <section className="memories" id="memories" aria-labelledby="memories-title">
        <h2 id="memories-title">Memories</h2>
        <div className="gallery">
          {memories.map(photo => <Photograph key={photo.src} photo={photo} onOpen={onOpen} />)}
        </div>
      </section>
      <footer>
        <SleepingCat />
        <p>With love, your family</p>
        <a href="#top">Back to top <Arrow /></a>
      </footer>
    </main>
  );
}
