'use client';

import { useState } from 'react';
import { api } from '@stive/api-client';

export function ContactForm() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!nom.trim() || !email.trim() || message.trim().length < 10) {
      setError('Veuillez remplir tous les champs (message min. 10 caractères).');
      return;
    }
    setLoading(true);
    try {
      await api.contact({ nom: nom.trim(), email: email.trim(), message: message.trim() });
      setSent(true);
      setNom('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Envoi impossible. Réessayez ou contactez-nous par téléphone.');
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-green-800 font-medium">Message envoyé.</p>
        <p className="text-green-700 text-sm mt-1">Nous vous recontacterons sous 48h.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Nom *</label>
        <input type="text" required value={nom} onChange={(e) => setNom(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" placeholder="Jean Dupont" />
      </div>
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" placeholder="vous@exemple.fr" />
      </div>
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Message * (min. 10 caractères)</label>
        <textarea required minLength={10} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" rows={5} placeholder="Votre message..." />
      </div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <button type="submit" disabled={loading} className="w-full rounded-lg bg-bordeaux text-white font-medium py-3 hover:bg-bordeaux-dark disabled:opacity-50">
        {loading ? 'Envoi…' : 'Envoyer'}
      </button>
    </form>
  );
}
