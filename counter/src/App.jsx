import useCharacterCounter from "./components/usercounter";
import CounterDisplay from "./components/counterDisplay";

function App() {
  const { text, remaining, handleChange } = useCharacterCounter(50);

  return (
    <div>
      <h2>Live Character Counter</h2>
      <textarea value={text} onChange={handleChange} />
      <CounterDisplay text={text} remaining={remaining} />
    </div>
  );
}

export default App;
