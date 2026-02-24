/**
 * Dashboard back-office STIVE — KPIs + liens (Jalon 1)
 */
import Link from 'next/link';
import { getServerAuthHeaders } from './lib/auth-headers';

type Kpis = {
  articlesEnAlerte: number;
  commandesEnAttente: number;
  stockTotalValeur: number;
};

async function getKpis(): Promise<Kpis | null> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
  const auth = await getServerAuthHeaders();
  try {
    const res = await fetch(`${baseUrl}/api/dashboard/kpis`, {
      cache: 'no-store',
      headers: { ...auth, Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function BackofficeHome() {
  const kpis = await getKpis();

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Tableau de bord</h1>
        <p className="page-desc">
          Gestion stock, inventaire et commandes fournisseurs — NEGOSUD (Jalon 1 · CESI / Reims).
        </p>
      </header>

      {kpis && (
        <section className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-value">{kpis.articlesEnAlerte}</div>
            <p className="kpi-label">Articles en alerte (stock &lt; seuil)</p>
          </div>
          <div className="kpi-card">
            <div className="kpi-value">{kpis.commandesEnAttente}</div>
            <p className="kpi-label">Commandes fournisseurs en attente</p>
          </div>
          <div className="kpi-card">
            <div className="kpi-value">
              {typeof kpis.stockTotalValeur === 'number'
                ? kpis.stockTotalValeur.toFixed(2)
                : Number(kpis.stockTotalValeur).toFixed(2)}{' '}
              €
            </div>
            <p className="kpi-label">Valeur stock total</p>
          </div>
        </section>
      )}

      <section className="card">
        <div className="card-body">
          <h2 className="card-title">Navigation rapide</h2>
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
            <Link href="/familles" className="link">Familles</Link>
            <Link href="/maisons" className="link">Maisons</Link>
            <Link href="/articles" className="link">Articles</Link>
            <Link href="/inventaire" className="link">Inventaire & mouvements</Link>
            <Link href="/commandes-fournisseurs" className="link">Commandes fournisseurs</Link>
          </nav>
        </div>
      </section>
    </div>
  );
}
