require('dotenv').config();
const mongoose = require('mongoose');

const User = require('./models/User');
const Project = require('./models/Project');
const Skill = require('./models/Skill');

const initialUsers = require('./data/userData').map(({ id, ...rest }) => rest);
const initialProjects = require('./data/projectsData').map(({ id, ...rest }) => rest);
const initialSkills = require('./data/skillsData').map(({ id, ...rest }) => rest);

async function seedDatabase() {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.error('შეცდომა: MONGO_URI არ არის მითითებული .env ფაილში');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: 'Portfolio' });
    console.log('MongoDB Portfolio ბაზასთან დაკავშირება წარმატებით განხორციელდა');

    await Promise.all([
      User.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({})
    ]);

    const [createdUsers, createdProjects, createdSkills] = await Promise.all([
      User.insertMany(initialUsers),
      Project.insertMany(initialProjects),
      Skill.insertMany(initialSkills)
    ]);

    console.log(`ჩაიწერა ${createdUsers.length} მომხმარებელი`);
    console.log(`ჩაიწერა ${createdProjects.length} პროექტი`);
    console.log(`ჩაიწერა ${createdSkills.length} უნარი`);
  } catch (error) {
    console.error('ბაზის შევსების შეცდომა:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
