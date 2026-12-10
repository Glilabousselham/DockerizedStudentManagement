import React, { useEffect, useState } from "react";

const INITIAL_FORM = {
  first_name: "",
  last_name: "",
  cne: "",
  email: "",
  major: "",
  enrollment_date: new Date().toISOString().slice(0, 10),
  status: "ACTIVE",
};

export default function StudentModal({ isOpen, onClose, onSave, student }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (student) {
      setForm({
        first_name: student.first_name || "",
        last_name: student.last_name || "",
        cne: student.cne || "",
        email: student.email || "",
        major: student.major || "",
        enrollment_date: student.enrollment_date || new Date().toISOString().slice(0, 10),
        status: student.status || "ACTIVE",
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setError("");
  }, [student, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err.message || "Impossible d'enregistrer l'étudiant");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{student ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="first_name">Prénom</label>
              <input
                id="first_name"
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="last_name">Nom</label>
              <input
                id="last_name"
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cne">CNE</label>
              <input
                id="cne"
                name="cne"
                value={form.cne}
                onChange={handleChange}
                placeholder="ex: R130456789"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="major">Filière</label>
              <input
                id="major"
                name="major"
                value={form.major}
                onChange={handleChange}
                placeholder="ex: Cloud Computing"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="enrollment_date">Date d'inscription</label>
              <input
                id="enrollment_date"
                name="enrollment_date"
                type="date"
                value={form.enrollment_date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="status">Statut</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="ACTIVE">Actif</option>
              <option value="GRADUATED">Diplômé</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Enregistrement..." : student ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
