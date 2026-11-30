const express = require('express');
const cors = require('cors');
require('dotenv').config();

let users = require('./data/userData');
let projects = require('./data/projectsData');
let skills = require('./data/skillsData');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.json({
        message: "Express.js Portfolio Backend API - სრული CRUD ოპერაციები",
        endpoints: {
            users: {
                "GET": "/api/users (ან /users)",
                "GET_BY_ID": "/api/users/:id (ან /users/:id)",
                "POST": "/api/users (ან /users)",
                "PUT": "/api/users/:id (ან /users/:id)",
                "PATCH": "/api/users/:id (ან /users/:id)",
                "DELETE": "/api/users/:id (ან /users/:id)"
            },
            projects: {
                "GET": "/api/projects (ან /projects)",
                "GET_BY_ID": "/api/projects/:id (ან /projects/:id)",
                "POST": "/api/projects (ან /projects)",
                "PUT": "/api/projects/:id (ან /projects/:id)",
                "PATCH": "/api/projects/:id (ან /projects/:id)",
                "DELETE": "/api/projects/:id (ან /projects/:id)"
            },
            skills: {
                "GET": "/api/skills (ან /skills)",
                "GET_BY_ID": "/api/skills/:id (ან /skills/:id)",
                "POST": "/api/skills (ან /skills)",
                "PUT": "/api/skills/:id (ან /skills/:id)",
                "PATCH": "/api/skills/:id (ან /skills/:id)",
                "DELETE": "/api/skills/:id (ან /skills/:id)"
            }
        }
    });
});

app.get(['/api/user', '/user'], (req, res) => {
    res.json(users[0] || {});
});

app.get(['/api/users', '/users'], (req, res) => {
    const { position, name } = req.query;
    let result = [...users];

    if (position) {
        result = result.filter(u => (u.position || '').toLowerCase() === position.toLowerCase());
    }

    if (name) {
        result = result.filter(u => u.name.toLowerCase().includes(name.toLowerCase()));
    }

    res.json(result);
});

app.get(['/api/users/:id', '/users/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
});

app.post(['/api/users', '/users'], (req, res) => {
    const { name, age, position, role, email, phone, location, bio } = req.body;

    if (!name || age === undefined || !position) {
        return res.status(400).json({ message: 'Name, age, and position are required' });
    }

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser = {
        id: newId,
        name,
        age: Number(age),
        position,
        role: role || position,
        email: email || '',
        phone: phone || '',
        location: location || 'თბილისი, საქართველო',
        bio: bio || ''
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

app.put(['/api/users/:id', '/users/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const { name, age, position, role, email, phone, location, bio } = req.body;

    if (!name || age === undefined || !position) {
        return res.status(400).json({ message: 'Name, age, and position are required' });
    }

    user.name = name;
    user.age = Number(age);
    user.position = position;
    if (role !== undefined) user.role = role;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;

    res.json(user);
});

app.patch(['/api/users/:id', '/users/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const { name, age, position, role, email, phone, location, bio } = req.body;

    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = Number(age);
    if (position !== undefined) user.position = position;
    if (role !== undefined) user.role = role;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;

    res.json(user);
});

app.delete(['/api/users/:id', '/users/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    const deletedUser = users.splice(index, 1)[0];
    res.json({ message: 'User deleted successfully', user: deletedUser });
});

app.get(['/api/projects', '/projects'], (req, res) => {
    const { category, search } = req.query;
    let result = [...projects];

    if (category) {
        result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
        const q = search.toLowerCase();
        result = result.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
    }

    res.json(result);
});

app.get(['/api/projects/:id', '/projects/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
});

app.post(['/api/projects', '/projects'], (req, res) => {
    const { title, description, category, technologies, githubUrl, liveDemoUrl } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }

    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;

    const newProject = {
        id: newId,
        title,
        description,
        category: category || 'frontend',
        technologies: technologies || '',
        githubUrl: githubUrl || '',
        liveDemoUrl: liveDemoUrl || null
    };

    projects.push(newProject);
    res.status(201).json(newProject);
});

app.put(['/api/projects/:id', '/projects/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    const { title, description, category, technologies, githubUrl, liveDemoUrl } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }

    project.title = title;
    project.description = description;
    project.category = category || project.category;
    project.technologies = technologies !== undefined ? technologies : project.technologies;
    project.githubUrl = githubUrl !== undefined ? githubUrl : project.githubUrl;
    project.liveDemoUrl = liveDemoUrl !== undefined ? liveDemoUrl : project.liveDemoUrl;

    res.json(project);
});

app.patch(['/api/projects/:id', '/projects/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    const { title, description, category, technologies, githubUrl, liveDemoUrl } = req.body;

    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (category !== undefined) project.category = category;
    if (technologies !== undefined) project.technologies = technologies;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (liveDemoUrl !== undefined) project.liveDemoUrl = liveDemoUrl;

    res.json(project);
});

app.delete(['/api/projects/:id', '/projects/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = projects.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Project not found' });
    }

    const deletedProject = projects.splice(index, 1)[0];
    res.json({ message: 'Project deleted successfully', project: deletedProject });
});

