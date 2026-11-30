require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

let Contact;
try {
  const contactSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    createdAt: { type: Date, default: Date.now }
  });
  Contact = mongoose.model("Contact", contactSchema);
} catch (error) {
  console.error("Could not initialize contact model:", error.message);
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "not connected" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please complete all fields." });
    }
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) return res.status(400).json({ error: "Please enter a valid email address." });
    if (!Contact || mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "Contact storage is not configured yet. Please email me directly instead." });
    }
    await Contact.create({ name, email, message });
    res.status(201).json({ message: "Thanks! Your message has been received." });
  } catch (error) {
    console.error("Contact form error:", error.message);
    res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("Connected to MongoDB.");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
    }
  } else {
    console.log("MONGODB_URI not set. Website will run; contact storage is disabled.");
  }
  app.listen(PORT, "0.0.0.0", () => console.log(`Portfolio running on port ${PORT}`));
}
start();
