import express from "express";
import fs from "node:fs";
import swaggerUi from "swagger-ui-express";

const app = express();
const PORT = 3000;

const openApiPath = new URL("./openapi.json", import.meta.url);
const openApiSpec = JSON.parse(fs.readFileSync(openApiPath, "utf8"));

app.use(express.json());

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
  res
    .status(200)
    .json({
      name: "TODO API",
      version: "1.0",
      endpoints: ["/tasks", "/tasks/:id"],
    });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const task = tasks.find((currentTask) => currentTask.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(200).json(task);
});

app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({ message: "'title' is required" });
  }

  const task = {
    id: tasks.length + 1,
    title: title.trim(),
    done: false,
  };

  tasks.push(task);

  return res.status(201).json({ message: "Task created", task });
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const task = tasks.find((currentTask) => currentTask.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, done } = req.body;

  if (title === undefined && done === undefined) {
    return res.status(400).json({
      message: "At least one field ('title' or 'done') is required",
    });
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ message: "'title' must be a non-empty string" });
    }

    task.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({ message: "'done' must be a boolean" });
    }

    task.done = done;
  }

  return res.status(200).json({ message: "Task changed", task });
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid task id" });
  }

  const taskIndex = tasks.findIndex((currentTask) => currentTask.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(taskIndex, 1);

  return res.status(204).send();
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.listen(PORT, () => {
  console.log("Server is running");
});
