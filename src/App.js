// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [convertFrom, setConvertFrom] = useState("USD");
  const [convertTo, setConvertTo] = useState("EUR");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChangeFrom(value) {
    if (value === convertTo) return;
    setConvertFrom(value)
  }
  function handleChangeTo(value) {
    if (value === convertFrom) return;
    setConvertTo(value);
  }
  useEffect(() => {
    const controller = new AbortController();
    async function convertCurrency() {
      try {
        setIsLoading(true);
        if (!input) setOutput("");
        const res = await fetch(`https://api.frankfurter.app/latest?amount=${input}&from=${convertFrom}&to=${convertTo}`, { signal: controller.signal });
        if (!res.ok) throw new Error("fetch error");
        const data = await res.json();
        const { [convertTo]: newAmount } = data.rates;
        setOutput(newAmount);
      }
      catch (err) {
        console.log(err);
      }
      finally {
        setIsLoading(false);
      }
    }
    convertCurrency();
    return () => { controller.abort() }

  }, [convertFrom, convertTo, input])

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <select
        value={convertFrom}
        onChange={(e) => handleChangeFrom(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={convertTo}
        onChange={(e) => handleChangeTo(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      {isLoading && <p>Loading...</p>}
      {!isLoading && output && <p>{Number(output).toFixed(2)} {convertTo}</p>}
    </div>
  )
}