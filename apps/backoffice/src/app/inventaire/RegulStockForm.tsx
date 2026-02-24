'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthHeaders } from '../context/AuthContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

type Article = { id: string; reference: string; libelle: string };

export function RegulStockForm({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const [articleId, setArticleId] = useState('');
  const [quantite, setQuantite] = useState(0);
  const [motif, setMotif] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!articleId || quantite < 1) {
      setMessage({ type: 'err', text: 'Choisissez un article et une quantité > 0.' });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/api/articles/${articleId}/mouvement`, {
        method: 'POST',
        headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quantite: Number(quantite),
          type: 'AJUSTEMENT',
          motif: motif || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Erreur ${res.status}`);
      }
      setMessage({ type: 'ok', text: 'Régularisation enregistrée.' });
      setQuantite(0);
      setMotif('');
      router.refresh();
    } catch (err) {
      setMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erreur inconnue',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-row" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
      <div className="form-group" style={{ minWidth: '200px' }}>
        <label htmlFor="regul-article">Article</label>
        <select
          id="regul-article"
          className="select"
          value={articleId}
          onChange={(e) => setArticleId(e.target.value)}
          required
          style={{ minWidth: '200px' }}
        >
          <option value="">— Choisir —</option>
          {articles.map((a) => (
            <option key={a.id} value={a.id}>
              {a.reference} — {a.libelle}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group" style={{ width: '100px' }}>
        <label htmlFor="regul-qty">Quantité</label>
        <input
          id="regul-qty"
          type="number"
          className="input"
          min={1}
          value={quantite || ''}
          onChange={(e) => setQuantite(parseInt(e.target.value, 10) || 0)}
          style={{ width: '100%' }}
        />
      </div>
      <div className="form-group" style={{ minWidth: '200px', flex: 1 }}>
        <label htmlFor="regul-motif">Motif (optionnel)</label>
        <input
          id="regul-motif"
          type="text"
          className="input"
          value={motif}
          onChange={(e) => setMotif(e.target.value)}
          placeholder="Régularisation inventaire"
          style={{ width: '100%' }}
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Envoi…' : 'Enregistrer régularisation'}
      </button>
      {message && (
        <span className={message.type === 'err' ? 'alert alert-error' : 'alert alert-success'} style={{ marginBottom: 0, alignSelf: 'center' }}>
          {message.text}
        </span>
      )}
    </form>
  );
}
