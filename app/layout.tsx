import './globals.css';
import Link from 'next/link';
import { House, ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Find My Home | Dehradun rentals', description: 'Find your next space in Dehradun.' };
export default function Layout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en"><body><header className="nav wrap"><Link href="/" className="brand"><House size={25}/> find my home<span>.</span></Link><nav><Link href="/#properties">Explore</Link><Link className="button small" href="/owner">Owner studio <ArrowUpRight size={16}/></Link></nav></header>{children}<footer className="wrap footer"><strong>find my home.</strong><span>Dehradun · Fictional listings · Internship assignment</span><span>Aryan Srivastava</span></footer></body></html>; }
