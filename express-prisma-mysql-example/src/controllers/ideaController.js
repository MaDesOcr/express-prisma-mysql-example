// src/controllers/ideaController.js
const prisma = require("../prismaClient");

exports.listIdeas = async (req, res, next) => {
  try {
    const ideas = await prisma.idea.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(ideas);
  } catch (err) {
    next(err);
  }
};

exports.getIdea = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const idea = await prisma.idea.findUnique({ where: { id } });
    if (!idea) {
      return res.status(404).json({ error: "Idea not found" });
    }
    res.json(idea);
  } catch (err) {
    next(err);
  }
};

exports.createIdea = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ error: "Title is required" });
    }

    const idea = await prisma.idea.create({
      data: {
        title: title.trim(),
        description: description || null
      }
    });

    res.status(201).json(idea);
  } catch (err) {
    next(err);
  }
};

exports.updateIdea = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, description } = req.body;

    const existing = await prisma.idea.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Idea not found" });
    }

    if (title != null) {
      if (typeof title !== "string" || title.trim().length === 0) {
        return res.status(400).json({ error: "Title cannot be empty" });
      }
    }

    const idea = await prisma.idea.update({
      where: { id },
      data: {
        title: title != null ? title.trim() : existing.title,
        description: description !== undefined ? description : existing.description
      }
    });

    res.json(idea);
  } catch (err) {
    next(err);
  }
};

exports.deleteIdea = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.idea.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Idea not found" });
    }

    await prisma.idea.delete({ where: { id } });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
