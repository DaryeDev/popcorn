export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
  }

  return (
    <div className="modalBackdrop" onClick={handleBackdropClick}>
      <div className="modalContent">
        <button className="modalClose" aria-label="Cerrar" onClick={onClose}><ion-icon name="close"></ion-icon></button>
        {children}
      </div>
    </div>
  );
}


