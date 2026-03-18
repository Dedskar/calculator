import React from "react";

function Modal({ isOpen, onClose, result }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Natija</h2>
        <p>{result}</p>
        <button onClick={onClose}>Yopish</button>
      </div>
    </div>
  );
}

export default Modal;