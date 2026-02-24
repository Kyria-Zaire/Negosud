import { api } from '@stive/api-client';
import { CatalogueClient } from './CatalogueClient';

export const dynamic = 'force-dynamic';

export default async function CataloguePage() {
  const [articles, familles, maisons] = await Promise.all([
    api.getArticles(),
    api.getFamilles(),
    api.getMaisons(),
  ]);

  return (
    <div className="min-h-screen">
      <div className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-stone-900">Catalogue</h1>
          <p className="text-stone-600 mt-1">Filtrez par famille, maison, année et prix.</p>
        </div>
      </div>
      <CatalogueClient articles={articles} familles={familles} maisons={maisons} />
    </div>
  );
}
