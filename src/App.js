import React, { useState, useEffect } from 'react';
import './App.css';
import SearchInterface from './components/SearchInterface';
import salesData from './data/sales_data.json';

function App() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load sales data
    setSales(salesData);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Cargando datos...</div>;
  }

  return (
    <div className="App">
      <SearchInterface sales={sales} />
    </div>
  );
}

export default App;
