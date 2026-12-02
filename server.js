import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Port 8080 is safe, non-privileged, and avoids conflict with Gitea (3000)
const PORT = 8080;
const DATA_DIR = path.join(__dirname, 'data');
const LINKS_FILE = path.join(DATA_DIR, 'links.json');

app.use(cors());
app.use(express.json());

// Request logger for diagnostics - output to console so it's visible in Portainer logs
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Ensure data directory and file exist
async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(LINKS_FILE);
    } catch {
      await fs.writeFile(LINKS_FILE, JSON.stringify({}, null, 2));
    }
  } catch (err) {
    console.error('Error ensuring data file:', err);
  }
}

// API Routes
app.get('/api/links', async (req, res) => {
  try {
    await ensureDataFile();
    const data = await fs.readFile(LINKS_FILE, 'utf-8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Failed to read links' });
  }
});

app.post('/api/links', async (req, res) => {
  try {
    const { links } = req.body;
    await ensureDataFile();
    await fs.writeFile(LINKS_FILE, JSON.stringify(links, null, 2));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save links' });
  }
});

// Serve static files from Vite build
app.use(express.static(path.join(__dirname, 'dist')));

// Express 5 catch-all
app.get('*path', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Explicit bind to 0.0.0.0 for Docker
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running internally on 0.0.0.0:${PORT}`);
  console.log(`Access externally via mapped port (e.g., 5173)`);
});
