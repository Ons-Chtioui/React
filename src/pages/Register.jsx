import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/users/register', { name, email, password });

      // Extraction du token et des informations utilisateur depuis res.data
      const { token, ...userData } = res.data;
      dispatch(loginSuccess({ token, user: userData }));

      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'inscription.");
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '28px', borderRadius: '12px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Inscription</h2>
      {erreur && <div style={{ color: '#dc2626', marginBottom: '12px' }}>{erreur}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input
          type="text"
          placeholder="Nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '10px' }}
        />
        <button type="submit" className="btn-primary" style={{ padding: '10px', cursor: 'pointer' }}>
          Créer un compte
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '14px' }}>
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}