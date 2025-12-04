const API = "http://localhost:5000/api/pembelian";

export const getData = () => fetch(API).then(res => res.json());

export const createData = (data) =>
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const updateData = (id, data) =>
  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deleteData = (id) =>
  fetch(`${API}/${id}`, {
    method: "DELETE"
  });
