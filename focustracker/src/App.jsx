import { useState, useRef, useEffect } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);
  const inputRef = useRef(null);
  const previousMessage = useRef("");

  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleChange = (e) => {
    previousMessage.current = e.target.value;
  };

  const saveMessage = () => {
    if (previousMessage.current.trim() !== "") {
      setMessages([...messages, previousMessage.current]);
      previousMessage.current = "";
      inputRef.current.value = "";
    }
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    console.log("Messages Updated:", messages);
  }, [messages]);

  return (
    <div>
      <h2>Focus Tracker</h2>

      <input
        ref={inputRef}
        type="text"
        onFocus={handleFocus}
        onChange={handleChange}
      />

      <button onClick={saveMessage}>Save</button>
      <button onClick={focusInput}>Focus Input</button>

      <p>Input Focused: {focusCount} times</p>

      <h3>Message History:</h3>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
