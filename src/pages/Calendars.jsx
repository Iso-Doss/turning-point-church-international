import { useState } from 'react';
import { usePrefs } from '../prefs.jsx';
import { GROUPS, TXT } from '../calendriers.js';

const DIR = 'calendriers-2027';
const Dl = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);

function Card({ item, lang, x }) {
  const [pv, setPv] = useState(lang);
  const img = `${DIR}/${item.key}-${pv}.webp`;
  return (
    <article className="card doc cal-card">
      <a className="doc-preview cal-preview" href={img} target="_blank" rel="noreferrer" aria-label={`${x.view} : ${item.name[lang]}`}>
        <img src={img} alt={`${item.name[lang]} (${pv.toUpperCase()})`} loading="lazy" />
      </a>
      <div className="card-body">
        <div className="doc-tags">
          {['fr', 'en'].map((l) => (
            <button key={l} type="button" className={`tag cal-lang${pv === l ? ' on' : ''}`} aria-pressed={pv === l} onClick={() => setPv(l)}>{x.preview} {l.toUpperCase()}</button>
          ))}
        </div>
        <h3>{item.name[lang]}</h3>
        {item.desc && <p className="meta">{item.desc[lang]}</p>}
        <div className="doc-actions">
          <a className="btn" href={`${DIR}/${item.key}-fr-A3.pdf`} download><Dl /> {x.pdf} FR</a>
          <a className="btn btn-outline" href={`${DIR}/${item.key}-en-A3.pdf`} download><Dl /> {x.pdf} EN</a>
        </div>
      </div>
    </article>
  );
}

export default function Calendars() {
  const { lang } = usePrefs();
  const x = TXT[lang];
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="kicker">{x.kicker}</p>
          <h1 className="page-title">{x.title}</h1>
          <p className="lead">{x.intro}</p>
          <p className="muted italic" style={{ marginTop: 12, fontSize: 16 }}>{x.note}</p>
        </div>
      </section>
      {GROUPS.map((g, i) => (
        <section key={g.id} className={`section${i % 2 ? ' bg-alt' : ''}`}>
          <div className="container">
            <h2 className="title">{g.title[lang]}</h2>
            <p className="lead" style={{ marginTop: 10 }}>{g.intro[lang]}</p>
            <div className="docs">
              {g.items.map((it) => <Card key={it.key} item={it} lang={lang} x={x} />)}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
