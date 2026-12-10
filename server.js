require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const User = require('./models/User');
const Project = require('./models/Project');
const Auth = require('./models/Auth');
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

const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  'https://ggnbyzx.github.io'
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || /^http:\/\/localhost:\d+$/.test(origin)) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());

// მოთხოვნების ლოგერი (Middleware)
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Express.js + MongoDB Portfolio Backend API - Auth, Projects, Users (CRUD)',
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
      auth: {
        GET: '/api/auth (ან /auth)',
        GET_BY_ID: '/api/auth/:id',
        POST: '/api/auth',
        REGISTER: '/api/auth/register',
        LOGIN: '/api/auth/login',
        PUT: '/api/auth/:id',
        PATCH: '/api/auth/:id',
        DELETE: '/api/auth/:id'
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

// 1. მომხმარებლების CRUD რესურსი (Users ქოლექშენი)
app.use(
  ['/api/users', '/users'],
  createCrudRouter(User, {
    resourceName: 'მომხმარებელი',
    requiredPutFields: ['firstName', 'lastName', 'age', 'position'],
    buildFilter: (query) => {
      const filter = {};
      if (query.position) {
        filter.position = new RegExp(`^${escapeRegex(query.position)}$`, 'i');
      }
      if (query.name) {
        const regex = new RegExp(escapeRegex(query.name), 'i');
        filter.$or = [{ firstName: regex }, { lastName: regex }];
      }
      return filter;
    }
  })
);

// 2. პროექტების CRUD რესურსი (Projects ქოლექშენი)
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

// 3. Auth-ის დამატებითი register / login და სრული CRUD (Auth ქოლექშენი)
app.post(['/api/auth/register', '/auth/register'], async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB ბაზასთან კავშირი არ არის დამყარებული.'
      });
    }

    const { username, email, password, role } = req.body || {};
    const created = await Auth.create({ username, email, password, role });
    res.status(201).json({
      success: true,
      message: 'რეგისტრაცია წარმატებით დასრულდა',
      data: created
    });
  } catch (error) {
    handleDbError(res, error, 'რეგისტრაციის შეცდომა');
  }
});

app.post(['/api/auth/login', '/auth/login'], async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB ბაზასთან კავშირი არ არის დამყარებული.'
      });
    }

    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'ელ-ფოსტა და პაროლი სავალდებულოა'
      });
    }

    const account = await Auth.findOne({ email: String(email).toLowerCase().trim() });
    if (!account || account.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'არასწორი ელ-ფოსტა ან პაროლი'
      });
    }

    res.status(200).json({
      success: true,
      message: 'ავტორიზაცია წარმატებულია',
      data: {
        id: account._id,
        username: account.username,
        email: account.email,
        role: account.role
      }
    });
  } catch (error) {
    handleDbError(res, error, 'ავტორიზაციის შეცდომა');
  }
});

app.use(
  ['/api/auth', '/auth'],
  createCrudRouter(Auth, {
    resourceName: 'Auth ჩანაწერი',
    requiredPutFields: ['email', 'password'],
    buildFilter: (query) => {
      const filter = {};
      if (query.email) {
        filter.email = new RegExp(escapeRegex(query.email), 'i');
      }
      if (query.role) {
        filter.role = new RegExp(`^${escapeRegex(query.role)}$`, 'i');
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
    availableRoutes: ['/', '/api/users', '/api/projects', '/api/auth']
  });
});

app.listen(port, () => {
  console.log(`Express სერვერი წარმატებით გაეშვა პორტზე ${port}`);
  console.log(`- Users CRUD:    http://localhost:${port}/api/users`);
  console.log(`- Projects CRUD: http://localhost:${port}/api/projects`);
  console.log(`- Auth CRUD:     http://localhost:${port}/api/auth`);
});
