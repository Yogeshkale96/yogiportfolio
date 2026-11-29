import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB, syncDB, dbTarget } from "./db.js";
import authRoutes from "./routes/auth.js";
import inquiryRoutes from "./routes/inquiries.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

const dbState = { connected: false, error: null };

// CORS - allow frontend
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use(morgan("dev"));

// Serve admin dashboard (static HTML fallback)
app.use("/admin-panel", express.static(path.join(__dirname, "public")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Portfolio backend is running",
    port: PORT,
    database: dbState.connected ? "connected" : "disconnected",
    databaseError: dbState.error,
    databaseTarget: `${dbTarget.host}:${dbTarget.port}/${dbTarget.database}`,
  });
});

// Block DB-backed routes until the database is ready
app.use(["/api/auth", "/api/contact", "/api/inquiries"], (req, res, next) => {
  if (!dbState.connected) {
    return res.status(503).json({ error: "Database not available, please try again shortly" });
  }
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", inquiryRoutes);
app.use("/api/inquiries", inquiryRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

/* =====================================================
   STARTUP - simple status output
===================================================== */

async function connectWithRetry() {
  try {
    await connectDB();
    dbState.connected = true;
    dbState.error = null;
    console.log("Database connected");
  } catch (err) {
    dbState.connected = false;
    dbState.error = err.code || err.message;
    console.log(`Database not connected (${dbState.error}), retrying in 10s...`);
    setTimeout(connectWithRetry, 10000);
    return;
  }

  try {
    await syncDB();
    console.log("Sequelize synchronized");
  } catch (err) {
    console.log(`Sequelize not synchronized (${err.message})`);
  }
}

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Database target: ${dbTarget.host}:${dbTarget.port}/${dbTarget.database}`);
  connectWithRetry();
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Set a different PORT env variable.`);
  } else {
    console.error("Server error:", err);
  }
  process.exit(1);
});
