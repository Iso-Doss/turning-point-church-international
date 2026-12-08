import { useEffect, useRef, useState } from 'react';
import { usePrefs } from '../prefs.jsx';
import { PATHS } from '../routes.js';
import { CHURCH } from '../content.js';
import { Lightbox } from '../pages/Gallery.jsx';

// Carrousel de photos (accueil) : défilement horizontal avec flèches, barre de progression,
// clic pour agrandir dans la visionneuse de la Galerie. Au doigt, on fait glisser la bande.
const PHOTOS = CHURCH.gallery.filter((p) => typeof p.src === 'string' && p.src.startsWith('galerie/')).slice(0, 24); // les 24 premières : sélection de l’action de grâce 2026 (voir content.js)

export default function PhotoCarousel() {
  const { t, lang } = usePrefs();
  const h = t.home; const u = t.ui; const g = t.gallery;
  const track = useRef(null);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const el = track.current;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const move = (d) => {
    const el = track.current;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="section carousel-section">
      <div className="container">
        <div className="split-head">
          <div>
            <p className="kicker">{h.carKicker}</p>
            <h2 className="title">{h.carTitle} <em>{h.carTitleEm}</em></h2>
          </div>
          <p className="muted split-text">{h.carText}</p>
        </div>
      </div>
      <div className="carousel">
        <button type="button" className="car-btn car-prev" onClick={() => move(-1)} aria-label={u.carPrev}>‹</button>
        <div className="car-track" ref={track}>
          {PHOTOS.map((p, i) => (
            <button key={p.src} type="button" className="car-item" onClick={() => setOpen(i)} aria-label={`${u.carOpen} : ${p.caption[lang]}`}>
              <img src={p.src} alt="" loading="lazy" />
              <span className="car-cap">{p.caption[lang]}</span>
              <span className="car-plus" aria-hidden="true">+</span>
            </button>
          ))}
        </div>
        <button type="button" className="car-btn car-next" onClick={() => move(1)} aria-label={u.carNext}>›</button>
      </div>
      <div className="container">
        <div className="car-progress" aria-hidden="true"><span style={{ width: `${Math.max(8, progress * 100)}%` }} /></div>
        <a className="link" href={PATHS.gallery}>{h.carLink.toUpperCase()}</a>
      </div>
      {open !== null && (
        <Lightbox items={PHOTOS} index={open} setIndex={setOpen} onClose={() => setOpen(null)} g={g} lang={lang} />
      )}
    </section>
  );
}
