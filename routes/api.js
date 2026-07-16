
import express from "express";

const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    success: true,
    message: "Arena Sports API is working"
  });
});

export default router;
