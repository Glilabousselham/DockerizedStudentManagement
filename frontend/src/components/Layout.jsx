import React from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconLogout, IconStudents } from "./Icons";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <div className="main-area" style={{ marginLeft: 0 }}>
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="brand-badge" style={{ width: 36, height: 36, fontSize: "0.82rem" }}>
              <IconStudents />
            </div>
            <div>
              <div className="topbar-title">Student Management System</div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                Dockerized Cloud Application
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--text-secondary)" }}>
              {user?.username}
            </span>
            <span className="role-pill role-admin">Admin</span>
            <button
              className="btn btn-secondary btn-sm"
              onClick={logout}
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <IconLogout />
              <span>Déconnexion</span>
            </button>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
