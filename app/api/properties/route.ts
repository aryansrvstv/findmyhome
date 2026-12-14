import { properties } from '@/lib/db';
import { validate } from '@/lib/property';
export async function GET() {
    try {
        const collection = await properties();
        return Response.json(await collection.find().sort({ _id: -1 }).toArray());
    }
    catch (error) {
        console.error('Property GET failed:', error instanceof Error ? error.name : 'Unknown error');
        return Response.json({ error: 'Unable to load properties' }, { status: 500 });
    }
}
export async function POST(req: Request) {
    let data;
    try {
        data = validate(await req.json());
    }
    catch (error) {
        return Response.json({ error: (error as Error).message }, { status: 400 });
    }
    try {
        const result = await (await properties()).insertOne(data);
        return Response.json({ ...data, _id: result.insertedId }, { status: 201 });
    }
    catch (error) {
        console.error('Property POST failed:', error instanceof Error ? error.name : 'Unknown error');
        return Response.json({ error: 'Unable to save property' }, { status: 500 });
    }
}
