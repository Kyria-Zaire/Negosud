/**
 * Page Articles - Back-office STIVE
 * Tableau : référence, nom, famille, maison, stock, seuil, prix, actions
 */
import { getServerAuthHeaders } from '../lib/auth-headers';

type ArticleRow = {
  id: string;
  reference: string;
  libelle: string;
  stock: number;
  seuilMinimum: number;
  prixUnitaire: number;
  famille: { id: string; nom: string };
  maison: { id: string; nom: string };
};

async function getArticles(): Promise<ArticleRow[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/articles`, {
    cache: 'no-store',
    headers: { ...auth, Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API articles: ${res.status}`);
  }
  return res.json();
}

export default async function ArticlesPage() {
  let articles: ArticleRow[] = [];
  let error: string | null = null;
  try {
    articles = await getArticles();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Articles</h1>
        <p className="page-desc">
          Catalogue avec stock calculé, seuil et prix.
        </p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          Erreur API : {error}. Vérifiez que l&apos;API tourne sur{' '}
          {process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'}.
        </div>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Référence</th>
              <th>Nom</th>
              <th>Famille</th>
              <th>Maison</th>
              <th>Stock</th>
              <th>Seuil</th>
              <th>Prix unit.</th>
            </tr>
          </thead>
          <tbody>
            {articles.length === 0 && !error && (
              <tr>
                <td colSpan={7} className="table-empty">
                  Aucun article. Exécutez le seed : pnpm --filter @stive/database db:seed
                </td>
              </tr>
            )}
            {articles.map((a) => (
              <tr key={a.id}>
                <td><strong>{a.reference}</strong></td>
                <td>{a.libelle}</td>
                <td>{a.famille?.nom ?? '—'}</td>
                <td>{a.maison?.nom ?? '—'}</td>
                <td>
                  <span className={a.stock < a.seuilMinimum ? 'text-alert' : ''}>
                    {a.stock}
                  </span>
                </td>
                <td>{a.seuilMinimum}</td>
                <td>
                  {typeof a.prixUnitaire === 'number'
                    ? a.prixUnitaire.toFixed(2)
                    : Number(a.prixUnitaire).toFixed(2)}{' '}
                  €
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
