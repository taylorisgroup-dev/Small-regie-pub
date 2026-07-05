import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, "media-" + uniqueSuffix + ext);
  }
});
const upload = multer({ storage });

app.use("/uploads", express.static(uploadDir));

// In-memory store for the configuration with disk persistence
const configPath = path.join(process.cwd(), "config.json");

const defaultConfig = {
  playlists: [
    {
      id: "default-pl",
      name: "Playlist par défaut",
      schedule: { startTime: "", endTime: "", activeDays: [0, 1, 2, 3, 4, 5, 6] },
      items: [
        {
          id: "default-1",
          type: "image",
          url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
          duration: 10,
        },
        {
          id: "default-2",
          type: "video",
          url: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
          duration: 10,
        }
      ]
    }
  ],
  tickerText: "Bienvenue sur notre réseau d'affichage dynamique. Retrouvez ici toutes nos actualités et promotions.",
  weatherLocation: "Paris",
  adminPassword: "admin",
  mediaFit: "cover" as "contain" | "cover",
};

let config = { ...defaultConfig };

// Load config from disk if it exists
if (fs.existsSync(configPath)) {
  try {
    const fileData = fs.readFileSync(configPath, "utf-8");
    config = { ...defaultConfig, ...JSON.parse(fileData) };
  } catch (err) {
    console.error("Erreur de lecture de config.json:", err);
  }
}

// Helper to save config to disk
const saveConfigToDisk = () => {
  try {
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf-8");
  } catch (err) {
    console.error("Erreur de sauvegarde de config.json:", err);
  }
};

let clients: express.Response[] = [];

// SSE Endpoint for real-time updates
app.get("/api/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  
  // Send initial config
  res.write(`data: ${JSON.stringify(config)}\n\n`);
  
  clients.push(res);
  
  req.on("close", () => {
    clients = clients.filter(client => client !== res);
  });
});

// API Routes
app.post("/api/upload", upload.array("files"), (req, res) => {
  if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
    res.status(400).json({ error: "No files uploaded" });
    return;
  }
  const files = req.files as Express.Multer.File[];
  const uploadedFiles = files.map(file => {
    const isVideo = file.mimetype.startsWith("video/");
    return {
      type: isVideo ? "video" : "image",
      url: `/uploads/${file.filename}`
    };
  });
  res.json({ files: uploadedFiles });
});

app.get("/api/config", (req, res) => {
  res.json(config);
});

app.post("/api/config", (req, res) => {
  if (req.body && typeof req.body === 'object') {
    config = { ...config, ...req.body };
    saveConfigToDisk();
    
    // Notify all active kiosks in real time
    clients.forEach(client => {
      client.write(`data: ${JSON.stringify(config)}\n\n`);
    });
    
    res.json({ success: true });
  } else {
    res.status(400).json({ error: "Invalid payload" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
