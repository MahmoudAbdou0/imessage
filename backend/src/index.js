import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "imessage-backend" });
});

app.get("/api/me", requireAuth(), (req, res) => {
  res.json({
    ok: true,
    userId: req.auth.userId,
    sessionId: req.auth.sessionId,
  });
});

app.get("/api/protected", requireAuth(), (req, res) => {
  res.json({
    ok: true,
    message: "This route is protected by Clerk.",
    userId: req.auth.userId,
  });
});

app.listen(PORT, () => console.log("Server is up and running on port:", PORT));
