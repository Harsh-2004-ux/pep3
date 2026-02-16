import useTemperature from "./components/useTemperature";
import TemperatureInput from "./components/TemperatureInput";

function App() {
  const { celsius, fahrenheit, setCelsius, setFahrenheit } = useTemperature();

  return (
    <div>
      <h2>Temperature Converter</h2>
      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={setCelsius}
      />
      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={setFahrenheit}
      />
    </div>
  );
}

export default App;
