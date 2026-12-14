// Run against your own demo database only. Creates and removes a temporary listing.
import assert from 'node:assert/strict';
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/,'');
async function request(path, method='GET', body, expected=200) {
  const res=await fetch(`${base}/api/properties${path}`, {method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});
  assert.equal(res.status,expected,`${method} ${path}: unexpected HTTP status`);
  return res.json();
}
const listing={title:`Smoke test ${Date.now()}`,locality:'Test locality',type:'PG',rent:5000,amenities:['Wi-Fi'],available:true,image:''};
let id;
try {
  assert.ok(Array.isArray(await request('')));
  await request('','POST',{...listing,rent:-1},400);
  await request('','POST',{...listing,type:'Invalid'},400);
  const created=await request('','POST',listing,201);id=created._id;assert.ok(id);
  assert.equal((await request(`/${id}`)).title,listing.title);
  await request(`/${id}`,'PUT',{...listing,rent:6200,available:false});
  const updated=(await request('')).find(p=>p._id===id);assert.equal(updated?.rent,6200);assert.equal(updated?.available,false);
  await request(`/${id}`,'DELETE');await request(`/${id}`,'GET',undefined,404);id=undefined;
  console.log('PASS: list, invalid rent/type, create, detail, update, persistence, delete, missing listing.');
} finally {if(id) {try{await request(`/${id}`,'DELETE')}catch{console.error('Temporary listing cleanup failed; remove it in Owner studio.')}}}
