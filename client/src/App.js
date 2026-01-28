import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const API =process.env.REACT_APP_API_URL || "http://localhost:4000";

export default function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });
  const [editId, setEditId] = useState(null);

  // ==========================
  // READ
  // ==========================
  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    const res = await axios.get(API);
    setPeople(res.data);
  };

  // ==========================
  // CREATE
  // ==========================
  const addPerson = async () => {
    if (!form.name || !form.age) {
      alert("Enter name and age");
      return;
    }
    const res = await axios.post(API, {
      name: form.name,
      age: Number(form.age)
    });
    setPeople([...people, res.data]);
    setForm({ name: "", age: "" });
  };

  // ==========================
  // START EDIT
  // ==========================
  const startEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, age: p.age });
  };

  // ==========================
  // UPDATE
  // ==========================
  const updatePerson = async () => {
    const res = await axios.put(`${API}/${editId}`, form);
    setPeople(people.map(p => p._id === editId ? res.data : p));
    cancelEdit();
  };

  // ==========================
  // DELETE
  // ==========================
  const deletePerson = async (id) => {
    if (!window.confirm("Delete this person?")) return;
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ name: "", age: "" });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 500 }}>
      <div className="card shadow">
        <div className="card-body">
          <h4 className="card-title text-center mb-3">
            People CRUD
          </h4>

          <input
            className="form-control mb-2"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Age"
            value={form.age}
            onChange={e => setForm({ ...form, age: e.target.value })}
          />

          {editId ? (
            <div className="d-flex gap-2">
              <button
                className="btn btn-warning w-100"
                onClick={updatePerson}
              >
                Update
              </button>
              <button
                className="btn btn-secondary w-100"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary w-100"
              onClick={addPerson}
            >
              Add Person
            </button>
          )}
        </div>
      </div>

      <div className="card mt-4 shadow">
        <ul className="list-group list-group-flush">
          {people.length === 0 && (
            <li className="list-group-item text-center text-muted">
              No people found
            </li>
          )}

          {people.map(p => (
            <li
              key={p._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{p.name}</strong>
                <div className="text-muted small">
                  Age: {p.age}
                </div>
              </div>

              <div>
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={() => startEdit(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deletePerson(p._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
