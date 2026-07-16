import express from "express";
import { getMatches } from "../controllers/matchController.js";

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    success: true,
    message: "Arena Sports API is working"
  });
});

router.get("/matches", getMatches);

export default router;
