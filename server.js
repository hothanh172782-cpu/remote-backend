const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "SUPER_SECRET_KEY_CHANGE_LATER";


const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "remote-backend",
    message: "Backend đang chạy"
  });
});

app.get("/ai/health", (req, res) => {
  res.json({
    status: "ok",
    engine: "ai-studio"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});



app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (email !== "test@test.com" || password !== "123456") {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "login success",
    token,
  });
});
app.get("/profile", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "No token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({
      email: decoded.email,
      role: "user",
    });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});







