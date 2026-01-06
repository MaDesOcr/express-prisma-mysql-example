// src/app.js
const express = require("express");
const ideaRoutes = require("./routes/ideaRoutes");

const app = express();

app.use(express.json());

// Route de base
app.get("/", (req, res) => {
  res.json({
    message: "Express + Prisma + MySQL example",
    ideas: "/ideas"
  });
});

// Routes pour les idées
app.use("/ideas", ideaRoutes);

// Middleware d'erreur générique
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
