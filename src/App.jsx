import {Routes,Route,useLocation} from 'react-router-dom';import {useEffect} from 'react';
import Navbar from './components/Navbar.jsx';import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';import Gallery from './pages/Gallery.jsx';import Services from './pages/Services.jsx';import About from './pages/About.jsx';import Contact from './pages/Contact.jsx';
export default function App(){const {pathname}=useLocation();useEffect(()=>window.scrollTo(0,0),[pathname]);
return <><Navbar/><main key={pathname} className="page"><Routes><Route path="/" element={<Home/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/services" element={<Services/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Routes></main><Footer/></>}
