/**
 * Page Familles - Back-office STIVE
 * Server Component : fetch direct vers l'API NestJS (pas de cache en dev).
 */
import { getServerAuthHeaders } from '../lib/auth-headers';

async function getFamilles() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  const res = await fetch(`${baseUrl}/api/familles`, {
    cache: 'no-store',
    headers: { ...auth, Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API familles: ${res.status}`);
  }
  return res.json() as Promise<{ id: string; nom: string; type: string | null; createdAt: string; updatedAt: string }[]>;
}

export default async function FamillesPage() {
  let familles: Awaited<ReturnType<typeof getFamilles>>;
  let error: string | null = null;
  try {
    familles = await getFamilles();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
    familles = [];
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Familles</h1>
        <p className="page-desc">
          Référentiel des familles de produits (vin blanc, rouge, rosé, etc.).
        </p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          Erreur API : {error}. Vérifiez que l&apos;API tourne sur {process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'}.
        </div>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Type</th>
              <th>Créé le</th>
            </tr>
          </thead>
          <tbody>
            {familles.length === 0 && !error && (
              <tr>
                <td colSpan={3} className="table-empty">
                  Aucune famille. Exécutez le seed : pnpm --filter @stive/database db:seed
                </td>
              </tr>
            )}
            {familles.map((f) => (
              <tr key={f.id}>
                <td>{f.nom}</td>
                <td>{f.type ?? '—'}</td>
                <td>{f.createdAt ? new Date(f.createdAt).toLocaleDateString('fr-FR') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
