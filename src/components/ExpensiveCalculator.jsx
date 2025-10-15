import React, { useState, useMemo } from 'react';

// Simulate a CPU-intensive calculation (e.g., factorial with delay)
const slowFactorial = (n) => {
  console.log('Running slow factorial...');
  let result = 1;

  // Fake delay using loop (not recommended for real apps)
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < 1_000_000; j++) {} // simulate slowness
    result *= i;
  }

  return result;
};

const ExpensiveCalculator = () => {
  const [number, setNumber] = useState(5);
  const [theme, setTheme] = useState('light');

  // useMemo to memoize the expensive factorial computation
  const factorial = useMemo(() => slowFactorial(number), [number]);

  const handleNumberChange = (e) => {
    setNumber(Number(e.target.value));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const appStyle = {
    background: theme === 'light' ? '#f9f9f9' : '#333',
    color: theme === 'light' ? '#000' : '#fff',
    padding: '1rem',
    borderRadius: '8px',
    marginTop: '1rem',
  };

  return (
    <div style={appStyle}>
      <label>
        Enter a number:{' '}
        <input type="number" value={number} onChange={handleNumberChange} />
      </label>

      <p>
        <strong>Factorial:</strong> {factorial}
      </p>

      <button onClick={toggleTheme}>
        Toggle Theme (Current: {theme})
      </button>
    </div>
  );
};

export default ExpensiveCalculator;
