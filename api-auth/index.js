import cors from "cors";
import express from "express";
import { DATA_URLS, loadFromGitHubRaw } from "./config.js";

const app = express();
const PORT = 4001;

app.use(cors());
app.use(express.json());

// Кэш пользователей при старте сервера
let USERS_CACHE = null;

async function loadUsers() {
  if (USERS_CACHE) return USERS_CACHE;

  try {
    USERS_CACHE = await loadFromGitHubRaw(DATA_URLS.users, 'users');
    console.log(`[api-auth] Loaded ${USERS_CACHE.length} users from GitHub Raw`);
  } catch (err) {
    console.error('[api-auth] Failed to load users:', err.message);
    USERS_CACHE = [];
  }

  return USERS_CACHE;
}

// Инициализация при старте
loadUsers();

// Выдача mock-токена
app.post("/api/auth/token", async (req, res) => {
  try {
    const users = await loadUsers();
    const { email } = req.body;
    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }
    const token = `mock-token-${user.id}-${Date.now()}`;
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to load users" });
  }
});

// Проверка токена и получение профиля
app.get("/api/auth/profile", async (req, res) => {
  try {
    const users = await loadUsers();
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }
    const token = authHeader.slice(7);
    const userId = parseInt(token.replace("mock-token-", "").split("-")[0], 10);
    const user = users.find((u) => u.id === userId);
    if (!user) {
      return res.status(401).json({ error: "Invalid token" });
    }
    res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to load users" });
  }
});

// Health check
app.get("/health", (_req, res) =>
  res.json({ service: "api-auth", status: "ok" }),
);

app.listen(PORT, () => {
  console.log(`[api-auth] running on http://localhost:${PORT}`);
});
