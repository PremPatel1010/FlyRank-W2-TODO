import express from "express";
import morgan from "morgan";

const app = express();
const PORT = 3000;

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
    if (!task) {
      throw new Error(`Task ${id} not found`);
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

app.post("/tasks", (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      throw new Error("'title' is required in request body");
    }

    const task = {
      id: tasks.length + 1,
      title,
      done: false,
    };

    tasks.push(task);

    res.status(201).json({ task, message: "Task created" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put("/tasks/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = tasks.find((task) => task.id === id);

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
        return res.status(400).json({
          message: "'title' must be a non-empty string",
        });
      }
      task.title = title.trim();
    }

    if (done !== undefined) {
      if (typeof done !== "boolean") {
        return res.status(400).json({
          message: "'done' must be a boolean",
        });
      }
      task.done = done;
    }

    res.status(200).json({
      message: "Task changed",
      task,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.delete("/tasks/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = tasks.find((task) => task.id === id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const index = tasks.findIndex((task) => task.id === id);
    tasks.splice(index, 1);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log("Server is running");
});
