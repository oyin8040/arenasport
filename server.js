import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", apiRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    app: "Arena Sports Backend",
    status: "Running"
  });
});

// Health Check
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Arena Sports Backend running on port ${PORT}`);
});
