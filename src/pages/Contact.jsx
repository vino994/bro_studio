import {useState} from 'react';import {useSearchParams} from 'react-router-dom';import {Phone,Mail,MapPin,MessageCircle} from 'lucide-react';import Page from '../components/Page.jsx';import {site,services} from '../data/content.js';
const types=['Wedding','Pre-Wedding','Engagement','Birthday','Reception','Corporate','Other'];
export default function Contact(){const [q]=useSearchParams();const [f,setF]=useState({name:'',phone:'',email:'',type:'Wedding',date:'',location:'',service:q.get('service')||'',message:''});const [err,setErr]=useState({}),[done,setDone]=useState(false);
const set=k=>e=>setF({...f,[k]:e.target.value});
const submit=e=>{e.preventDefault();const x={};if(f.name.trim().length<2)x.name='Enter your name.';if(!/^[+\d][\d\s-]{8,14}$/.test(f.phone))x.phone='Enter a valid phone number.';if(!/^\S+@\S+\.\S+$/.test(f.email))x.email='Enter a valid email address.';if(!f.date)x.date='Choose your event date.';if(!f.location.trim())x.location='Enter the event location.';setErr(x);if(!Object.keys(x).length)setDone(true)}; // TODO: POST to your backend here
const F=({k,label,type='text',children})=><label>{label}{children||<input type={type} value={f[k]} onChange={set(k)}/>}{err[k]&&<em role="alert">{err[k]}</em>}</label>;
return <Page title="Contact & Booking" desc="Send a booking enquiry to Aurelia Studio."><section className="sec top split"><div><h1>Let's talk about your day</h1>
<p><Phone size={16}/> {site.phone}</p><p><Mail size={16}/> {site.email}</p><p><MapPin size={16}/> {site.address}</p>
<a className="btn" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a>
<div className="map">Google Maps embed goes here</div></div>
{done?<div className="card ok" role="status"><h2>Enquiry sent</h2><p>Thank you, {f.name}. We will reply within one working day.</p></div>:
<form noValidate onSubmit={submit}><F k="name" label="Your name"/><F k="phone" label="Phone number" type="tel"/><F k="email" label="Email" type="email"/>
<F k="type" label="Event type"><select value={f.type} onChange={set('type')}>{types.map(t=><option key={t}>{t}</option>)}</select></F>
<F k="date" label="Event date" type="date"/><F k="location" label="Event location"/>
<F k="service" label="Required services"><select value={f.service} onChange={set('service')}><option value="">Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></F>
<F k="message" label="Additional message"><textarea rows="4" value={f.message} onChange={set('message')}/></F><button className="btn">Submit enquiry</button></form>}</section></Page>}
