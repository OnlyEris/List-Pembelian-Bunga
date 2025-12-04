const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// Database (simulasi)
let pembelian = [];

// CREATE
app.post("/api/pembelian", (req, res) => {
  const data = { id: uuidv4(), ...req.body };
  pembelian.push(data);
  res.json({ message: "Berhasil ditambahkan", data });
});

// READ
app.get("/api/pembelian", (req, res) => {
  res.json(pembelian);
});

// UPDATE
app.put("/api/pembelian/:id", (req, res) => {
  const { id } = req.params;
  const index = pembelian.findIndex((p) => p.id === id);

  if (index === -1) return res.status(404).json({ message: "Tidak ditemukan" });

  pembelian[index] = { ...pembelian[index], ...req.body };
  res.json({ message: "Berhasil diupdate", data: pembelian[index] });
});

// DELETE
app.delete("/api/pembelian/:id", (req, res) => {
  pembelian = pembelian.filter((p) => p.id !== req.params.id);
  res.json({ message: "Berhasil dihapus" });
});

const PORT = 5000;
app.listen(PORT, () => console.log("Server berjalan di http://localhost:" + PORT));
