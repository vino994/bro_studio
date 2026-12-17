import {useEffect,useRef,useState} from 'react';
export default function Reveal({children,className=''}){const r=useRef(),[v,setV]=useState(false);
useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);io.disconnect()}},{threshold:.15});io.observe(r.current);return()=>io.disconnect()},[]);
return <div ref={r} className={`reveal ${v?'in':''} ${className}`}>{children}</div>}
