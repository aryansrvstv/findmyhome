import { ObjectId } from 'mongodb';
import { properties } from '@/lib/db';
import { validate } from '@/lib/property';
type Context = {
    params: Promise<{
        id: string;
    }>;
};
const missing = () => Response.json({ error: 'Property not found' }, { status: 404 });
const failure = () => Response.json({ error: 'Database operation failed' }, { status: 500 });
export async function GET(_: Request, { params }: Context) { const { id } = await params; if (!ObjectId.isValid(id))
    return missing(); try {
    const p = await (await properties()).findOne({ _id: new ObjectId(id) });
    return p ? Response.json(p) : missing();
}
catch {
    return failure();
} }
export async function PUT(req: Request, { params }: Context) { const { id } = await params; if (!ObjectId.isValid(id))
    return missing(); let data; try {
    data = validate(await req.json());
}
catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 });
} try {
    const r = await (await properties()).updateOne({ _id: new ObjectId(id) }, { $set: data });
    return r.matchedCount ? Response.json({ ...data, _id: id }) : missing();
}
catch {
    return failure();
} }
export async function DELETE(_: Request, { params }: Context) { const { id } = await params; if (!ObjectId.isValid(id))
    return missing(); try {
    const r = await (await properties()).deleteOne({ _id: new ObjectId(id) });
    return r.deletedCount ? Response.json({ ok: true }) : missing();
}
catch {
    return failure();
} }
