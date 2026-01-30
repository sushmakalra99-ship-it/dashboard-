import React, { useEffect, useState } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import { TextField } from "@mui/material";

export default function ApplicationDashboard() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const loadData = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/applications", {
      params: {
        search,
        page: page + 1,
        pageSize,
      },
    });

    setRows(res.data);
  };

  useEffect(() => {
    loadData();
  }, [search, page, pageSize]);

  const columns = [
    { field: "Application_ID", headerName: "ID", width: 90 },
    { field: "Application_Name", headerName: "Name", width: 200 },
    { field: "Active", width: 100 },
    { field: "Metal_Band", width: 150 },
    { field: "Tower", width: 120 },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Application Dashboard</h2>

      <TextField
        label="Search Application"
        size="small"
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <div style={{ height: 600 }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(r) => r.Application_ID}
          pagination
          paginationMode="server"
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>
    </div>
  );
}
