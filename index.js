import express from "express";

const app = express();
const PORT = 3000;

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

app.listen(PORT, () => {
  console.log("Server is running");
});
