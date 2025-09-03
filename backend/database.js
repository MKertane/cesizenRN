const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const config = require('./config');

class Database {
  constructor() {
    this.db = null;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const dbPath = path.resolve(config.DB_PATH);
      this.db = new sqlite3.Database(dbPath, (err) => {
        if (err) return reject(err);
        // PRAGMA for better integrity
        this.db.serialize(() => {
          this.db.run('PRAGMA foreign_keys = ON;');
          this.db.run('PRAGMA journal_mode = WAL;');
        });
        this.ensureSchema().then(resolve).catch(reject);
      });
    });
  }

  ensureSchema() {
    const users = `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );`;

    const resets = `CREATE TABLE IF NOT EXISTS password_resets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );`;

    return new Promise((resolve, reject) => {
      this.db.serialize(() => {
        this.db.run(users, (e1) => {
          if (e1) return reject(e1);
          this.db.run(resets, (e2) => {
            if (e2) return reject(e2);
            resolve();
          });
        });
      });
    });
  }

  get() { return this.db; }
}

module.exports = new Database();
