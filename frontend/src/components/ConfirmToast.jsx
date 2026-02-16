import React from 'react';

export default function ConfirmToast({
  message = 'Êtes-vous sûr ?',
  onConfirm,
  closeToast,
  confirmText = 'Confirmer',
  cancelText = 'Annuler'
}) {
  return (
    <div style={{ minWidth: '220px' }}>
      <p style={{ marginBottom: '12px' }}>{message}</p>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button
          onClick={closeToast}
          style={{
            padding: '6px 12px',
            background: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {cancelText}
        </button>

        <button
          onClick={() => {
            onConfirm();
            closeToast();
          }}
          style={{
            padding: '6px 12px',
            background: '#d9534f',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {confirmText}
        </button>
      </div>
    </div>
  );
}