import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import ical from "node-ical";
import axios from "axios";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("bookings.db");

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const JWT_SECRET = getRequiredEnv("JWT_SECRET");
const ADMIN_PASSWORD = getRequiredEnv("ADMIN_PASSWORD");
const ALLOWED_BOOKING_STATUSES = new Set(["pending", "confirmed", "rejected", "cancelled"]);

function sendServerError(res: express.Response, message: string, error: unknown) {
  console.error(message, error);
  return res.status(500).json({ error: message });
}

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    checkIn TEXT NOT NULL,
    checkOut TEXT NOT NULL,
    roomType TEXT NOT NULL,
    roomNumber TEXT,
    guests INTEGER NOT NULL,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sync_feeds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    roomType TEXT NOT NULL,
    roomNumber TEXT,
    platformName TEXT NOT NULL,
    url TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS external_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    roomType TEXT NOT NULL,
    roomNumber TEXT,
    checkIn TEXT NOT NULL,
    checkOut TEXT NOT NULL,
    platformName TEXT NOT NULL,
    summary TEXT,
    uid TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

const ROOM_LIST = [
  // Parter
  { type: 'Standard', name: 'Camera 1 (Parter)', id: '1', floor: 'Parter' },
  { type: 'Standard', name: 'Camera 2 (Parter)', id: '2', floor: 'Parter' },
  { type: 'Duplex', name: 'Duplex (Parter)', id: 'D1', floor: 'Parter' },
  // Etaj 1
  { type: 'Standard', name: 'Camera 3 (Etaj 1)', id: '3', floor: 'Etaj 1' },
  { type: 'Standard', name: 'Camera 4 (Etaj 1)', id: '4', floor: 'Etaj 1' },
  { type: 'Standard', name: 'Camera 5 (Etaj 1)', id: '5', floor: 'Etaj 1' },
  { type: 'Standard', name: 'Camera 6 (Etaj 1)', id: '6', floor: 'Etaj 1' },
  // Etaj 2
  { type: 'Standard', name: 'Camera 7 (Etaj 2)', id: '7', floor: 'Etaj 2' },
  { type: 'Standard', name: 'Camera 8 (Etaj 2)', id: '8', floor: 'Etaj 2' },
  { type: 'Standard', name: 'Camera 9 (Etaj 2)', id: '9', floor: 'Etaj 2' },
  { type: 'Standard', name: 'Camera 10 (Etaj 2)', id: '10', floor: 'Etaj 2' },
  // Etaj 3
  { type: 'Apartment', name: 'Apartament 1 (Etaj 3)', id: 'A1', floor: 'Etaj 3' },
  { type: 'Apartment', name: 'Apartament 2 (Etaj 3)', id: 'A2', floor: 'Etaj 3' },
];

async function syncExternalFeeds() {
  const feeds = db.prepare("SELECT * FROM sync_feeds").all() as any[];
  console.log(`Starting sync for ${feeds.length} feeds...`);

  for (const feed of feeds) {
    try {
      const response = await axios.get(feed.url);
      const data = ical.parseICS(response.data);

      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          const ev = data[k];
          if (ev.type === 'VEVENT') {
            const checkIn = new Date(ev.start as Date).toISOString().split('T')[0];
            const checkOut = new Date(ev.end as Date).toISOString().split('T')[0];
            const uid = ev.uid;
            const summary = ev.summary;

            db.prepare(`
              INSERT OR REPLACE INTO external_bookings (roomType, roomNumber, checkIn, checkOut, platformName, summary, uid)
              VALUES (?, ?, ?, ?, ?, ?, ?)
            `).run(feed.roomType, feed.roomNumber, checkIn, checkOut, feed.platformName, summary, uid);
          }
        }
      }
      console.log(`Synced feed: ${feed.platformName} for ${feed.roomNumber || feed.roomType}`);
    } catch (error) {
      console.error(`Error syncing feed ${feed.url}:`, error);
    }
  }
  
  db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)").run('last_sync', new Date().toISOString());
}

// Initial sync
syncExternalFeeds();
// Sync every 30 minutes
setInterval(syncExternalFeeds, 30 * 60 * 1000);

