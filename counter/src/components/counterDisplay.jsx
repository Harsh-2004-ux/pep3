const CounterDisplay = ({ text, remaining }) => {
  return (
    <div>
      <p>Total Characters: {text.length}</p>
      <p>Remaining: {remaining}</p>
      {remaining <= 10 && (
        <p style={{ color: "red" }}>Warning: Character limit nearly reached!</p>
      )}
    </div>
  );
};

export default CounterDisplay;
