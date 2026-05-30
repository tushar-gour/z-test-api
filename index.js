import express from "express";

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (_, res) => {
  res.json({
    status: "success",
    platform: "Zytheran",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (_, res) => {
  res.status(200).json({
    healthy: true,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
