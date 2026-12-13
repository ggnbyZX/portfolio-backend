require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Project = require('./models/Project');
const Auth = require('./models/Auth');

const initialUsers = require('./data/userData').map(({ id, ...rest }) => rest);
const initialProjects = require('./data/projectsData').map(({ id, ...rest }) => rest);
const rawAuthRecords = require('./data/authData');

async function dropLegacyCollections(db) {
  const existing = await db.listCollections().toArray();
  const names = existing.map((c) => c.name);
  for (const legacyName of ['users', 'projects', 'skills']) {
    if (names.includes(legacyName)) {
      await db.dropCollection(legacyName);
      console.log(`წაიშალა ძველი ქოლექშენი: ${legacyName}`);
    }
  }
}

async function seedDatabase() {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.error('შეცდომა: MONGO_URI არ არის მითითებული .env ფაილში');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: 'Portfolio' });
    console.log('MongoDB Portfolio ბაზასთან დაკავშირება წარმატებით განხორციელდა');

    await dropLegacyCollections(mongoose.connection.db);

    const hashedAuth = await Promise.all(
      rawAuthRecords.map(async (item) => ({
        ...item,
        password: await bcrypt.hash(item.password, 10)
      }))
    );

    await Promise.all([
      User.deleteMany({}),
      Project.deleteMany({}),
      Auth.deleteMany({})
    ]);

    const [createdUsers, createdProjects, createdAuth] = await Promise.all([
      User.insertMany(initialUsers),
      Project.insertMany(initialProjects),
      Auth.insertMany(hashedAuth)
    ]);

    console.log(`Users ქოლექშენში ჩაიწერა: ${createdUsers.length} დოკუმენტი`);
    console.log(`Projects ქოლექშენში ჩაიწერა: ${createdProjects.length} დოკუმენტი`);
    console.log(`Auth ქოლექშენში ჩაიწერა (ბკრიპტ ჰეშირებით): ${createdAuth.length} დოკუმენტი`);
  } catch (error) {
    console.error('ბაზის შევსების შეცდომა:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
