'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthHeaders } from '../context/AuthContext';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

type Article = { id: string; reference: string; libelle: string; stock?: number; currentStock?: number; seuilMinimum: number };

export function CommandesActions({
  type,
  commandeId,
  statut,
  articles,
}: {
  type: 'livree';
  commandeId: string;
  statut: string;
  articles?: never;
} | {
  type: 'reappro';
  articles: Article[];
  commandeId?: never;
  statut?: never;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ id: string; text: string } | null>(null);

  async function marquerLivree() {
    if (!commandeId) return;
    setLoading(commandeId);
    setMsg(null);
    try {
      const res = await fetch(`${API_URL}/api/commandes-fournisseurs/${commandeId}/livree`, {
        method: 'PATCH',
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Erreur ${res.status}`);
      }
      setMsg({ id: commandeId, text: 'Commande marquée livrée.' });
      router.refresh();
    } catch (e) {
      setMsg({ id: commandeId, text: e instanceof Error ? e.message : 'Erreur' });
    } finally {
      setLoading(null);
    }
  }

  async function reapproAuto(articleId: string) {
    setLoading(articleId);
    setMsg(null);
    try {
      const res = await fetch(`${API_URL}/api/commandes-fournisseurs/reappro-auto/${articleId}`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Erreur ${res.status}`);
      setMsg({
        id: articleId,
        text: data.created ? `Commande créée (${data.commandeId})` : data.message || 'Pas de réappro.',
      });
      router.refresh();
    } catch (e) {
      setMsg({ id: articleId, text: e instanceof Error ? e.message : 'Erreur' });
    } finally {
      setLoading(null);
    }
  }

  if (type === 'livree') {
    const isRecue = statut === 'RECUE';
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`btn btn-sm ${isRecue ? 'btn-secondary' : 'btn-accent'}`}
          onClick={marquerLivree}
          disabled={isRecue || loading === commandeId}
        >
          {loading === commandeId ? '…' : isRecue ? 'Livrée' : 'Marquer livrée'}
        </button>
        {msg?.id === commandeId && (
          <span className={msg.text.startsWith('Commande') ? 'alert alert-success' : 'alert alert-error'} style={{ marginBottom: 0, padding: '0.25rem 0.5rem', fontSize: '0.85rem' }}>
            {msg.text}
          </span>
        )}
      </span>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', alignItems: 'center' }}>
      {articles?.map((a) => (
        <span key={a.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.9rem' }}>
            {a.reference} (stock: {a.currentStock ?? a.stock} &lt; {a.seuilMinimum})
          </span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => reapproAuto(a.id)}
            disabled={loading === a.id}
          >
            {loading === a.id ? '…' : 'Réappro auto'}
          </button>
          {msg?.id === a.id && (
            <span className="alert alert-success" style={{ marginBottom: 0, padding: '0.25rem 0.5rem', fontSize: '0.85rem' }}>
              {msg.text}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
