import {useEffect,useRef,useState} from 'react';import {ChevronLeft,ChevronRight} from 'lucide-react';
// Circular offsets: only |d|<=3 visible, so the wrap-around happens while hidden (no jumps).
export default function Carousel({items}){const n=items.length,[i,setI]=useState(0),[hold,setHold]=useState(false),x0=useRef(null);
useEffect(()=>{if(hold)return;const t=setInterval(()=>setI(v=>(v+1)%n),3500);return()=>clearInterval(t)},[hold,n]);
const go=d=>setI(v=>(v+d+n)%n);
return <div className="car" onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)}
onPointerDown={e=>x0.current=e.clientX} onPointerUp={e=>{if(x0.current!=null&&Math.abs(e.clientX-x0.current)>40)go(e.clientX<x0.current?1:-1);x0.current=null}}>
<div className="car-stage">{items.map((it,k)=>{let d=((k-i+n+Math.floor(n/2))%n)-Math.floor(n/2);const a=Math.abs(d);
return <figure key={k} className="slide" style={{'--d':d,'--a':a,opacity:a>3?0:1,zIndex:10-a,pointerEvents:a>3?'none':'auto'}}><img src={it.src} alt={it.title} loading={a<2?'eager':'lazy'} draggable="false"/></figure>})}</div>
<button className="arrow l" aria-label="Previous" onClick={()=>go(-1)}><ChevronLeft/></button><button className="arrow r" aria-label="Next" onClick={()=>go(1)}><ChevronRight/></button></div>}
