import {useEffect} from 'react';import {X,ChevronLeft,ChevronRight} from 'lucide-react';
export default function Lightbox({items,index,onClose,onNav}){
useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')onNav(1);if(e.key==='ArrowLeft')onNav(-1)};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)});
const it=items[index];return <div className="lb" onClick={onClose}><button className="lbx" aria-label="Close"><X/></button>
<button className="arrow l" aria-label="Previous" onClick={e=>{e.stopPropagation();onNav(-1)}}><ChevronLeft/></button>
<img src={it.src} alt={it.title} onClick={e=>e.stopPropagation()}/><p>{it.title}</p>
<button className="arrow r" aria-label="Next" onClick={e=>{e.stopPropagation();onNav(1)}}><ChevronRight/></button></div>}
