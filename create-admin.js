// One-time helper: create (or update) a verified admin account directly in MongoDB.
// Usage: node create-admin.js email@example.com password "Display Name"
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const [email, password, displayName] = process.argv.slice(2);

if (!email || !password) {
  console.log('Usage: node create-admin.js email@example.com password "Display Name"');
  process.exit(1);
}

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    console.log('Connected to MongoDB');

    const normalizedEmail = email.toLowerCase().trim();
    const hashedPassword = await bcrypt.hash(password, 10);
    const existing = await User.findOne({ email: normalizedEmail });

    let user;
    if (existing) {
      existing.password = hashedPassword;
      existing.role = 'admin';
      existing.isEmailVerified = true;
      existing.verificationToken = null;
      existing.verificationTokenExpiry = null;
      existing.resetToken = null;
      existing.resetTokenExpiry = null;
      user = await existing.save();
      console.log('Existing user updated.');
    } else {
      user = await new User({
        name: displayName || normalizedEmail.split('@')[0],
        email: normalizedEmail,
        password: hashedPassword,
        role: 'admin',
        isEmailVerified: true
      }).save();
      console.log('New admin user created.');
    }

    console.log('ID:', user._id.toString());
    console.log('Email:', user.email);
    console.log('Name:', user.name);
    console.log('Role:', user.role);
    console.log('isEmailVerified:', user.isEmailVerified);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

run();
