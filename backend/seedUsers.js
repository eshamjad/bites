require('dotenv').config();
const mongoose = require('mongoose');
let bcrypt;
try { bcrypt = require('bcryptjs'); } catch { bcrypt = require('bcrypt'); }

function load(name) {
  for (const p of [`./src/models/${name}`, `./models/${name}`]) {
    try { return require(p); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
  }
  throw new Error(`Model ${name} not found`);
}

const User = load('User');
const Staff = load('Staff');
const Admin = load('Admin');

async function upsert(Model, email, data) {
  data.password = await bcrypt.hash(data.password, 10);
  await Model.findOneAndUpdate({ email }, data, { upsert: true, new: true, setDefaultsOnInsert: true });
  console.log('OK:', email);
}

(async () => {
  await mongoose.connect(process.env.MONGO_URI);


  await upsert(Staff, 'foodtruck_staff@gmail.com', {
    name: 'FoodTruck Staff', email: 'foodtruck_staff@gmail.com',
    password: 'foodtruck@123', cafeteria: 'Food Truck Cafe',
  }) 
  await upsert(Staff, 'quettaCafe_staff@gmail.com', {
    name: 'Quetta Cafe Staff', email: 'quettaCafe_staff@gmail.com',
    password: 'quettaCafe@123', cafeteria: 'Quetta Cafe',
  })
  ;


  console.log('Done');
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });