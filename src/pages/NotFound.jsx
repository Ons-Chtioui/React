import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: '3rem', color: '#1e3a8a' }}>404</h1>
      <h2>Page introuvable</h2>
      <p style={{ margin: '12px 0 24px', color: '#6b7280' }}>
        L'URL demandée n'existe pas sur ce portail.
      </p>
      <button onClick={() => navigate(-1)} className="btn-primary" style={{ padding: '10px 20px', cursor: 'pointer' }}>
        &larr; Retour Historique
      </button>
    </div>
  );
}