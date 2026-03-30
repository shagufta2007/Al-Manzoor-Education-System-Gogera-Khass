import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "al-manzoor-secret-key-2024";

// Initialize SQLite Database
const db = new Database("school.db");

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  );

  CREATE TABLE IF NOT EXISTS admissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentName TEXT,
    fatherName TEXT,
    dateOfBirth TEXT,
    gender TEXT,
    previousSchool TEXT,
    gradeApplyingFor TEXT,
    contactNumber TEXT,
    address TEXT,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    subject TEXT,
    message TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    category TEXT,
    image TEXT,
    date TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed Admin if not exists
const adminCount = db.prepare("SELECT count(*) as count FROM admins").get() as { count: number };
if (adminCount.count === 0) {
  const hashedPassword = bcrypt.hashSync("admin123", 10);
  db.prepare("INSERT INTO admins (email, password) VALUES (?, ?)").run("admin@almanzoor.edu.pk", hashedPassword);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Middleware to protect admin routes
  const authenticateAdmin = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.admin = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: 'Invalid token' });
    }
  };

  // --- PUBLIC API ROUTES ---

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Al-Manzoor Education System API is running" });
  });

  // Submit Admission Form
  app.post("/api/admissions", (req, res) => {
    const { studentName, fatherName, dateOfBirth, gender, previousSchool, gradeApplyingFor, contactNumber, address } = req.body;
    try {
      const info = db.prepare(`
        INSERT INTO admissions (studentName, fatherName, dateOfBirth, gender, previousSchool, gradeApplyingFor, contactNumber, address)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(studentName, fatherName, dateOfBirth, gender, previousSchool, gradeApplyingFor, contactNumber, address);
      res.status(201).json({ message: 'Admission application submitted successfully', id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ message: 'Error submitting admission' });
    }
  });

  // Submit Contact Message
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    try {
      db.prepare(`
        INSERT INTO messages (name, email, subject, message)
        VALUES (?, ?, ?, ?)
      `).run(name, email, subject, message);
      res.status(201).json({ message: 'Message sent successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error sending message' });
    }
  });

  // Get Public News
  app.get("/api/news", (req, res) => {
    const news = db.prepare("SELECT * FROM news ORDER BY date DESC").all();
    res.json(news);
  });

  // --- ADMIN AUTH ROUTES ---

  app.post("/api/admin/login", async (req, res) => {
    const { email, password } = req.body;
    const admin = db.prepare("SELECT * FROM admins WHERE email = ?").get(email) as any;
    
    if (admin && bcrypt.compareSync(password, admin.password)) {
      const token = jwt.sign({ email: admin.email, id: admin.id }, JWT_SECRET, { expiresIn: '24h' });
      return res.json({ token, message: 'Login successful' });
    }
    res.status(401).json({ message: 'Invalid credentials' });
  });

  // --- PROTECTED ADMIN ROUTES ---

  app.get("/api/admin/admissions", authenticateAdmin, (req, res) => {
    const admissions = db.prepare("SELECT * FROM admissions ORDER BY createdAt DESC").all();
    res.json(admissions);
  });

  app.patch("/api/admin/admissions/:id", authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE admissions SET status = ? WHERE id = ?").run(status, id);
      const updated = db.prepare("SELECT * FROM admissions WHERE id = ?").get(id);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: 'Error updating admission' });
    }
  });

  app.get("/api/admin/messages", authenticateAdmin, (req, res) => {
    const messages = db.prepare("SELECT * FROM messages ORDER BY createdAt DESC").all();
    res.json(messages);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
