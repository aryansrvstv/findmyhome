'use client';
import { useState } from 'react';
import type { Property } from '@/lib/property';
export default function PropertyPhoto({ property, large = false }: {
    property: Property;
    large?: boolean;
}) {
    const [failed, setFailed] = useState(false);
    const fallback = `/images/${property.type.toLowerCase()}.svg`;
    const illustrative = failed || !property.image;
    return (<div className={`photo${large ? ' large' : ''}`}>
      <img src={illustrative ? fallback : property.image} alt={illustrative ? `Illustrative ${property.type} interior` : `Illustrative interior for ${property.title}`} loading={large ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}/>
      {!large && <span className="badge">{property.type}</span>}
      <span className="photo-caption">{illustrative ? 'Interior illustration' : 'Illustrative photo'}</span>
    </div>);
}
