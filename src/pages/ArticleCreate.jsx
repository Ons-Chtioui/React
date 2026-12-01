import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleCreate() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [ton, setTon] = useState('Académique');
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreur, setErreur] = useState('');
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  // Appel sécurisé au proxy BFF Gemini (/api/ai/draft)
  const handleGenererIA = async () => {
    if (!title.trim()) {
      return setErreur("Saisissez d'abord un titre d'article.");
    }
    try {
      setErreur('');
      setLoadingAI(true);
      const res = await api.post('/ai/draft', { title, ton });
      setContent(res.data.brouillon);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la génération Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      setErreur('');
      await api.post('/articles', {
        title,
        content,
        author: user?._id || user?.id
      });
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la publication.');
    }
  };

  return (
    <div style={{ maxWidth: '620px', margin: '20px auto', background: 'white', padding: '28px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <h2 style={{ marginBottom: '16px' }}>Publier un Article (Assistant Gemini + JWT)</h2>
      {erreur && <div style={{ color: '#dc2626', background: '#fee2e2', padding: '10px', borderRadius: '6px', marginBottom: '14px' }}>{erreur}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label>Sujet / Titre de l'article</label>
          <input
            type="text"
            placeholder="Ex: Architecture BFF : Protéger sa Clé Gemini côté Express"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>

        {/* Barre d'assistance IA (Ton + Bouton Gemini) */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label>Ton rédactionnel (IA)</label>
            <select
              value={ton}
              onChange={(e) => setTon(e.target.value)}
              style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="Académique">Académique</option>
              <option value="Vulgarisation">Vulgarisation</option>
              <option value="Synthétique">Synthétique</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleGenererIA}
            disabled={loadingAI}
            style={{
              backgroundColor: '#7c3aed',
              color: 'white',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '6px',
              cursor: loadingAI ? 'not-allowed' : 'pointer',
              fontWeight: '600'
            }}
          >
            {loadingAI ? 'Génération Gemini...' : 'Générer brouillon (Gemini)'}
          </button>
        </div>

        <div>
          <label>Contenu</label>
          <textarea
            rows="7"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', marginTop: '4px', borderRadius: '6px', border: '1px solid #cbd5e1', lineHeight: '1.5' }}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '12px', cursor: 'pointer', fontSize: '1rem' }}>
          Publier l'article
        </button>
      </form>
    </div>
  );
}