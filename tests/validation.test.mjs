import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../lib/property.ts';
const valid = {title:' Test room ',locality:' Rajpur Road ',type:'PG',rent:5000,amenities:[' Wi-Fi ',''],available:true,image:''};
test('valid listing is normalized',()=>{const p=validate(valid);assert.equal(p.title,'Test room');assert.deepEqual(p.amenities,['Wi-Fi']);});
for (const [name, patch] of Object.entries({zero:{rent:0},negative:{rent:-1},stringRent:{rent:'5000'},infinite:{rent:Infinity},type:{type:'Villa'},title:{title:' '},locality:{locality:''},amenities:{amenities:[1]},availability:{available:'yes'},image:{image:'javascript:alert(1)'}})) {
  test(`rejects ${name}`,()=>assert.throws(()=>validate({...valid,...patch})));
}
