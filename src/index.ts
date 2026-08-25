import express from "express";

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Express Backend berhasil berjalan!");
});

app.listen(PORT, () => {
  console.log(`Express server berjalan di http://localhost:${PORT}`);
});