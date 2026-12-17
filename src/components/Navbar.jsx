import {useState} from 'react';import {NavLink,Link} from 'react-router-dom';import {Menu,X} from 'lucide-react';import {site} from '../data/content.js';
const links=[['/','Home'],['/gallery','Gallery'],['/services','Services'],['/about','About'],['/contact','Contact']];
export default function Navbar(){const [o,setO]=useState(false);
return <header className="nav"><Link to="/" className="logo">{site.name}</Link>
<nav className={o?'open':''} onClick={()=>setO(false)}>{links.map(([to,l])=><NavLink key={to} to={to} end>{l}</NavLink>)}<Link to="/contact" className="btn sm">Reserve now</Link></nav>
<button className="burger" aria-label="Menu" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></header>}
