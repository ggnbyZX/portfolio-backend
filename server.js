require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('./models/User');
const Project = require('./models/Project');
const Auth = require('./models/Auth');
const { authMiddleware, JWT_SECRET } = require('./middleware/auth');
const { createCrudRouter, handleDbError } = require('./routes/crudRouter');

const app = express();
const port = process.env.PORT || 5000;
const mongoURI = process.env.MONGO_URI;

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function signAuthToken(account) {
  return jwt.sign(
    {
      id: account._id,
      username: account.username || '',
      email: account.email,
      role: account.role
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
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
    message: 'Express.js + MongoDB Portfolio Backend API - Auth (JWT), Projects, Users',
    databaseConnected: mongoose.connection.readyState === 1,
    endpoints: {
      auth: {
        REGISTER: 'POST /api/auth/register',
        LOGIN: 'POST /api/auth/login',
        ME: 'GET /api/auth/me (Protected JWT)'
      },
      users: {
        INFO: 'GET, POST, PUT, PATCH, DELETE /api/users (Protected JWT)'
      },
      projects: {
        INFO: 'GET, POST, PUT, PATCH, DELETE /api/projects (Protected JWT)'
      }
    }
  });
});

// ==========================================
// რეგისტრაცია და ავტორიზაცია (JWT + Bcrypt)
// ==========================================
app.post(['/api/auth/register', '/auth/register'], async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB ბაზასთან კავშირი არ არის დამყარებული.'
      });
    }

    const { username, email, password, role } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'იმეილი და პაროლი სავალდებულოა'
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან'
      });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existingUser = await Auth.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'მომხმარებელი ამ ელ-ფოსტით უკვე არსებობს'
      });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    const created = await Auth.create({
      username: username ? String(username).trim() : undefined,
      email: normalizedEmail,
      password: hashedPassword,
      ...(role && { role })
    });

    const token = signAuthToken(created);

    res.status(201).json({
      success: true,
      message: 'რეგისტრაცია წარმატებით განხორციელდა',
      token,
      user: {
        id: created._id,
        username: created.username || '',
        email: created.email,
        role: created.role
      }
    });
  } catch (error) {
    handleDbError(res, error, 'სერვერის შეცდომა რეგისტრაციისას');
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
    if (!account) {
      return res.status(401).json({
        success: false,
        message: 'არასწორი ელ-ფოსტა ან პაროლი'
      });
    }

    const isPasswordValid = await bcrypt.compare(String(password), account.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'არასწორი ელ-ფოსტა ან პაროლი'
      });
    }

    const token = signAuthToken(account);

    res.status(200).json({
      success: true,
      message: 'ავტორიზაცია წარმატებით განხორციელდა',
      token,
      user: {
        id: account._id,
        username: account.username || '',
        email: account.email,
        role: account.role
      }
    });
  } catch (error) {
    handleDbError(res, error, 'სერვერის შეცდომა ავტორიზაციისას');
  }
});

app.get(['/api/auth/me', '/auth/me'], authMiddleware, async (req, res) => {
  try {
    const account = await Auth.findById(req.user.id).select('-password');
    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'მომხმარებელი ვერ მოიძებნა'
      });
    }
    res.status(200).json({
      success: true,
      user: {
        id: account._id,
        username: account.username || '',
        email: account.email,
        role: account.role
      }
    });
  } catch (error) {
    handleDbError(res, error, 'პროფილის წამოღების შეცდომა');
  }
});

// Auth CRUD (დაცულია JWT ტოკენით)
app.use(
  ['/api/auth', '/auth'],
  createCrudRouter(Auth, {
    resourceName: 'Auth ჩანაწერი',
    requiredPutFields: ['email', 'password'],
    middleware: [authMiddleware],
    select: '-password',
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

// ძირითადი მომხმარებლის სწრაფი წაკითხვა (დაცულია JWT ტოკენით)
app.get(['/api/user', '/user'], authMiddleware, async (req, res) => {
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

// 1. მომხმარებლების CRUD რესურსი (Users ქოლექშენი — დაცულია JWT ტოკენით)
app.use(
  ['/api/users', '/users'],
  createCrudRouter(User, {
    resourceName: 'მომხმარებელი',
    requiredPutFields: ['firstName', 'lastName', 'age', 'position'],
    middleware: [authMiddleware],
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

// 2. პროექტების CRUD რესურსი (Projects ქოლექშენი — დაცულია JWT ტოკენით)
app.use(
  ['/api/projects', '/projects'],
  createCrudRouter(Project, {
    resourceName: 'პროექტი',
    requiredPutFields: ['title', 'description'],
    middleware: [authMiddleware],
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

// 404 გზა
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: '404 Not Found',
    message: `მისამართი ${req.originalUrl} ვერ მოიძებნა`,
    availableRoutes: ['/', '/api/auth/register', '/api/auth/login', '/api/users', '/api/projects']
  });
});

app.listen(port, () => {
  console.log(`Express სერვერი წარმატებით გაეშვა პორტზე ${port}`);
  console.log(`- Auth Register: POST http://localhost:${port}/api/auth/register`);
  console.log(`- Auth Login:    POST http://localhost:${port}/api/auth/login`);
  console.log(`- Users CRUD:    http://localhost:${port}/api/users (JWT Protected)`);
  console.log(`- Projects CRUD: http://localhost:${port}/api/projects (JWT Protected)`);
});
