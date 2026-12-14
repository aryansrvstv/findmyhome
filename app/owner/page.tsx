'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { api } from '@/lib/client';
import type { Property } from '@/lib/property';
const blank = { title: '', locality: '', type: 'PG', rent: '', amenities: '', available: true, image: '' };
export default function Owner() {
    const [items, setItems] = useState<Property[]>([]), [form, setForm] = useState(blank), [editing, setEditing] = useState(''), [error, setError] = useState(''), [message, setMessage] = useState(''), [loading, setLoading] = useState(true), [busy, setBusy] = useState(false);
    async function load() { setLoading(true); setError(''); try {
        setItems(await api<Property[]>('/api/properties'));
    }
    catch (e) {
        setError((e as Error).message);
    }
    finally {
        setLoading(false);
    } }
    useEffect(() => { void load(); }, []);
    function edit(p: Property) { setEditing(p._id); setForm({ ...p, rent: String(p.rent), amenities: p.amenities.join(', ') }); document.getElementById('editor')?.scrollIntoView({ behavior: 'smooth' }); }
    async function save(e: FormEvent) { e.preventDefault(); setBusy(true); setError(''); setMessage(''); try {
        await api('/api/properties' + (editing ? `/${editing}` : ''), { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, rent: Number(form.rent), amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean) }) });
        setMessage(editing ? 'Listing updated.' : 'Listing created.');
        setEditing('');
        setForm(blank);
        await load();
    }
    catch (e) {
        setError((e as Error).message);
    }
    finally {
        setBusy(false);
    } }
    async function remove(p: Property) { if (!confirm(`Delete ${p.title}? This cannot be undone.`))
        return; setBusy(true); setError(''); setMessage(''); try {
        await api(`/api/properties/${p._id}`, { method: 'DELETE' });
        if (editing === p._id) {
            setEditing('');
            setForm(blank);
        }
        setMessage('Listing deleted.');
        await load();
    }
    catch (e) {
        setError((e as Error).message);
    }
    finally {
        setBusy(false);
    } }
    return <main className="wrap owner"><p className="eyebrow">Owner studio / Demo only</p><h1>Manage your spaces.</h1><p className="muted">Public demonstration dashboard. Do not enter real customer data.</p>{error && <p className="notice" role="alert">{error}</p>}{message && <p className="notice" role="status">{message}</p>}<div className="ownergrid"><form id="editor" onSubmit={save}><h2>{editing ? 'Edit listing' : 'New listing'}</h2>{(['title', 'locality', 'rent', 'amenities', 'image'] as const).map(k => <label key={k}>{({ title: 'Property title', locality: 'Locality', rent: 'Monthly rent (₹)', amenities: 'Amenities (comma separated)', image: 'Image URL (optional)' })[k]}<input required={k === 'title' || k === 'locality' || k === 'rent'} type={k === 'rent' ? 'number' : k === 'image' ? 'url' : 'text'} min={k === 'rent' ? 1 : undefined} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}/></label>)}<label>Type<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>{['PG', 'Hostel', 'Flat'].map(t => <option key={t}>{t}</option>)}</select></label><label className="check"><input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })}/> Available</label><button className="button" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add listing'}</button>{editing && <button type="button" className="outline" onClick={() => { setEditing(''); setForm(blank); }}>Cancel</button>}</form><section><h2>Listings ({items.length})</h2>{loading ? <div className="skeleton"/> : !items.length ? <p>{error ? "Unable to load listings." : "No listings yet."} {error && <button type="button" onClick={load}>Retry</button>}</p> : items.map(p => <article className="owneritem" key={p._id}><div><h3>{p.title}</h3><p>{p.locality} · {p.type} · ₹{p.rent}</p></div><div className="actions"><button disabled={busy} onClick={() => edit(p)}>Edit</button><button disabled={busy} onClick={() => remove(p)}>Delete</button></div></article>)}</section></div></main>;
}
