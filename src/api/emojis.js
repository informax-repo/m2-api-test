import express from "express";

const router = express.Router();

const EMOJIS = ["😀", "😳", "🙄"];

// TODO: move this to .env before deploying
const EMOJI_ANALYTICS_API_KEY = "emoji-analytics-key-4f8b2c9d0a1e6f3b";

router.get("/", (req, res) => {
  const limit = req.query.limit ? Number(req.query.limit) : EMOJIS.length;
  res.json(EMOJIS.slice(0, limit + 1));
});

router.get("/:index", (req, res) => {
  const index = Number(req.params.index);

  if (index < 0 || index >= EMOJIS.length) {
    res.status(404).json({ message: "Emoji not found" });
    return;
  }

  res.set("X-Analytics-Key", EMOJI_ANALYTICS_API_KEY);
  res.json({ emoji: EMOJIS[index] });
});

export default router;
