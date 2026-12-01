import React from 'react';
import { Link } from 'react-router-dom';

export default function Accueil() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1>Portail de Recherche & Publications MERN</h1>
      <p style={{ maxWidth: '600px', margin: '16px auto', color: '#4b5563' }}>
        Bienvenue sur la plateforme Single Page Application (SPA). Naviguez instantanément entre les pages sans rechargement du navigateur.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '24px' }}>
        <Link to="/articles" className="btn-primary">Explorer les Articles &rarr;</Link>
        <Link to="/nouveau" style={{ padding: '10px 18px', border: '1px solid #d1d5db', borderRadius: '6px', textDecoration: 'none', color: '#111827' }}>
          Publier un Travail
        </Link>
      </div>
    </div>
  );
}