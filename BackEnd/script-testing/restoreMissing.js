// ==========================================
// Neoteric — Restore Missing Data Script
// Restores Team Members (from backup JSON)
// and Blog Posts (from seedData.js)
// Run: node script-testing/restoreMissing.js
// ==========================================

const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const path     = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const TeamMember = require('../models/TeamMember');
const User       = require('../models/User');
const Blog       = require('../models/Blog');
const { blogs }  = require('./seedData');

const green  = (t) => `\x1b[32m${t}\x1b[0m`;
const red    = (t) => `\x1b[31m${t}\x1b[0m`;
const yellow = (t) => `\x1b[33m${t}\x1b[0m`;
const cyan   = (t) => `\x1b[36m${t}\x1b[0m`;

// ─── Team Members from backup JSON ───────────────────────────────────────────
const backupMembers = [
  { fullName: 'Karam Abu Daqan',    role: 'Motion Graphic Designer', email: 'karam@gmail.com',    phone: '+972 598273728', department: 'Design',       skills: ['After Effects','Premiere','Motion'] },
  { fullName: 'Aisha Dalul',        role: 'Graphic Designer',        email: 'aisha@gmail.com',    phone: '+972 598273728', department: 'Design',       skills: ['Figma','Illustrator','Photoshop'] },
  { fullName: 'Thekra Hammouda',    role: 'Graphic Designer',        email: 'thekra@gmail.com',   phone: '+972 598273728', department: 'Design',       skills: ['Figma','Branding','Typography'] },
  { fullName: 'Aya Abu Zaid',       role: 'Graphic Designer',        email: 'aya@gmail.com',      phone: '+972 598273728', department: 'Design',       skills: ['Photoshop','Figma'] },
  { fullName: 'Lama Salha',         role: 'UXUI Designer',           email: 'lama@gmail.com',     phone: '+972 598273728', department: 'Design',       skills: ['Figma','Research','Prototyping'] },
  { fullName: 'Deema Al Shorbasy',  role: 'Frontend Developer',      email: 'deema@gmail.com',    phone: '+972 598273728', department: 'Development', skills: ['React','CSS','JavaScript'] },
  { fullName: 'Mohammed Al Haytham',role: 'Frontend Developer',      email: 'mohammed@gmail.com', phone: '+972 598273728', department: 'Development', skills: ['Vue','Tailwind','TypeScript'] },
  { fullName: 'Akram Al Salout',    role: 'Backend Developer',       email: 'akram@gmail.com',    phone: '+972 598273728', department: 'Development', skills: ['Node.js','PostgreSQL'] },
  { fullName: 'Amjad Sabbah',       role: 'Backend Developer',       email: 'amjad@gmail.com',    phone: '+972 598273728', department: 'Development', skills: ['Python','Django','REST API'] },
  { fullName: 'Ahmed Ayyad',        role: 'MERN Stack',              email: 'test@gmail.com',     phone: '+201043546546',  department: 'Development', skills: ['MERN Stack'] },
];

// ─── Restore Team Members ─────────────────────────────────────────────────────
const restoreTeam = async () => {
  const existing = await TeamMember.countDocuments();
  if (existing > 0) {
    console.log(yellow(`⚠  TeamMembers already has ${existing} docs — skipping.`));
    return 0;
  }

  let inserted = 0;
  for (const m of backupMembers) {
    // Find or create the linked User account
    let user = await User.findOne({ email: m.email.toLowerCase() });
    if (!user) {
      user = await User.create({
        name:     m.fullName,
        email:    m.email.toLowerCase(),
        password: 'MemberTempPass2026!',
        role:     'member',
      });
    }
    await TeamMember.create({ ...m, user: user._id });
    console.log(green(`  ✅ Added: ${m.fullName}`));
    inserted++;
  }
  console.log(green(`\n✅ Team Members restored: ${inserted} documents`));
  return inserted;
};

// ─── Restore Blogs ────────────────────────────────────────────────────────────
const restoreBlogs = async () => {
  const existing = await Blog.countDocuments();
  if (existing > 0) {
    console.log(yellow(`⚠  Blogs already has ${existing} docs — skipping.`));
    return 0;
  }

  const result = await Blog.insertMany(blogs);
  console.log(green(`✅ Blog Posts restored: ${result.length} documents`));
  return result.length;
};

// ─── Main ─────────────────────────────────────────────────────────────────────
(async () => {
  try {
    console.log(cyan('\n🔧 Neoteric — Restore Missing Data'));
    console.log(cyan('=====================================\n'));

    await mongoose.connect(process.env.MONGO_URI);
    console.log(green('✅ Connected to MongoDB\n'));

    console.log(cyan('--- Restoring Team Members ---'));
    await restoreTeam();

    console.log(cyan('\n--- Restoring Blog Posts ---'));
    await restoreBlogs();

    console.log(cyan('\n====================================='));
    console.log(green('✅ Restore complete!'));
    console.log(cyan('=====================================\n'));

  } catch (err) {
    console.error(red(`\n❌ Error: ${err.message}`));
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
})();
