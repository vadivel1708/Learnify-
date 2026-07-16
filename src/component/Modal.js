import React from 'react';

const Modal = ({ title, children, onClose, actions }) => {
  return (
    <div className="modal-overlay">
      <div className="modal" role="dialog" aria-modal="true">
        <header className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </header>

        <div className="modal-body">{children}</div>

        {actions && actions.length > 0 && (
          <footer className="modal-actions">
            {actions.map((action, i) => (
              <button
                key={i}
                className={action.variant === 'primary' ? 'btn-primary' : 'btn-secondary'}
                onClick={action.onClick}
              >
                {action.label}
              </button>
            ))}
          </footer>
        )}
      </div>
    </div>
  );
};

export default Modal;
