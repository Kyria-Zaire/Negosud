'use client';

import { useMemo, useState } from 'react';
import { CardProduit, FiltreSidebar } from '@stive/ui';
import { usePanier } from '../context/PanierContext';
import type { Article } from '@stive/api-client';
import type { Famille } from '@stive/api-client';
import type { Maison } from '@stive/api-client';

type Props = {
  articles: Article[];
  familles: Famille[];
  maisons: Maison[];
};

export function CatalogueClient({ articles, familles, maisons }: Props) {
  const { add } = usePanier();
  const [filters, setFilters] = useState<{
    familleId?: string;
    maisonId?: string;
    annee?: number;
    prixMin?: number;
    prixMax?: number;
  }>({});
  const [sortBy, setSortBy] = useState<'prix' | 'stock' | 'nom'>('prix');

  const annees = useMemo(() => {
    const set = new Set<number>();
    articles.forEach((a) => a.annee != null && set.add(a.annee));
    return Array.from(set).sort((a, b) => b - a);
  }, [articles]);

  const filteredAndSorted = useMemo(() => {
    let list = [...articles];
    if (filters.familleId) list = list.filter((a) => a.famille?.id === filters.familleId);
    if (filters.maisonId) list = list.filter((a) => a.maison?.id === filters.maisonId);
    if (filters.annee != null) list = list.filter((a) => a.annee === filters.annee);
    const prixU = (a: Article) => typeof a.prixUnitaire === 'number' ? a.prixUnitaire : Number(a.prixUnitaire);
    if (filters.prixMin != null) list = list.filter((a) => prixU(a) >= filters.prixMin!);
    if (filters.prixMax != null) list = list.filter((a) => prixU(a) <= filters.prixMax!);
    const stock = (a: Article) => a.stock ?? a.currentStock ?? 0;
    if (sortBy === 'prix') list.sort((a, b) => prixU(a) - prixU(b));
    else if (sortBy === 'stock') list.sort((a, b) => stock(b) - stock(a));
    else list.sort((a, b) => a.libelle.localeCompare(b.libelle));
    return list;
  }, [articles, filters, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <FiltreSidebar
              familles={familles}
              maisons={maisons}
              annees={annees}
              filters={filters}
              sortBy={sortBy}
              onFiltersChange={setFilters}
              onSortChange={setSortBy}
            />
          </div>
        </div>
        <div className="flex-1">
          <p className="text-stone-500 mb-4">{filteredAndSorted.length} produit(s)</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSorted.map((article) => (
              <CardProduit
                key={article.id}
                article={article}
                onAddToCart={(id) => add(articles.find((a) => a.id === id)!, 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
