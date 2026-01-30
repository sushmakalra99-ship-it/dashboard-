import React from "react";
import { Link } from "react-router-dom";

const map = {
  "/": "Dashboard",
  "/app-master": "App/Server/DB Master",
  "/application-dashboard": "Application Dashboard"
};


export default function Breadcrumbs({ pathname }) {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = [{ path: "/", label: map["/"] }];
  let acc = "";
  parts.forEach(p => {
    acc += `/${p}`;
    crumbs.push({ path: acc, label: map[acc] || p });
  });
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {crumbs.map((c, i) => (
          <li key={i} className={`breadcrumb-item ${i === crumbs.length - 1 ? 'active' : ''}`}>
            {i === crumbs.length - 1 ? c.label : <Link to={c.path}>{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
