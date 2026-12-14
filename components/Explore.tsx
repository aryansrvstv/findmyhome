'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, ArrowUpRight } from 'lucide-react';
import type { Property } from '@/lib/property';
import { api } from '@/lib/client';
import PropertyPhoto from './PropertyPhoto';
export default function Explore() {
    const [items, setItems] = useState<Property[]>([]), [query, setQuery] = useState(''), [type, setType] = useState(''), [rent, setRent] = useState(''), [loading, setLoading] = useState(true), [error, setError] = useState('');
    function load() { setLoading(true); setError(''); api<Property[]>('/api/properties').then(setItems).catch(e => setError(e.message)).finally(() => setLoading(false)); }
    useEffect(load, []);
    const filtered = items.filter(p => `${p.title} ${p.locality}`.toLowerCase().includes(query.trim().toLowerCase()) && (!type || p.type === type) && (!rent || p.rent <= Number(rent)));
    return <section className="wrap listings" id="properties"><p className="eyebrow">02 / The collection</p><h2>Room to live.</h2><div className="filters"><label><span>Search locality or title</span><div className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rajpur Road, for example"/></div></label><label><span>Property type</span><select value={type} onChange={e => setType(e.target.value)}><option value="">All types</option>{['PG', 'Hostel', 'Flat'].map(t => <option key={t}>{t}</option>)}</select></label><label><span>Maximum monthly rent (₹)</span><input type="number" min="0" value={rent} onChange={e => setRent(e.target.value)} placeholder="Any budget"/></label><button className="outline" onClick={() => { setQuery(''); setType(''); setRent(''); }}>Reset</button></div><p className="muted" aria-live="polite">{loading ? 'Finding spaces…' : error ? '' : `${filtered.length} spaces found`}</p>{error ? <div className="notice" role="alert">{error} <button onClick={load}>Try again</button></div> : loading ? <div className="grid">{[1, 2, 3].map(n => <div key={n} className="skeleton"/>)}</div> : !filtered.length ? <div className="notice">{items.length ? "No spaces match your filters. Try a different locality or budget." : "No properties have been listed yet."}</div> : <div className="grid">{filtered.map(p => <Link className="card" key={p._id} href={`/properties/${p._id}`}><PropertyPhoto key={p.image} property={p}/><div className="cardbody"><div className="row"><span className={p.available ? 'available' : 'muted'}>{p.available ? '● Available' : '○ Unavailable'}</span><ArrowUpRight size={19}/></div><h3>{p.title}</h3><p className="location"><MapPin size={15}/>{p.locality}</p><div className="price">₹{p.rent.toLocaleString('en-IN')} <small>/ month</small></div></div></Link>)}</div>}</section>;
}
