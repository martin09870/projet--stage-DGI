import React, { useEffect } from "react";

export default function ConfirmLogoutModal({ onConfirm, onCancel }) {

  // Bloque le scroll de l’arrière-plan
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="modal-overlay">
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
      >
        <h3 id="logout-title">Se déconnecter ?</h3>

        <p>
          Êtes-vous sûr de vouloir vous déconnecter de votre compte ?
        </p>

        <div className="modal-actions">
          <button
            className="btn-cancel"
            onClick={onCancel}
          >
            Annuler
          </button>

          <button
            className="btn-danger"
            onClick={onConfirm}
          >
            Oui
          </button>
        </div>
      </div>
    </div>
  );
}