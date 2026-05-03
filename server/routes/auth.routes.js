import express from "express";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";

const router = express.Router();

router.post("/login", (req, res) => {
  const { username } = req.body;

  const token = jwt.sign({ username }, ENV.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({ token });
});

export default router;