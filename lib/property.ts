export type Property = {
    _id: string;
    title: string;
    locality: string;
    type: 'PG' | 'Hostel' | 'Flat';
    rent: number;
    amenities: string[];
    available: boolean;
    image: string;
};
export function validate(input: unknown): Omit<Property, '_id'> {
    if (!input || typeof input !== 'object')
        throw Error('Invalid property');
    const p = input as Record<string, unknown>;
    if (typeof p.title !== 'string' || !p.title.trim() || typeof p.locality !== 'string' || !p.locality.trim())
        throw Error('Title and locality are required');
    if (p.type !== 'PG' && p.type !== 'Hostel' && p.type !== 'Flat')
        throw Error('Choose a valid property type');
    if (typeof p.rent !== 'number' || !Number.isFinite(p.rent) || p.rent <= 0)
        throw Error('Rent must be positive');
    if (!Array.isArray(p.amenities) || !p.amenities.every(a => typeof a === 'string') || typeof p.available !== 'boolean')
        throw Error('Amenities and availability are required');
    const image = typeof p.image === 'string' ? p.image.trim() : '';
    if (image && !/^https?:\/\//i.test(image))
        throw Error('Image must be an HTTP(S) URL');
    return { title: p.title.trim(), locality: p.locality.trim(), type: p.type, rent: p.rent, amenities: p.amenities.map(a => a.trim()).filter(Boolean), available: p.available, image };
}
