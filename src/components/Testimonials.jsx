import {useEffect,useState} from 'react';import {testimonials} from '../data/content.js';
export default function Testimonials(){const [i,setI]=useState(0);useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%testimonials.length),5000);return()=>clearInterval(t)},[]);
return <div className="testi">{testimonials.map((t,k)=><blockquote key={k} className={k===i?'on':''}><p>“{t.text}”</p><cite>{t.name}</cite></blockquote>)}
<div className="dots">{testimonials.map((_,k)=><button key={k} aria-label={`Testimonial ${k+1}`} className={k===i?'on':''} onClick={()=>setI(k)}/>)}</div></div>}
