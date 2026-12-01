import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Voulez-vous vraiment supprimer cet article ?')) {
      try {
        await api.delete(`/articles/${id}`);
        navigate('/articles');
      } catch (err) {
        alert("Suppression refusée (jeton JWT invalide ou droits insuffisants).");
      }
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <h1>{article.title}</h1>
      {article.author && (
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '6px' }}>
          Auteur : {article.author.name || article.author.email || article.author}
        </p>
      )}
      <p style={{ margin: '20px 0', lineHeight: '1.6' }}>{article.content}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
        <Link to="/articles">&larr; Retour au catalogue</Link>

        {user && (
          <button
            onClick={handleDelete}
            style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Supprimer cet article
          </button>
        )}
      </div>
    </article>
  );
}