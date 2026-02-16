import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import du fichier CSS global
import './index.css';

// Création du point d'entrée de l'application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* App.jsx = cœur de l'application */}
    <App />
  </React.StrictMode>
);