// Auth Middleware
const authenticateAdmin = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Routes
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (typeof password !== "string") {
      return res.status(400).json({ error: "Password is required" });
    }
    if (password === ADMIN_PASSWORD) {
      const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "24h" });
      res.json({ token });
    } else {
      res.status(401).json({ error: "Parolă incorectă" });
    }
  });

  // API Routes
  app.get("/api/rooms", (req, res) => {
    res.json(ROOM_LIST);
  });

  app.get("/api/availability", (req, res) => {
    const { checkIn, checkOut } = req.query;
    if (!checkIn || !checkOut) return res.status(400).json({ error: "Missing dates" });

    try {
      const occupiedLocal = db.prepare(`
        SELECT roomNumber FROM bookings 
        WHERE status != 'cancelled'
        AND (
          (checkIn <= ? AND checkOut > ?) OR
          (checkIn < ? AND checkOut >= ?) OR
          (? <= checkIn AND ? > checkIn)
        )
      `).all(checkIn, checkIn, checkOut, checkOut, checkIn, checkOut) as any[];

      const occupiedExternal = db.prepare(`
        SELECT roomNumber FROM external_bookings 
        WHERE (
          (checkIn <= ? AND checkOut > ?) OR
          (checkIn < ? AND checkOut >= ?) OR
          (? <= checkIn AND ? > checkIn)
        )
      `).all(checkIn, checkIn, checkOut, checkOut, checkIn, checkOut) as any[];

      const occupiedIds = new Set([
        ...occupiedLocal.map(b => b.roomNumber),
        ...occupiedExternal.map(b => b.roomNumber)
      ]);

      const availability = ROOM_LIST.map(room => ({
        ...room,
        available: !occupiedIds.has(room.id)
      }));

      res.json(availability);
    } catch (error) {
      return sendServerError(res, "Failed to check availability", error);
    }
  });

  app.post("/api/bookings", (req, res) => {
    const { name, email, phone, checkIn, checkOut, roomType, roomNumber, guests } = req.body;
    if (!name || !email || !phone || !checkIn || !checkOut || !roomType || !roomNumber || !guests) {
      return res.status(400).json({ error: "Missing required booking fields" });
    }
    
    // Check for collisions
    const localCollision = db.prepare(`
      SELECT * FROM bookings 
      WHERE roomType = ? 
      AND (roomNumber = ? OR roomNumber IS NULL)
      AND status != 'cancelled'
      AND (
        (checkIn <= ? AND checkOut > ?) OR
        (checkIn < ? AND checkOut >= ?) OR
        (? <= checkIn AND ? > checkIn)
      )
    `).get(roomType, roomNumber, checkIn, checkIn, checkOut, checkOut, checkIn, checkOut);

    const externalCollision = db.prepare(`
      SELECT * FROM external_bookings 
      WHERE roomType = ? 
      AND (roomNumber = ? OR roomNumber IS NULL)
      AND (
        (checkIn <= ? AND checkOut > ?) OR
        (checkIn < ? AND checkOut >= ?) OR
        (? <= checkIn AND ? > checkIn)
      )
    `).get(roomType, roomNumber, checkIn, checkIn, checkOut, checkOut, checkIn, checkOut);

    if (localCollision || externalCollision) {
      return res.status(400).json({ error: "Perioada selectată este deja rezervată pentru această cameră." });
    }

    try {
      const stmt = db.prepare(`
        INSERT INTO bookings (name, email, phone, checkIn, checkOut, roomType, roomNumber, guests)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const info = stmt.run(name, email, phone, checkIn, checkOut, roomType, roomNumber, guests);
      res.status(201).json({ id: info.lastInsertRowid, message: "Booking created successfully" });
    } catch (error) {
      return sendServerError(res, "Failed to create booking", error);
    }
  });

  app.get("/api/bookings", authenticateAdmin, (req, res) => {
    try {
      const bookings = db.prepare("SELECT * FROM bookings ORDER BY createdAt DESC").all();
      const external = db.prepare("SELECT * FROM external_bookings ORDER BY checkIn DESC").all();
      const lastSync = db.prepare("SELECT value FROM settings WHERE key = 'last_sync'").get() as any;
      res.json({ local: bookings, external, lastSync: lastSync?.value });
    } catch (error) {
      return sendServerError(res, "Failed to fetch bookings", error);
    }
  });

  app.get("/api/sync/feeds", authenticateAdmin, (req, res) => {
    try {
      const feeds = db.prepare("SELECT * FROM sync_feeds").all();
      res.json(feeds);
    } catch (error) {
      return sendServerError(res, "Failed to fetch feeds", error);
    }
  });

  app.post("/api/sync/feeds", authenticateAdmin, (req, res) => {
    const { roomType, roomNumber, platformName, url } = req.body;
    try {
      db.prepare("INSERT INTO sync_feeds (roomType, roomNumber, platformName, url) VALUES (?, ?, ?, ?)").run(roomType, roomNumber, platformName, url);
      res.status(201).json({ message: "Feed added" });
      syncExternalFeeds(); // Trigger sync
    } catch (error) {
      return sendServerError(res, "Failed to add feed", error);
    }
  });

  app.delete("/api/sync/feeds/:id", authenticateAdmin, (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM sync_feeds WHERE id = ?").run(id);
      res.json({ message: "Feed deleted" });
    } catch (error) {
      return sendServerError(res, "Failed to delete feed", error);
    }
  });

  app.post("/api/sync/trigger", authenticateAdmin, async (req, res) => {
    try {
      await syncExternalFeeds();
      res.json({ message: "Sync completed" });
    } catch (error) {
      return sendServerError(res, "Sync failed", error);
    }
  });

  app.patch("/api/bookings/:id", authenticateAdmin, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    if (!ALLOWED_BOOKING_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid booking status" });
    }
    try {
      db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
      res.json({ message: "Booking updated" });
    } catch (error) {
      return sendServerError(res, "Failed to update booking", error);
    }
  });

  app.delete("/api/bookings/:id", authenticateAdmin, (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
      res.json({ message: "Booking deleted" });
    } catch (error) {
      return sendServerError(res, "Failed to delete booking", error);
    }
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
