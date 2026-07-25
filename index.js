import express from "express";

const app = express();
const PORT = 3000;

const tasks = [
  {
    id: 1,
    title: "title1",
    done: true,
  },
  {
    id: 2,
    title: "title2",
    done: false,
  },
  {
    id: 3,
    title: "title3",
    done: true,
  },
];

app.get("/", (req, res) => {
  res.status(200).json({
    name: "TODO API",
    version: "1.0",
    endpoints: ["/tasks", "/tasks/:id"],
  });
});

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const task = tasks.find((task) => task.id === id);
    if(!task){
      throw new Error(`Task ${id} not found`);
    }
    res.status(200).json(task);
  } catch(error) {
    res.status(404).json({ message: error.message });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log("Server is running");
});
