require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dns = require("dns");
const urlParser = require("url");

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use("/public", express.static(`${process.cwd()}/public`));

// Routes
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/views/index.html");
});

app.get("/api/hello", (req, res) => {
  res.json({ greeting: "hello API" });
});

// In-memory DB
const urlDatabase = {};
let counter = 1;

// POST /api/shorturl
app.post("/api/shorturl", (req, res) => {
  const inputUrl = req.body.url;
  if (!inputUrl) {
    return res.status(400).json({ error: "No URL provided" });
  }

  const hostname = urlParser.parse(inputUrl).hostname;

  dns.lookup(hostname, (err) => {
    if (err) {
      console.log("Invalid hostname:", hostname);
      return res.json({ error: "invalid URL" });
    }

    const short = counter++;
    urlDatabase[short] = inputUrl;

    console.log(`Shortened: ${inputUrl} => ${short}`);
    res.json({
      original_url: inputUrl,
      short_url: short,
    });
  });
});

// GET /api/shorturl/:short
app.get("/api/shorturl/:short", (req, res) => {
  const short = req.params.short;
  const originalUrl = urlDatabase[short];

  if (originalUrl) {
    res.redirect(originalUrl);
  } else {
    res.json({ error: "No short URL found for given input" });
  }
});

// Start server
app.listen(port, "0.0.0.0", () => {
  console.log(`Listening on port ${port}`);
});
