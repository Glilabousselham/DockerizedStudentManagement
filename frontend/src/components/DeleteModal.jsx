import React, { useState } from "react";

export default function DeleteModal({ student, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  if (!student) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm(student.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Confirmer la suppression</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Fermer">
            ×
          </button>
        </div>
        <p className="modal-body-text">
          Voulez-vous supprimer l'étudiant{" "}
          <strong>
            {student.first_name} {student.last_name}
          </strong>{" "}
          (<code>{student.cne}</code>) ? Cette action est irréversible.
        </p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose} disabled={deleting}>
            Annuler
          </button>
          <button className="btn btn-danger" onClick={handleConfirm} disabled={deleting}>
            {deleting ? "Suppression..." : "Supprimer"}
          </button>
        </div>
      </div>
    </div>
  );
}
