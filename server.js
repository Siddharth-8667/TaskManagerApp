const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ================= ROUTES ================= */

// Get all tasks (by user, sorted newest first)
app.get("/tasks/:userId", async (req, res) => {
    const tasks = await Task.find({ userId: req.params.userId })
                            .sort({ createdAt: -1 });
    res.json(tasks);
});

// Add task
app.post("/tasks", async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
});

// Update task (edit title / toggle complete)
app.put("/tasks/:id", async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(task);
});

// Delete task
app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task Deleted" });
});

app.listen(3000, () =>
    console.log("Server running at http://localhost:3000")
);