import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/users/login', { email, password });

      // Votre backend renvoie { _id, name, email, role, token } directement dans res.data
      const { token, ...userData } = res.data;
      dispatch(loginSuccess({ token, user: userData }));

      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Email ou mot de passe incorrect.');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '28px', borderRadius: '12px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Connexion</h2>
      {erreur && <div style={{ color: '#dc2626', marginBottom: '12px' }}>{erreur}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
          Se connecter
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '14px' }}>
        Pas de compte ? <Link to="/register">S'inscrire</Link>
      </p>
    </div>
  );
}