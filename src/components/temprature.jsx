import React, { useState } from 'react';
export default function TemperatureConverter() {
  const [temps, setTemps] = useState({
    celsius: '',
    fahrenheit: '',
    kelvin: '',
  });

  
  const formatValue = (num) => (Number.isNaN(num) ? '' : Math.round(num * 100) / 100);

  const handleCelsiusChange = (e) => {
    const val = e.target.value;
    if (val === '' || val === '-') {
      setTemps({ celsius: val, fahrenheit: ''});
      return;
    }
    const c = parseFloat(val);
    setTemps({
      celsius: val,
      fahrenheit: formatValue((c * 9) / 5 + 32),
      kelvin: formatValue(c + 273.15),
    });
  };

  const handleFahrenheitChange = (e) => {
    const val = e.target.value;
    if (val === '' || val === '-') {
      setTemps({ celsius: '', fahrenheit: val, kelvin: '' });
      return;
    }
    const f = parseFloat(val);
    const c = ((f - 32) * 5) / 9;
    setTemps({
      celsius: formatValue(c),
      fahrenheit: val,
      kelvin: formatValue(c + 273.15),
    });
  };

  const handleKelvinChange = (e) => {
    const val = e.target.value;
    if (val === '' || val === '-') {
      setTemps({ celsius: '', fahrenheit: '', kelvin: val });
      return;
    }
    const k = parseFloat(val);
    const c = k - 273.15;
    setTemps({
      celsius: formatValue(c),
      fahrenheit: formatValue((c * 9) / 5 + 32),
      kelvin: val,
    });
  };

  const handleReset = () => {
    setTemps({ celsius: '', fahrenheit: '', kelvin: '' });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Temperature Converter</h2>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Celsius (°C)</label>
        <input
          type="number"
          value={temps.celsius}
          onChange={handleCelsiusChange}
          placeholder="0"
          style={styles.input}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Fahrenheit (°F)</label>
        <input
          type="number"
          value={temps.fahrenheit}
          onChange={handleFahrenheitChange}
          placeholder="32"
          style={styles.input}
        />
      </div>

      <div style={styles.inputGroup}>
        <label style={styles.label}>Kelvin (K)</label>
        <input
          type="number"
          value={temps.kelvin}
          onChange={handleKelvinChange}
          placeholder="273.15"
          style={styles.input}
        />
      </div>

      <button onClick={handleReset} style={styles.button}>
        Clear
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '320px',
    margin: '2rem auto',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'sans-serif',
    backgroundColor: '#fff',
  },
  heading: {
    marginTop: 0,
    marginBottom: '1.25rem',
    textAlign: 'center',
    fontSize: '1.25rem',
  },
  inputGroup: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.35rem',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '0.6rem',
    marginTop: '0.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#2563eb',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
