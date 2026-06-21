import Database from "better-sqlite3";
import { schemaMigrations } from "./schema.js";

export const runMigrations = (db: Database.Database) => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS __migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const applied = db
    .prepare("SELECT name FROM __migrations")
    .all() as Array<{ name: string }>;

  const appliedNames = applied.map((row) => String(row.name));

  schemaMigrations.forEach((sql, index) => {
    const name = `migration_${index + 1}`;
    if (appliedNames.includes(name)) {
      return;
    }

    db.exec(sql);
    db.prepare("INSERT INTO __migrations (name) VALUES (?)").run(name);
  });
};
