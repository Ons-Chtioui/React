import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState(''); // État local pour le filtre

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 3000).');
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  if (loading) return <p>Chargement des articles depuis MongoDB...</p>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  // Filtrage instantané côté client sans requête réseau supplémentaire
  const articlesFiltres = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(recherche.toLowerCase()) ||
      article.content.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Catalogue des Articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>

      {/* Barre de recherche instantanée (Défi 2) */}
      <input
        type="text"
        placeholder="Filtrer par titre ou contenu..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 14px',
          marginBottom: '20px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
          fontSize: '1rem'
        }}
      />

      {articlesFiltres.length === 0 ? (
        <p style={{ color: '#64748b' }}>Aucun article ne correspond à votre recherche.</p>
      ) : (
        <div className="card-grid">
          {articlesFiltres.map((article) => (
            <div key={article._id} className="card">
              <h3>{article.title}</h3>
              <p>{article.content}</p>
              {article.author && (
                <small style={{ color: '#64748b' }}>
                  Auteur : {article.author.name || article.author.email || article.author}
                </small>
              )}
              <Link to={`/articles/${article._id}`}>Lire le détail &rarr;</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}