// src/routes/ideaRoutes.js
const express = require("express");
const router = express.Router();
const ideaController = require("../controllers/ideaController");

// GET /ideas
router.get("/", ideaController.listIdeas);

// GET /ideas/:id
router.get("/:id", ideaController.getIdea);

// POST /ideas
router.post("/", ideaController.createIdea);

// PUT /ideas/:id
router.put("/:id", ideaController.updateIdea);

// DELETE /ideas/:id
router.delete("/:id", ideaController.deleteIdea);

module.exports = router;
