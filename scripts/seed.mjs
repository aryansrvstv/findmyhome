import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('Set MONGODB_URI in .env.local first.');
const client = new MongoClient(uri);
const photo = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
const samples = [
  ['Cedar House','Rajpur Road','PG',8000,['Wi-Fi','Meals'],true,photo('photo-1616594039964-ae9021a400a0')],
  ['The Courtyard','Prem Nagar','Hostel',5500,['Laundry','Study room'],true,photo('photo-1555854877-bab0e564b8d5')],
  ['Pine & Brick','Jakhan','Flat',14500,['Kitchen','Balcony'],true,photo('photo-1600607687939-ce8a6c25118c')],
  ['Valley Rooms','Clement Town','PG',7000,['Wi-Fi','Parking'],false,photo('photo-1522708323590-d24dbb6b0267')],
  ['Little Loft','Dalanwala','Flat',12000,['Kitchen','Water supply'],true,photo('photo-1600210492486-724fe5c67fb0')],
  ['Oak Terrace','Sahastradhara Road','Flat',16500,['Balcony','Parking','Kitchen'],true,photo('photo-1600607687920-4e2a09cf159d')],
  ['Sunlit Studio','Ballupur','Flat',11000,['Kitchen','Wi-Fi'],true,photo('photo-1560448204-e02f11c3d0e2')],
  ['Maple House','Karanpur','PG',8500,['Meals','Wi-Fi','Laundry'],true,photo('photo-1566665797739-1674de7a421a')],
  ['The Reading Room','Bidholi','Hostel',6000,['Study room','Wi-Fi'],true,photo('photo-1505693416388-ac5ce068fe85')],
  ['Willow Stay','Patel Nagar','Hostel',6500,['Meals','Lockers'],true,photo('photo-1590490360182-c33d57733427')],
  ['Hillside Residence','Mussoorie Road','PG',9500,['Wi-Fi','Housekeeping','Parking'],true,photo('photo-1616486338812-3dadae4b4ace')],
];
try {
  const collection = client.db('find_my_home').collection('properties');
  for (const [title, locality, type, rent, amenities, available, image] of samples) {
    await collection.updateOne({title, locality}, {$setOnInsert:{title, locality, type, rent, amenities, available, image}}, {upsert:true});
    // Upgrade existing seed records without overwriting custom photos or other edits.
    await collection.updateMany({title, locality, $or:[{image:''},{image:null}]}, {$set:{image}});
  }
  console.log('Fictional sample listings seeded; missing sample photos updated.');
} finally { await client.close(); }
