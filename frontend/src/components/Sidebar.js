import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Server,
  Database,
  ShieldAlert,
  ThermometerSun,
  GitBranch,
  Bot,
  Repeat,
  FileKey,
  Truck,
  RotateCcw
} from "lucide-react";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    "sidebar-item d-flex align-items-center gap-2 " +
    (isActive ? "active" : "");

  return (
    <div className="sidebar vh-100 p-3 border-end">
      <h6 className="text-uppercase text-muted small mb-2">Main</h6>
      <NavLink to="/" className={linkClass} end>
        <LayoutDashboard size={18} />
        <span>Dashboard</span>
      </NavLink>

      <h6 className="text-uppercase text-muted small mt-4 mb-2">Modules</h6>

      <NavLink to="/application-dashboard" className={linkClass}>
        <LayoutDashboard size={18} />
        <span>Application Dashboard</span>
      </NavLink>

      <NavLink to="/app-master" className={linkClass}>
        <Server size={18} />
        <span>App/Server/DB Master</span>
      </NavLink>

      <NavLink to="/heatmap" className={linkClass}>
        <ThermometerSun size={18} />
        <span>Heat Map</span>
      </NavLink>

      <NavLink to="/sid-scm" className={linkClass}>
        <GitBranch size={18} />
        <span>SID-SCM</span>
      </NavLink>

      <NavLink to="/hsoa" className={linkClass}>
        <ShieldAlert size={18} />
        <span>HSoA</span>
      </NavLink>

      <NavLink to="/automation" className={linkClass}>
        <Repeat size={18} />
        <span>Automation Library</span>
      </NavLink>

      <NavLink to="/ssl" className={linkClass}>
        <FileKey size={18} />
        <span>SSL Certificates</span>
      </NavLink>

      <NavLink to="/dr" className={linkClass}>
        <Truck size={18} />
        <span>Disaster Recovery</span>
      </NavLink>

      <NavLink to="/rotation" className={linkClass}>
        <RotateCcw size={18} />
        <span>Rotation Plan</span>
      </NavLink>

      <NavLink to="/chatbot" className={linkClass}>
        <Bot size={18} />
        <span>Chat Bot</span>
      </NavLink>
    </div>
  );
}
