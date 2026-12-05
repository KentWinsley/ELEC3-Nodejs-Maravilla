
// Name: Kent Winsley R. Maravilla | Section: IV-BSIT-C
// Activity: N6 – Middleware and API Testing | Date: December 5, 2026

const express = require('express');
const app = express();

// Sample student records stored in an array.
let students = [
    { id: 1, name: 'Kent Winsley', course: 'BSIT' },
    { id: 2, name: 'Kevin Vila', course: 'BSIT' },
    { id: 3, name: 'Mark Tol', course: 'BSIT' }
];

// Middleware 1: logs each request's method, URL, and date/time.
function logger(req, res, next) {
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
}

// Middleware 2: sets the JSON response header for API responses.
function jsonHeader(req, res, next) {
    res.setHeader('Content-Type', 'application/json');
    next();
}

// Register middleware to run before the route handlers.
app.use(logger);
app.use(jsonHeader);
app.use(express.json());

// GET: retrieves and displays all student records.
app.get('/api/students', (req, res) => res.json(students));

// GET: finds and displays a student using their ID.
app.get('/api/students/:id', (req, res) => {
    const student = students.find(item => item.id === Number(req.params.id));
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
});

// POST: adds a new student using the submitted JSON data.
app.post('/api/students', (req, res) => {
    const { name, course } = req.body;
    if (!name || !course) return res.status(400).json({ message: 'Name and course are required' });
    const student = { id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1, name, course };
    students.push(student);
    res.status(201).json(student);
});

// PUT: finds a student by ID and updates their information.
app.put('/api/students/:id', (req, res) => {
    const student = students.find(item => item.id === Number(req.params.id));
    if (!student) return res.status(404).json({ message: 'Student not found' });
    if (req.body.name) student.name = req.body.name;
    if (req.body.course) student.course = req.body.course;
    res.json(student);
});

// DELETE: finds and removes a student using their ID.
app.delete('/api/students/:id', (req, res) => {
    const index = students.findIndex(item => item.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Student not found' });
    const removed = students.splice(index, 1)[0];
    res.json({ message: 'Student deleted', student: removed });
});

// Starts the API server on port 8002.
app.listen(8002, () => console.log('Middleware API running at http://localhost:8002'));
