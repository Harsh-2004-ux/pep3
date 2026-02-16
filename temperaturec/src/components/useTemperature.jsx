import { useState, useEffect } from "react";

const useTemperature = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  useEffect(() => {
    if (celsius !== "") {
      setFahrenheit(((celsius * 9) / 5 + 32).toFixed(2));
    }
  }, [celsius]);

  useEffect(() => {
    if (fahrenheit !== "") {
      setCelsius((((fahrenheit - 32) * 5) / 9).toFixed(2));
    }
  }, [fahrenheit]);

  return { celsius, fahrenheit, setCelsius, setFahrenheit };
};

export default useTemperature;
