import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// FIX: Hardcoded CORS configuration
app.use(cors({
  origin: [
    'https://task-flow-client-sooty.vercel.app',
    'http://localhost:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

// Handle preflight requests
app.options('*', cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Serve static client if present (optional single-deploy)
const publicPath = path.join(__dirname, "public");
app.use(express.static(publicPath));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  try {
    res.sendFile(path.join(publicPath, "index.html"));
  } catch {
    res.status(404).json({ message: "Not found" });
  }
});

// Start
async function start() {
  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}
start();