/**
 * Page Maisons - Back-office STIVE
 * Tableau similaire à /familles, fetch GET /api/maisons
 */
import { getServerAuthHeaders } from '../lib/auth-headers';

async function getMaisons() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/maisons`, {
    cache: 'no-store',
    headers: { ...auth, Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API maisons: ${res.status}`);
  }
  return res.json() as Promise<
    { id: string; nom: string; createdAt: string; updatedAt: string }[]
  >;
}

export default async function MaisonsPage() {
  let maisons: Awaited<ReturnType<typeof getMaisons>>;
  let error: string | null = null;
  try {
    maisons = await getMaisons();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
    maisons = [];
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Maisons</h1>
        <p className="page-desc">
          Référentiel des maisons (producteurs / marques).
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
              <th>Nom</th>
              <th>Créé le</th>
            </tr>
          </thead>
          <tbody>
            {maisons.length === 0 && !error && (
              <tr>
                <td colSpan={2} className="table-empty">
                  Aucune maison. Exécutez le seed : pnpm --filter @stive/database db:seed
                </td>
              </tr>
            )}
            {maisons.map((m) => (
              <tr key={m.id}>
                <td>{m.nom}</td>
                <td>
                  {m.createdAt
                    ? new Date(m.createdAt).toLocaleDateString('fr-FR')
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