app.get(['/api/skills', '/skills'], (req, res) => {
    const { category, level } = req.query;
    let result = [...skills];

    if (category) {
        result = result.filter(s => s.category.toLowerCase() === category.toLowerCase());
    }

    if (level) {
        result = result.filter(s => s.level.toLowerCase() === level.toLowerCase());
    }

    res.json(result);
});

app.get(['/api/skills/:id', '/skills/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const skill = skills.find(s => s.id === id);

    if (!skill) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    res.json(skill);
});

app.post(['/api/skills', '/skills'], (req, res) => {
    const { name, level, percentage, category } = req.body;

    if (!name || !level) {
        return res.status(400).json({ message: 'Name and level are required' });
    }

    const newId = skills.length > 0 ? Math.max(...skills.map(s => s.id)) + 1 : 1;

    const newSkill = {
        id: newId,
        name,
        level,
        percentage: percentage !== undefined ? Number(percentage) : 75,
        category: category || 'general'
    };

    skills.push(newSkill);
    res.status(201).json(newSkill);
});

app.put(['/api/skills/:id', '/skills/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const skill = skills.find(s => s.id === id);

    if (!skill) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    const { name, level, percentage, category } = req.body;

    if (!name || !level) {
        return res.status(400).json({ message: 'Name and level are required' });
    }

    skill.name = name;
    skill.level = level;
    if (percentage !== undefined) skill.percentage = Number(percentage);
    if (category !== undefined) skill.category = category;

    res.json(skill);
});

app.patch(['/api/skills/:id', '/skills/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const skill = skills.find(s => s.id === id);

    if (!skill) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    const { name, level, percentage, category } = req.body;

    if (name !== undefined) skill.name = name;
    if (level !== undefined) skill.level = level;
    if (percentage !== undefined) skill.percentage = Number(percentage);
    if (category !== undefined) skill.category = category;

    res.json(skill);
});

app.delete(['/api/skills/:id', '/skills/:id'], (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = skills.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    const deletedSkill = skills.splice(index, 1)[0];
    res.json({ message: 'Skill deleted successfully', skill: deletedSkill });
});

app.use((req, res) => {
    res.status(404).json({
        error: "404 Not Found",
        message: `მისამართი ${req.originalUrl} ვერ მოიძებნა`,
        availableRoutes: ["/", "/api/users", "/api/projects", "/api/skills"]
    });
});

app.listen(port, () => {
    console.log(`Express სერვერი წარმატებით გაეშვა პორტზე ${port}`);
    console.log(`- Users CRUD:    http://localhost:${port}/api/users`);
    console.log(`- Projects CRUD: http://localhost:${port}/api/projects`);
    console.log(`- Skills CRUD:   http://localhost:${port}/api/skills`);
});
