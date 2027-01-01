import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "node:path";

export default async function carDatabaseConnection() {
  const filePath = path.join(process.cwd(), "app", "velvet_motor_club.db");
  return await open({
    filename: filePath,
    driver: sqlite3.Database,
  });
}
