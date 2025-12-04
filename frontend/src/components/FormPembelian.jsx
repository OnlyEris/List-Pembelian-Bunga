import { useState, useEffect } from "react";

export default function FormPembelian({ onSubmit, dataEdit }) {
  const [form, setForm] = useState({
    nama: "",
    jenis: "",
    total: "",
    harga: ""
  });

  useEffect(() => {
    if (dataEdit) {
      setForm({
        nama: dataEdit.nama || "",
        jenis: dataEdit.jenis || "",
        total: dataEdit.total || "",
        harga: dataEdit.harga || ""
      });
    } else {
      setForm({ nama: "", jenis: "", total: "", harga: "" });
    }
  }, [dataEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ nama: "", jenis: "", total: "", harga: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{dataEdit ? "Edit Pembelian" : "Tambah Pembelian"}</h2>

      <input
        name="nama"
        placeholder="Nama Pembeli"
        value={form.nama}
        onChange={(e) => setForm({ ...form, nama: e.target.value })}
        required
      />

      <input
        name="jenis"
        placeholder="Jenis Bunga"
        value={form.jenis}
        onChange={(e) => setForm({ ...form, jenis: e.target.value })}
        required
      />

      <input
        name="total"
        type="number"
        placeholder="Total"
        value={form.total}
        onChange={(e) => setForm({ ...form, total: e.target.value })}
        required
        min="1"
      />

      <input
        name="harga"
        type="number"
        placeholder="Harga"
        value={form.harga}
        onChange={(e) => setForm({ ...form, harga: e.target.value })}
        required
        min="0"
      />

      <button type="submit">
        {dataEdit ? "Update" : "Tambah"}
      </button>
    </form>
  );
}
