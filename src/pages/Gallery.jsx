import { useState } from 'react'; import Page from '../components/Page.jsx'; import Lightbox from '../components/Lightbox.jsx'; import { gallery, categories } from '../data/content.js';
export default function Gallery() {
    const [cat, setCat] = useState('All'), [open, setOpen] = useState(null); const items = cat === 'All' ? gallery : gallery.filter(g => g.category === cat);
    return <Page title="Gallery" desc="Browse our wedding, pre-wedding, engagement and event photography."><section className="sec top"><h1>Gallery</h1>
        <div className="filters">{['All', ...categories].map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
        {items.length ? <div className="masonry">{items.map((g, k) => <button key={g.id} className={`tile ${g.tall ? 'tall' : ''}`} onClick={() => setOpen(k)}><img src={g.src} alt={g.title} loading="lazy" /><span>{g.title}</span></button>)}</div> : <p className="center">No albums in this category yet.</p>}</section>
        {open != null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onNav={d => setOpen(v => (v + d + items.length) % items.length)} />}</Page>
}
