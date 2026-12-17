import {Link} from 'react-router-dom';import {Check} from 'lucide-react';
export default function ServiceCard({s,full}){return <article className="svc"><img src={s.src} alt={s.title} loading="lazy"/><div><h3>{s.title}</h3><p>{s.text}</p>
{full&&<ul>{s.features.map(f=><li key={f}><Check size={16}/>{f}</li>)}</ul>}{full&&<Link className="btn sm" to={`/contact?service=${encodeURIComponent(s.title)}`}>Enquire</Link>}</div></article>}
