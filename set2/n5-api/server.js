// Name: Kent Winsley R. Maravilla
// Section: IV-BSIT-C
// Activity: N5 - REST-style API
// Date: December 4, 2026

const express = require('express');
const app = express();

// Allow the server to read JSON request bodies.
app.use(express.json());

// Initial student records stored in an array.
let students = [
    { id: 1, name: 'Kent Winsley', course: 'BSIT' },
    { id: 2, name: 'Kevin Vila', course: 'BSIT' },
    { id: 3, name: 'Mark Tol', course: 'BSIT' }
];

// GET: Return all students.
app.get('/api/students', (req, res) => {
    res.json(students);
});

// GET: Find and return one student using their ID.
app.get('/api/students/:id', (req, res) => {
    const student = students.find(
        item => item.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
});

// POST: Add a new student using the JSON request body.
app.post('/api/students', (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: 'Name and course are required'
        });
    }

    const student = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        course
    };

    students.push(student);

    res.status(201).json(student);
});

// PUT: Update an existing student's information.
app.put('/api/students/:id', (req, res) => {
    const student = students.find(
        item => item.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    if (req.body.name) {
        student.name = req.body.name;
    }

    if (req.body.course) {
        student.course = req.body.course;
    }

    res.json(student);
});

// DELETE: Remove a student using their ID.
app.delete('/api/students/:id', (req, res) => {
    const index = students.findIndex(
        item => item.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const removed = students.splice(index, 1)[0];

    res.json({
        message: 'Student deleted',
        student: removed
    });
});

// Start the API server.
app.listen(8001, () => {
    console.log('Kent Winsley R. Maravilla - IV-BSIT-C');
    console.log('Students API running at http://localhost:8001');
});
