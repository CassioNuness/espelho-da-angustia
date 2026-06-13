function ChoiceButton({ texto, onClick }) {
  return (
    <button
      className="choice-button"
      onClick={onClick}
    >
      {texto}
    </button>
  );
}

export default ChoiceButton;