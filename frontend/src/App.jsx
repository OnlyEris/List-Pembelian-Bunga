import { useState, useEffect } from "react";
import FormPembelian from "./components/FormPembelian.jsx";
import TablePembelian from "./components/TablePembelian.jsx";
import { getData, createData, updateData, deleteData } from "./api";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState(null);

  const loadData = () => {
    getData().then((res) => setData(res));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (form) => {
    if (editData) {
      await updateData(editData.id, form);
    } else {
      await createData(form);
    }

    setEditData(null);
    loadData();
  };

  const handleDelete = (id) => {
    deleteData(id).then(loadData);
  };

  return (
    <div className="container">
      <h1>Pembelian Bunga</h1>

      <FormPembelian onSubmit={handleSubmit} dataEdit={editData} />

      <TablePembelian 
        data={data}
        onEdit={(item) => setEditData(item)}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
