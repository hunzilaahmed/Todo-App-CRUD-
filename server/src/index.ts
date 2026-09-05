import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "./db";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/todos", async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(todos);
  } catch (error) {
    console.error("GET /api/todos error:", error);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

app.post("/api/todos", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const newTodo = await prisma.todo.create({
      data: {
        title: title.trim(),
        description: description ? description.trim() : null,
      },
    });

    res.status(201).json(newTodo);
  } catch (error) {
    console.error("POST /api/todos error:", error);
    res.status(500).json({ error: "Failed to create todo" });
  }
});

app.get("/api/todos/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid todo ID" });
    }

    const todo = await prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(todo);
  } catch (error) {
    console.error("GET /api/todos/:id error:", error);
    res.status(500).json({ error: "Failed to fetch todo" });
  }
});

app.put("/api/todos/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid todo ID" });
    }

    const { title, description, completed } = req.body;

    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description: description ? description.trim() : null }),
        ...(completed !== undefined && { completed: Boolean(completed) }),
      },
    });

    res.json(updatedTodo);
  } catch (error) {
    console.error("PUT /api/todos/:id error:", error);
    res.status(500).json({ error: "Failed to update todo" });
  }
});

app.delete("/api/todos/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid todo ID" });
    }

    await prisma.todo.delete({
      where: { id },
    });

    res.json({ message: "Todo deleted successfully", id });
  } catch (error) {
    console.error("DELETE /api/todos/:id error:", error);
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});