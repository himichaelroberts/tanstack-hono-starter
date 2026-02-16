import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL || "";

// Database is opt-in — server starts without Postgres when DATABASE_URL is not set
export const sql = connectionString
  ? postgres(connectionString, { max: 1 })
  : null;

export const db = sql ? drizzle(sql, { schema }) : null;
