import {Link} from 'react-router-dom';import {site} from '../data/content.js';
export default function Footer(){return <footer className="foot"><div><div className="logo">{site.name}</div><p>{site.tagline}</p></div>
<div><Link to="/">Home</Link><Link to="/gallery">Gallery</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
<div><p>{site.phone}</p><p>{site.email}</p><p>{site.address}</p><p>{site.socials.join(' · ')}</p></div></footer>}
