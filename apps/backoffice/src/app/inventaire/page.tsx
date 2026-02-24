/**
 * Page Inventaire - Mouvements de stock + formulaire Régularisation
 */
import { getServerAuthHeaders } from '../lib/auth-headers';
import { RegulStockForm } from './RegulStockForm';

type Mouvement = {
  id: string;
  articleId: string;
  quantite: number;
  type: string;
  motif: string | null;
  createdAt: string;
  article?: { id: string; reference: string; libelle: string };
};

async function getMouvements(): Promise<Mouvement[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/mouvements-stock?limit=100`, {
    cache: 'no-store',
    headers: { ...auth, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`API mouvements: ${res.status}`);
  return res.json();
}

async function getArticles(): Promise<{ id: string; reference: string; libelle: string }[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/articles`, { cache: 'no-store', headers: { ...auth, Accept: 'application/json' } });
  if (!res.ok) return [];
  const data = await res.json();
  return data.map((a: { id: string; reference: string; libelle: string }) => ({
    id: a.id,
    reference: a.reference,
    libelle: a.libelle,
  }));
}

export default async function InventairePage() {
  let mouvements: Mouvement[] = [];
  let articles: { id: string; reference: string; libelle: string }[] = [];
  let error: string | null = null;
  try {
    [mouvements, articles] = await Promise.all([getMouvements(), getArticles()]);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Inventaire & mouvements</h1>
        <p className="page-desc">
          Historique des mouvements et régularisation de stock (ajustement).
        </p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">Erreur API : {error}</div>
      )}

      <section className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
        <div className="card-body">
          <h2 className="card-title">Régularisation stock</h2>
          <RegulStockForm articles={articles} />
        </div>
      </section>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Article</th>
              <th>Type</th>
              <th>Quantité</th>
              <th>Motif</th>
            </tr>
          </thead>
          <tbody>
            {mouvements.length === 0 && !error && (
              <tr>
                <td colSpan={5} className="table-empty">Aucun mouvement.</td>
              </tr>
            )}
            {mouvements.map((m) => (
              <tr key={m.id}>
                <td>
                  {m.createdAt ? new Date(m.createdAt).toLocaleString('fr-FR') : '—'}
                </td>
                <td>
                  {m.article ? `${m.article.reference} — ${m.article.libelle}` : m.articleId}
                </td>
                <td>
                  <span className={`badge badge-${m.type.toLowerCase()}`}>{m.type}</span>
                </td>
                <td>{m.quantite}</td>
                <td>{m.motif ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
