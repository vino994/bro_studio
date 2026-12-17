import {useEffect} from 'react';
export default function Page({title,desc,children}){useEffect(()=>{document.title=`${title} | Aurelia Studio`;document.querySelector('meta[name=description]')?.setAttribute('content',desc)},[title,desc]);return children}
