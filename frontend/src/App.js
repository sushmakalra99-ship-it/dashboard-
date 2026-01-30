import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import AppMaster from "./pages/AppMaster";
import ApplicationDashboard from "./pages/ApplicationDashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        <Route index element={<Dashboard />} />

        <Route path="app-master" element={<AppMaster />} />

        {/* ✅ ADD THIS */}
        <Route path="application-dashboard" element={<ApplicationDashboard />} />

      </Route>
    </Routes>
  );
}
