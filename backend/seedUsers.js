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

  await upsert(User, '231370057@gift.edu.pk', {
    name: 'Student', email: '231370057@gift.edu.pk',
    password: '231370057', studentId: '231370057',
  });
  await upsert(Staff, 'basement_staff@gmail.com', {
    name: 'Basement Staff', email: 'basement_staff@gmail.com',
    password: 'Basement@123', cafeteria: 'Basement Cafe',
  });
  await upsert(Admin, 'admin@gmail.com', {
    name: 'Admin', email: 'admin@gmail.com', password: 'Admin@123',
  });

  console.log('Done');
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });