import { MongoClient } from 'mongodb';
import type { Property } from './property';
const globalDb = globalThis as typeof globalThis & {
    mongoPromise?: Promise<MongoClient>;
};
export async function properties() {
    const uri = process.env.MONGODB_URI;
    if (!uri)
        throw Error('Database configuration missing');
    if (!globalDb.mongoPromise)
        globalDb.mongoPromise = new MongoClient(uri).connect().catch(e => { globalDb.mongoPromise = undefined; throw e; });
    return (await globalDb.mongoPromise).db('find_my_home').collection<Omit<Property, '_id'>>('properties');
}
