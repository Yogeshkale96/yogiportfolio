import mysql from "mysql2/promise";
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

function getBaseConfig() {
  const ssl =
    process.env.DB_SSL === "true"
      ? { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false" }
      : undefined;

  if (process.env.DATABASE_URL) {
    const url = new URL(process.env.DATABASE_URL);
    return {
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.replace(/^\//, "") || process.env.DB_NAME || "portfolio_inquiries",
      ssl,
      connectTimeout: 10000,
    };
  }

  return {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "portfolio_inquiries",
    ssl,
    connectTimeout: 10000,
  };
}

const config = getBaseConfig();

// Non-secret connection info for logs/diagnostics (no password)
export const dbTarget = {
  host: config.host,
  port: config.port,
  database: config.database,
  user: config.user,
};

/* =====================================================
   Sequelize instance - uses the same env config the
   raw mysql2 pool used (DATABASE_URL or DB_* vars).
===================================================== */
export const sequelize = new Sequelize(
  config.database,
  config.user,
  config.password,
  {
    host: config.host,
    port: config.port,
    dialect: "mysql",
    dialectOptions: {
      ...(config.ssl ? { ssl: config.ssl } : {}),
      connectTimeout: config.connectTimeout,
    },
    pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
    logging: false,
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_unicode_ci",
    },
  }
);

export async function connectDB() {
  // First connect without database to create it if it doesn't exist.
  // Managed MySQL hosts often pre-create the DB and deny CREATE DATABASE,
  // so a failure here is ignored and authenticate() decides connectivity.
  const { database: dbName, ...serverConfig } = getBaseConfig();
  const conn = await mysql.createConnection(serverConfig);

  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } catch {
    // pre-created DB or no permission - authenticate() below is the real check
  } finally {
    await conn.end();
  }

  await sequelize.authenticate();
}

export async function syncDB() {
  // Register models then auto-create all missing tables
  await import("./models/index.js");
  await sequelize.sync();

  // Ensure existing tables also know about the new floating-contact types
  // (whatsapp / email / phone). Safe to run repeatedly.
  try {
    await sequelize.query(`
      ALTER TABLE inquiries
      MODIFY COLUMN inquiry_type
      ENUM('project','freelance','consultation','other','whatsapp','email','phone') NOT NULL
    `);
  } catch {
    // Non-fatal: table may already have the correct definition
  }
}

export async function initDatabase() {
  await connectDB();
  await syncDB();
}
