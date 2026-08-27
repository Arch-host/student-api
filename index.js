const express = require("express");
const app = express();

app.use(express.json()); //MW to parse JSON request bodies

const students = [];

app.post("/students", (req,res) => {
    const { name, age, course } = req.body;

    const newStudent = {
        id: Date.now(),
        name,
        age,
        course, 
    };

    students.push(newStudent);

    res.status(201).json(newStudent)
});

app.get("/students", (req, res) => {
    res.json(students)
})

app.get("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id); //parseInt - fix type mismatch
    const student = students.find((t) => t.id === studentId);
    
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json(student);
});

app.put("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const { name, age, course } = req.body;
    const student = students.find((t) => t.id === studentId);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        student.name = name;
        student.age = age;
        student.course = course;
        res.json(student);
});

app.delete("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex((t) => t.id === studentId);
        if (studentIndex === -1) { //check if the student exists
            return res.status(404).json({ error: "Student not found" });
        }
        students.splice(studentIndex, 1);
        res.json({ message: "Student deleted successfully" })
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');    
});
