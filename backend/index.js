import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import Autotieto from "./models/Autotieto.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

app.get("/api/autotiedot", async (req, res) => {
  try {
    const autotiedot = await Autotieto.find({});
    res.json(autotiedot);
  } catch (error) {
    console.error("Error fetching autotiedot:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/autotiedot/:id", async (req, res) => {
  try {
    const autotieto = Autotieto.findById(req.params.id);
    res.json(autotieto);
  } catch (error) {
    console.error("Error fetching autotiedot:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/autotiedot", async (req, res) => {
  try {
    const autotieto = new Autotieto(req.body);
    const savedAutotieto = await autotieto.save();
    res.status(201).json(savedAutotieto);
  } catch (error) {
    console.error("Error saving autotieto:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.delete("/api/autotiedot/:id", async (req, res) => {
  try {
    const deletedAutotieto = await Autotieto.findByIdAndDelete(req.params.id);
    res.json(deletedAutotieto);
  } catch (error) {
    console.error("Error deleting autotieto:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
