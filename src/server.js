import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


app.post("/api/transform", (req, res) => {
  const { sentence } = req.body || {};

  if (typeof sentence !== "string") {
    return res.status(400).json({
      error: "Invalid input. Expecting JSON: { \"sentence\": \"...\" }"
    });
  }

  const trimmed = sentence.trim();

  if (trimmed.length === 0) {
    return res.status(400).json({
      error: "Sentence must be a non-empty string."
    });
  }

  const words = trimmed.split(/\s+/);

  const word_count = words.length;

  const uniqueLower = [];
  const seen = new Set();
  for (const w of words) {
    const lw = w.toLowerCase();
    if (!seen.has(lw)) {
      seen.add(lw);
      uniqueLower.push(lw);
    }
  }

  const reversed_sentence = words.slice().reverse().join(" ");

  return res.json({
    word_count,
    unique_words: uniqueLower,
    reversed_sentence
  });
});

app.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
