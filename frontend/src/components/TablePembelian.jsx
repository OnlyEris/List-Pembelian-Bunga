export default function TablePembelian({ data, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Jenis</th>
            <th>Total</th>
            <th>Harga</th>
            <th style={{ textAlign: "center" }}>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d) => (
            <tr key={d.id}>
              <td>{d.nama}</td>
              <td>{d.jenis}</td>
              <td>{d.total}</td>
              <td>Rp {Number(d.harga).toLocaleString()}</td>

              <td>
                <div className="action-buttons" style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                  <button
                    className="btn-action btn-edit"
                    onClick={() => onEdit(d)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-action btn-delete"
                    onClick={() => onDelete(d.id)}
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .table-container {
          width: 100%;
          overflow-x: auto;
        }

        .table {
          width: 100%;
          border-collapse: collapse;
        }

        .table th,
        .table td {
          padding: 10px 14px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }

        .table-striped tbody tr:nth-child(odd) {
          background: #fafafa;
        }

        .btn-action {
          padding: 6px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-size: 14px;
        }

        .btn-edit {
          background: #3498db;
          color: white;
        }

        .btn-delete {
          background: #e74c3c;
          color: white;
        }

        .btn-action:hover {
          opacity: 0.85;
        }
      `}</style>
    </div>
  );
}
