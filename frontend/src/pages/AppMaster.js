import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api/app-master";

export default function AppMaster() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit] = useState(10);

  /* ---------------- LOAD DATA ---------------- */
  const load = async () => {
    const res = await fetch(
      `${API}?search=${search}&skip=${page * limit}&limit=${limit}`
    );
    const j = await res.json();
    setData(j);
  };

  useEffect(() => {
    load();
  }, [search, page]);

  /* ---------------- DELETE ---------------- */
  const remove = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    load();
  };

  /* ---------------- EXPORT EXCEL ---------------- */
  const exportExcel = () => {
    const csv = [
      Object.keys(data[0] || {}).join(","),
      ...data.map(r => Object.values(r).join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "applications.csv";
    link.click();
  };

  return (
    <div className="card shadow-sm p-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between mb-3">
        <h4>Application Master</h4>

        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="Search..."
            style={{ width: 220 }}
            value={search}
            onChange={e => {
              setPage(0);
              setSearch(e.target.value);
            }}
          />

          <button className="btn btn-success" onClick={exportExcel}>
            Export Excel
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">

          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Band</th>
              <th>Active</th>
              <th>Deploy Date</th>
              <th style={{ width: 150 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map(r => (
              <tr key={r.Application_ID}>
                <td>{r.Application_ID}</td>
                <td>{r.Application_Name}</td>
                <td>{r.Metal_Band}</td>
                <td>{r.Active}</td>
                <td>
                  {r.App_Deploy_date
                    ? r.App_Deploy_date.substring(0, 10)
                    : ""}
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() =>
                      alert("Edit modal coming next step 😉")
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => remove(r.Application_ID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No records
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      <div className="d-flex justify-content-end gap-2 mt-3">
        <button
          className="btn btn-outline-secondary"
          disabled={page === 0}
          onClick={() => setPage(p => p - 1)}
        >
          Prev
        </button>

        <button
          className="btn btn-outline-secondary"
          disabled={data.length < limit}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>

    </div>
  );
}
