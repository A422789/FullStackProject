// ==========================================
// Neoteric — Database Inspector
// Shows all documents in every collection
// Run: node script-testing/checkDB.js
// ==========================================

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Service    = require('../models/Service');
const Project    = require('../models/Project');
const TeamMember = require('../models/TeamMember');
const Blog       = require('../models/Blog');
const Settings   = require('../models/Settings');
const User       = require('../models/User');

const cyan   = (t) => `\x1b[36m${t}\x1b[0m`;
const green  = (t) => `\x1b[32m${t}\x1b[0m`;
const yellow = (t) => `\x1b[33m${t}\x1b[0m`;
const red    = (t) => `\x1b[31m${t}\x1b[0m`;

const inspect = async (label, Model, projection = {}) => {
  const docs = await Model.find({}, projection).lean();
  console.log(cyan(`\n━━━ ${label} (${docs.length} docs) ━━━`));
  if (docs.length === 0) {
    console.log(yellow('  ⚠  No documents found'));
  } else {
    docs.forEach((d, i) => {
      console.log(green(`  [${i + 1}]`), JSON.stringify(d, null, 2)
        .split('\n').map(l => '      ' + l).join('\n').trimStart());
    });
  }
};

(async () => {
  try {
    console.log(cyan('\n🔎 Neoteric DB Inspector'));
    console.log(cyan('================================\n'));

    await mongoose.connect(process.env.MONGO_URI);
    console.log(green('✅ Connected to MongoDB\n'));

    await inspect('USERS',       User,       { name: 1, email: 1, role: 1 });
    await inspect('TEAM MEMBERS',TeamMember, { fullName: 1, role: 1, department: 1, email: 1, user: 1 });
    await inspect('SERVICES',    Service,    { title: 1, category: 1, status: 1 });
    await inspect('PROJECTS',    Project,    { title: 1, category: 1, clientName: 1 });
    await inspect('BLOGS',       Blog,       { title: 1, category: 1, status: 1, author: 1 });
    await inspect('SETTINGS',    Settings,   { _singleton: 1, 'general.siteName': 1 });

    console.log(cyan('\n================================'));
    console.log(green('✅ Inspection complete!'));
    console.log(cyan('================================\n'));

  } catch (err) {
    console.error(red(`\n❌ Error: ${err.message}`));
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
})();
