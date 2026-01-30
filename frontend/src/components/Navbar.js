import React from "react";
import ThemeToggle from "./ThemeToggle";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light shadow-sm border-bottom sticky-top">
      <div className="container-fluid">

        <button
          className="btn btn-outline-secondary d-lg-none me-2"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sidebarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="navbar-brand-circle"></div>
          <div>
            <div>Application Dashboard</div>
            <small className="text-muted">Common UI Base</small>
          </div>
        </Link>

        {/* ✅ NEW Dashboard Nav Link */}
        <div className="ms-3">
          <Link className="nav-link fw-semibold" to="/application-dashboard">
            Applications
          </Link>
        </div>

        {/* Search */}
        <form className="d-none d-md-flex mx-auto" role="search">
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search modules, apps, servers..."
          />
          <button className="btn btn-outline-secondary" type="submit">
            Search
          </button>
        </form>

        <ThemeToggle />

        {/* User */}
        <div className="dropdown">
          <button
            className="btn btn-light d-flex align-items-center gap-2"
            id="userMenuBtn"
            data-bs-toggle="dropdown"
          >
            <span className="navbar-avatar">P</span>
            <span>Priya</span>
          </button>

          <ul className="dropdown-menu dropdown-menu-end">
            <li><a className="dropdown-item" href="#">Profile</a></li>
            <li><a className="dropdown-item" href="#">Settings</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item text-danger" href="#">Logout</a></li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
