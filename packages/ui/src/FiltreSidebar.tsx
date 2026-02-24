'use client';

import { useCallback } from 'react';

export type FiltreSidebarProps = {
  familles: { id: string; nom: string }[];
  maisons: { id: string; nom: string }[];
  annees: number[];
  filters: {
    familleId?: string;
    maisonId?: string;
    annee?: number;
    prixMin?: number;
    prixMax?: number;
  };
  sortBy?: 'prix' | 'stock' | 'nom';
  onFiltersChange: (f: FiltreSidebarProps['filters']) => void;
  onSortChange?: (s: NonNullable<FiltreSidebarProps['sortBy']>) => void;
};

export function FiltreSidebar({
  familles,
  maisons,
  annees,
  filters,
  sortBy = 'prix',
  onFiltersChange,
  onSortChange,
}: FiltreSidebarProps) {
  const update = useCallback(
    (key: keyof FiltreSidebarProps['filters'], value: string | number | undefined) => {
      onFiltersChange({ ...filters, [key]: value === '' ? undefined : value });
    },
    [filters, onFiltersChange]
  );

  return (
    <aside className="rounded-xl border border-stone-200 bg-white p-4 space-y-6">
      <h3 className="font-semibold text-stone-900 border-b border-stone-200 pb-2">Filtres</h3>

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Famille</label>
        <select
          value={filters.familleId ?? ''}
          onChange={(e) => update('familleId', e.target.value || undefined)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
        >
          <option value="">Toutes</option>
          {familles.map((f) => (
            <option key={f.id} value={f.id}>{f.nom}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1">Maison</label>
        <select
          value={filters.maisonId ?? ''}
          onChange={(e) => update('maisonId', e.target.value || undefined)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
        >
          <option value="">Toutes</option>
          {maisons.map((m) => (
            <option key={m.id} value={m.id}>{m.nom}</option>
          ))}
        </select>
      </div>

      {annees.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Année</label>
          <select
            value={filters.annee ?? ''}
            onChange={(e) => update('annee', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          >
            <option value="">Toutes</option>
            {annees.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Prix min (€)</label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={filters.prixMin ?? ''}
            onChange={(e) => update('prixMin', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Prix max (€)</label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={filters.prixMax ?? ''}
            onChange={(e) => update('prixMax', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {onSortChange && (
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Tri</label>
          <select
            value={sortBy}
            onChange={(e) => { const v = e.target.value; if (v && onSortChange) onSortChange(v as NonNullable<FiltreSidebarProps['sortBy']>); }}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          >
            <option value="prix">Prix croissant</option>
            <option value="stock">Stock disponible</option>
            <option value="nom">Nom A-Z</option>
          </select>
        </div>
      )}
    </aside>
  );
}
