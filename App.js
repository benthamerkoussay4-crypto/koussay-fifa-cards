// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './PlayersList';

function App() {
  const appStyle = {
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  };

  return (
    <div style={appStyle}>
      <h1 style={{ color: '#004085', fontWeight: 'bold' }}>
        koussay FIFA Cards
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;