'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import PropertyPhoto from '@/components/PropertyPhoto';
import { api } from '@/lib/client';
import type { Property } from '@/lib/property';
export default function Detail() { const { id } = useParams<{
    id: string;
}>(); const [p, setP] = useState<Property | null>(null), [error, setError] = useState(''); useEffect(() => { setP(null); setError(''); api<Property>(`/api/properties/${id}`).then(setP).catch(e => setError(e.message)); }, [id]); return <main className="wrap detail"><Link href="/#properties">← Back to collection</Link>{error ? <div className="notice" role="alert">{error}</div> : !p ? <div className="skeleton"/> : <><p className="eyebrow">{p.type} / {p.locality}</p><h1>{p.title}</h1><div className="detailgrid"><PropertyPhoto key={p.image} property={p} large/><div><p className={p.available ? 'available' : 'muted'}>{p.available ? '● Available' : '○ Unavailable'}</p><div className="price">₹{p.rent.toLocaleString('en-IN')} <small>/ month</small></div><h2>What’s included</h2><div className="chips">{p.amenities.map((a, i) => <span key={i}>{a}</span>)}</div><p className="muted">Fictional listing for demonstration. No real bookings.</p></div></div></>}</main>; }
