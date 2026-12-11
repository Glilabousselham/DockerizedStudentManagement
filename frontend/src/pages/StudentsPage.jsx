import React, { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import StudentModal from "../components/StudentModal";
import DeleteModal from "../components/DeleteModal";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, graduated: 0, by_major: [] });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);
      const query = params.toString() ? `?${params.toString()}` : "";

      const [studentsData, statsData] = await Promise.all([
        apiRequest(`/students/${query}`),
        apiRequest("/students/stats/"),
      ]);
      setStudents(Array.isArray(studentsData) ? studentsData : studentsData.results || []);
      setStats(statsData);
    } catch (err) {
      setError(err.message || "Erreur lors du chargement des étudiants");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchData]);

  const handleSaveStudent = async (formData) => {
    if (editingStudent) {
      await apiRequest(`/students/${editingStudent.id}/`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
    } else {
      await apiRequest("/students/", {
        method: "POST",
        body: JSON.stringify(formData),
      });
    }
    await fetchData();
  };

  const handleDeleteStudent = async (id) => {
    await apiRequest(`/students/${id}/`, { method: "DELETE" });
    await fetchData();
  };

  return (
    <main className="container">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Total Étudiants</div>
          <div className="metric-value">{stats.total}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Actifs</div>
          <div className="metric-value metric-active">{stats.active}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Diplômés</div>
          <div className="metric-value metric-graduated">{stats.graduated}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Filières</div>
          <div className="metric-value">{stats.by_major?.length || 0}</div>
        </div>
      </div>

      <div className="toolbar">
        <div className="filters">
          <input
            type="search"
            className="search-input"
            placeholder="Rechercher par nom, CNE, email ou filière..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Tous les statuts</option>
            <option value="ACTIVE">Actif</option>
            <option value="GRADUATED">Diplômé</option>
          </select>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingStudent(null);
            setModalOpen(true);
          }}
        >
          + Ajouter un étudiant
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-card">
        {loading ? (
          <div className="empty-state">Chargement des étudiants...</div>
        ) : students.length === 0 ? (
          <div className="empty-state">Aucun étudiant trouvé.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>CNE</th>
                  <th>Nom complet</th>
                  <th>Email</th>
                  <th>Filière</th>
                  <th>Date d'inscription</th>
                  <th>Statut</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <code>{s.cne}</code>
                    </td>
                    <td>
                      <div className="student-cell">
                        <div className="student-avatar">
                          {`${s.first_name?.[0] || ""}${s.last_name?.[0] || ""}`.toUpperCase()}
                        </div>
                        <span className="font-medium">
                          {s.first_name} {s.last_name}
                        </span>
                      </div>
                    </td>
                    <td>{s.email}</td>
                    <td>{s.major}</td>
                    <td>{s.enrollment_date}</td>
                    <td>
                      <span className={`status-badge ${s.status === "ACTIVE" ? "status-active" : "status-graduated"}`}>
                        {s.status === "ACTIVE" ? "Actif" : "Diplômé"}
                      </span>
                    </td>
                    <td className="actions-col">
                      <div className="actions-group">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setEditingStudent(s);
                            setModalOpen(true);
                          }}
                        >
                          Modifier
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeletingStudent(s)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <StudentModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveStudent}
        student={editingStudent}
      />

      <DeleteModal
        student={deletingStudent}
        onClose={() => setDeletingStudent(null)}
        onConfirm={handleDeleteStudent}
      />
    </main>
  );
}
