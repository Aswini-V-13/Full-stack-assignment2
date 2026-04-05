const express = require('express');

const app = express();
const PORT = 3000;

// ✅ Middleware
app.use(express.json());
app.use(express.static('public'));

// 📊 Fake Database
let students = [];

// ⏳ Simulate async DB delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


// ➕ CREATE (Add Student)
app.post('/students', async (req, res) => {
    try {
        await delay(500);

        const { name, age } = req.body;

        if (!name || !age) {
            return res.status(400).json({ message: "Name and Age required" });
        }

        const newStudent = {
            id: students.length + 1,
            name,
            age
        };

        students.push(newStudent);

        res.status(201).json({
            message: "Student added successfully",
            data: newStudent
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error adding student" });
    }
});


// 📥 READ (Get All Students)
app.get('/students', async (req, res) => {
    try {
        await delay(500);

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({ message: "Error fetching students" });
    }
});


// ✏️ UPDATE Student
app.put('/students/:id', async (req, res) => {
    try {
        await delay(500);

        const id = parseInt(req.params.id);
        const { name, age } = req.body;

        const student = students.find(s => s.id === id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        student.name = name;
        student.age = age;

        res.json({
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: "Error updating student" });
    }
});


// ❌ DELETE Student
app.delete('/students/:id', async (req, res) => {
    try {
        await delay(500);

        const id = parseInt(req.params.id);

        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Student not found" });
        }

        students.splice(index, 1);

        res.json({ message: "Student deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error deleting student" });
    }
});


// 🏠 Home Route (optional)
app.get('/', (req, res) => {
    res.send("🎓 Student API is running...");
});


// 🚀 Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});