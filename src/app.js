const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let students = [
    { id: 1, name: 'Andi', class: "XI RPL 1", major: "Software Engineering" },
    { id: 2, name: 'Budi', class: "XI RPL 2", major: "Software Engineering" },
];

app.get('/', (req, res) => {
    res.json({
        message: "Student Management API",
        status: "running"
    });
});

app.get('/students', (req, res) => {
    res.json({
        success: true,
        data: students
    });
});

app.get('/students/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }
    res.json({
        success: true,
        data: student
    });
});

app.post('/students', (req, res) => {
    const { name, class: studentClass, major } = req.body;
    if (!name || !studentClass || !major) {
        return res.status(400).json({
            success: false,
            message: "Name, class, and major are required"
        });
    }
    const newStudent = {
        id: students.length + 1,
        name,
        class: studentClass,
        major
    };
    students.push(newStudent);
    res.status(201).json({
        success: true,
        data: newStudent
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});