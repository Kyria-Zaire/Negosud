'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePanier } from '../context/PanierContext';
import { api } from '@stive/api-client';

export function PanierPageClient() {
  const { items, updateQuantity, remove, clear } = usePanier();
  const [email, setEmail] = useState('');
  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [loading, setLoading] = useState(false);
  const [commandeId, setCommandeId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const total = items.reduce((acc, i) => {
    const p = typeof i.article.prixUnitaire === 'number' ? i.article.prixUnitaire : Number(i.article.prixUnitaire);
    return acc + p * i.quantity;
  }, 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (items.length === 0) {
      setError('Le panier est vide.');
      return;
    }
    if (!email.trim()) {
      setError('Email requis.');
      return;
    }
    setLoading(true);
    try {
      const data = await api.createCommandeClient({
        client: { email: email.trim(), nom: nom.trim() || undefined, adresse: adresse.trim() || undefined },
        lignes: items.map(({ article, quantity }) => ({ articleId: article.id, quantite: quantity })),
      });
      clear();
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      try {
        const { url } = await api.createCheckoutSession({
          commandeId: data.id,
          successUrl: `${origin}/paiement/success`,
          cancelUrl: `${origin}/paiement/cancel`,
        });
        if (url) {
          window.location.href = url;
          return;
        }
      } catch {
        /* Stripe non configuré : affichage confirmation classique */
      }
      setCommandeId(data.id);
    } catch (err: unknown) {
      const msg = err && typeof err === 'object' && 'message' in err ? String((err as { message: string }).message) : 'Erreur lors de la commande.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  if (commandeId) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <h2 className="text-xl font-semibold text-green-800 mb-2">Commande enregistrée</h2>
        <p className="text-green-700 mb-4">
          Numéro de commande : <strong>{commandeId}</strong>
        </p>
        <p className="text-stone-600 text-sm mb-4">
          Un email de confirmation vous sera envoyé (placeholder — à brancher en prod).
        </p>
        <Link href="/catalogue" className="text-bordeaux font-medium hover:underline">
          Retour au catalogue
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
        <p className="text-stone-600 mb-4">Votre panier est vide.</p>
        <Link href="/catalogue" className="inline-block rounded-lg bg-bordeaux text-white font-medium py-2 px-6 hover:bg-bordeaux-dark">
          Découvrir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-xl border border-stone-200 bg-white divide-y divide-stone-200 overflow-hidden">
        {items.map(({ article, quantity }) => {
          const prix = typeof article.prixUnitaire === 'number' ? article.prixUnitaire : Number(article.prixUnitaire);
          return (
            <div key={article.id} className="flex items-center gap-4 p-4">
              <div className="w-16 h-16 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">
                {article.photoUrl ? (
                  <img src={article.photoUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">Vin</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-stone-900 truncate">{article.libelle}</p>
                <p className="text-sm text-bordeaux font-semibold">{prix.toFixed(2)} € × {quantity} = {(prix * quantity).toFixed(2)} €</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => updateQuantity(article.id, quantity - 1)} className="w-8 h-8 rounded border border-stone-300 text-stone-600">−</button>
                <span className="w-8 text-center">{quantity}</span>
                <button type="button" onClick={() => updateQuantity(article.id, quantity + 1)} className="w-8 h-8 rounded border border-stone-300 text-stone-600">+</button>
                <button type="button" onClick={() => remove(article.id)} className="text-red-600 text-sm">Retirer</button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-4">
        <h2 className="font-semibold text-stone-900">Coordonnées</h2>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" placeholder="vous@exemple.fr" />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Nom</label>
          <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" placeholder="Jean Dupont" />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Adresse de livraison</label>
          <textarea value={adresse} onChange={(e) => setAdresse(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" rows={2} placeholder="12 rue de la Paix, Reims" />
        </div>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex items-center justify-between">
        <p className="text-lg font-bold text-stone-900">Total : {total.toFixed(2)} €</p>
        <button type="submit" disabled={loading} className="rounded-xl bg-bordeaux text-white font-semibold py-3 px-8 hover:bg-bordeaux-dark disabled:opacity-50">
          {loading ? 'Envoi…' : 'Passer commande'}
        </button>
      </div>
    </form>
  );
}
