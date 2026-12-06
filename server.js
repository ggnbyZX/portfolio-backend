require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./models/User');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const { createCrudRouter, handleDbError } = require('./routes/crudRouter');

const app = express();
const port = process.env.PORT || 5000;
const mongoURI = process.env.MONGO_URI;

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// MongoDB ბაზასთან დაკავშირება
if (mongoURI) {
  mongoose
    .connect(mongoURI, { dbName: 'Portfolio' })
    .then(() => {
      console.log('MongoDB Portfolio ბაზასთან დაკავშირება წარმატებით განხორციელდა');
    })
    .catch((err) => {
      console.error('MongoDB-სთან დაკავშირების შეცდომა:', err.message);
    });
} else {
  console.warn('შენიშვნა: MONGO_URI არ არის მითითებული .env ფაილში');
}

app.use(cors());
app.use(express.json());

// მოთხოვნების ლოგერი (Middleware)
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Express.js + MongoDB Portfolio Backend API - სრული CRUD ოპერაციები',
    databaseConnected: mongoose.connection.readyState === 1,
    endpoints: {
      users: {
        GET: '/api/users (ან /users)',
        GET_BY_ID: '/api/users/:id',
        POST: '/api/users',
        PUT: '/api/users/:id',
        PATCH: '/api/users/:id',
        DELETE: '/api/users/:id'
      },
      projects: {
        GET: '/api/projects (ან /projects)',
        GET_BY_ID: '/api/projects/:id',
        POST: '/api/projects',
        PUT: '/api/projects/:id',
        PATCH: '/api/projects/:id',
        DELETE: '/api/projects/:id'
      },
      skills: {
        GET: '/api/skills (ან /skills)',
        GET_BY_ID: '/api/skills/:id',
        POST: '/api/skills',
        PUT: '/api/skills/:id',
        PATCH: '/api/skills/:id',
        DELETE: '/api/skills/:id'
      }
    }
  });
});

// ძირითადი მომხმარებლის სწრაფი წაკითხვა
app.get(['/api/user', '/user'], async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB ბაზასთან კავშირი არ არის დამყარებული. შეამოწმეთ MONGO_URI .env ფაილში.'
      });
    }

    const user = await User.findOne().sort({ createdAt: 1 });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'მომხმარებელი ბაზაში ვერ მოიძებნა'
      });
    }

    res.status(200).json(user);
  } catch (error) {
    handleDbError(res, error, 'მომხმარებლის წამოღების შეცდომა');
  }
});

// 1. მომხმარებლების CRUD რესურსი (Users)
app.use(
  ['/api/users', '/users'],
  createCrudRouter(User, {
    resourceName: 'მომხმარებელი',
    requiredPutFields: ['name', 'age', 'position'],
    buildFilter: (query) => {
      const filter = {};
      if (query.position) {
        filter.position = new RegExp(`^${escapeRegex(query.position)}$`, 'i');
      }
      if (query.name) {
        filter.name = new RegExp(escapeRegex(query.name), 'i');
      }
      return filter;
    }
  })
);

// 2. პროექტების CRUD რესურსი (Projects)
app.use(
  ['/api/projects', '/projects'],
  createCrudRouter(Project, {
    resourceName: 'პროექტი',
    requiredPutFields: ['title', 'description'],
    buildFilter: (query) => {
      const filter = {};
      if (query.category) {
        filter.category = new RegExp(`^${escapeRegex(query.category)}$`, 'i');
      }
      if (query.search) {
        const regex = new RegExp(escapeRegex(query.search), 'i');
        filter.$or = [{ title: regex }, { description: regex }, { technologies: regex }];
      }
      return filter;
    }
  })
);

// 3. უნარების CRUD რესურსი (Skills)
app.use(
  ['/api/skills', '/skills'],
  createCrudRouter(Skill, {
    resourceName: 'უნარი',
    requiredPutFields: ['name', 'level'],
    buildFilter: (query) => {
      const filter = {};
      if (query.category) {
        filter.category = new RegExp(`^${escapeRegex(query.category)}$`, 'i');
      }
      if (query.level) {
        filter.level = new RegExp(`^${escapeRegex(query.level)}$`, 'i');
      }
      return filter;
    }
  })
);

// 404 გზა
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: '404 Not Found',
    message: `მისამართი ${req.originalUrl} ვერ მოიძებნა`,
    availableRoutes: ['/', '/api/users', '/api/projects', '/api/skills']
  });
});

app.listen(port, () => {
  console.log(`Express სერვერი წარმატებით გაეშვა პორტზე ${port}`);
  console.log(`- Users CRUD:    http://localhost:${port}/api/users`);
  console.log(`- Projects CRUD: http://localhost:${port}/api/projects`);
  console.log(`- Skills CRUD:   http://localhost:${port}/api/skills`);
});
