import React, { useState } from "react";
import Calculator from "./Calculator.jsx";
import Modal from "./Modal.jsx";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState("");

  const openModal = (res) => {
    setResult(res);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="app">
      <h1>Calculator + Modal</h1>

      <Calculator openModal={openModal} />

      <Modal isOpen={isOpen} onClose={closeModal} result={result} />
    </div>
  );
}

export default App;