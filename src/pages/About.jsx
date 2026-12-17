import Page from '../components/Page.jsx'; import Reveal from '../components/Reveal.jsx'; import { gallery, team, reasons } from '../data/content.js';
export default function About() {
    return <Page title="About Us" desc="Meet the team behind Aurelia Studio."><section className="hero short"><div><h1>Our story</h1><p>Founded by two friends who loved weddings more than they loved sleep.</p></div></section>
        <section className="sec split"><Reveal><h2>Photography philosophy</h2><p>We believe the best photographs happen when no one is performing. We stay present, keep our gear small and let the day unfold.</p></Reveal><Reveal><img className="round" src={gallery[4].src} alt="Procession" loading="lazy" /></Reveal></section>
        <section className="sec grid2"><div className="card"><h3>Mission</h3><p>To give every family photographs they will want to hold.</p></div><div className="card"><h3>Vision</h3><p>To be the studio families recommend first.</p></div></section>
        <section className="sec"><h2>Meet our team</h2><div className="grid3">{team.map(([n, r, p]) => <div key={n} className="member"><img className="round" src={gallery[p].src} alt={n} loading="lazy" /><h3>{n}</h3><p>{r}</p></div>)}</div></section>
        <section className="sec"><h2>Behind the scenes</h2><div className="grid3">{[2, 7, 10].map(k => <img key={k} className="round" src={gallery[k].src} alt="Behind the scenes" loading="lazy" />)}</div></section>
        <section className="sec dark"><h2>Why clients trust us</h2><div className="grid4">{reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section></Page>
}
