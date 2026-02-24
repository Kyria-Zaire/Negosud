/**
 * Page Commandes fournisseurs - Liste + Marquer livrée + Réappro auto
 */
import { getServerAuthHeaders } from '../lib/auth-headers';
import { CommandesActions } from './CommandesActions';

type Ligne = {
  id: string;
  articleId: string;
  quantite: number;
  article?: { id: string; reference: string; libelle: string };
};

type Commande = {
  id: string;
  statut: string;
  createdAt: string;
  fournisseur?: { id: string; nom: string };
  lignes: Ligne[];
};

type Article = {
  id: string;
  reference: string;
  libelle: string;
  stock: number;
  currentStock?: number;
  seuilMinimum: number;
};

async function getCommandes(): Promise<Commande[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/commandes-fournisseurs`, {
    cache: 'no-store',
    headers: { ...auth, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`API commandes: ${res.status}`);
  return res.json();
}

async function getArticles(): Promise<Article[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/articles`, { cache: 'no-store', headers: { ...auth, Accept: 'application/json' } });
  if (!res.ok) return [];
  return res.json();
}

function statutBadgeClass(statut: string): string {
  const s = statut.toLowerCase().replace(' ', '_');
  if (s === 'brouillon') return 'badge-brouillon';
  if (s === 'en_attente') return 'badge-en_attente';
  if (s === 'envoyee') return 'badge-envoyee';
  if (s === 'recue') return 'badge-recue';
  if (s === 'annulee') return 'badge-annulee';
  return 'badge-brouillon';
}

export default async function CommandesFournisseursPage() {
  let commandes: Commande[] = [];
  let articles: Article[] = [];
  let error: string | null = null;
  try {
    [commandes, articles] = await Promise.all([getCommandes(), getArticles()]);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
  }

  const articlesEnAlerte = articles.filter(
    (a) => (a.currentStock ?? a.stock) < a.seuilMinimum
  );

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Commandes fournisseurs</h1>
        <p className="page-desc">
          Liste des commandes, marquer livrée, réappro auto pour articles en alerte.
        </p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">Erreur API : {error}</div>
      )}

      {articlesEnAlerte.length > 0 && (
        <section className="card card-warning" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="card-body">
            <h2 className="card-title">Articles en alerte (stock &lt; seuil)</h2>
            <CommandesActions type="reappro" articles={articlesEnAlerte} />
          </div>
        </section>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Fournisseur</th>
              <th>Statut</th>
              <th>Lignes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {commandes.length === 0 && !error && (
              <tr>
                <td colSpan={5} className="table-empty">Aucune commande.</td>
              </tr>
            )}
            {commandes.map((c) => (
              <tr key={c.id}>
                <td>
                  {c.createdAt ? new Date(c.createdAt).toLocaleDateString('fr-FR') : '—'}
                </td>
                <td>{c.fournisseur?.nom ?? '—'}</td>
                <td>
                  <span className={statutBadgeClass(c.statut)}>{c.statut}</span>
                </td>
                <td>
                  {c.lignes?.length ?? 0} ligne(s)
                  {c.lignes?.length ? ` (${c.lignes.map((l) => l.article?.reference ?? l.articleId).join(', ')})` : ''}
                </td>
                <td>
                  <CommandesActions type="livree" commandeId={c.id} statut={c.statut} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
