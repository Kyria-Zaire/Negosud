'use client';

import type { Article } from '@stive/api-client';

export type CardProduitProps = {
  article: Article;
  onAddToCart?: (articleId: string, quantity?: number) => void;
  quantity?: number;
};

export function CardProduit({ article, onAddToCart, quantity = 1 }: CardProduitProps) {
  const stock = article.stock ?? article.currentStock ?? 0;
  const prixU = typeof article.prixUnitaire === 'number' ? article.prixUnitaire : Number(article.prixUnitaire);
  const prixC = article.prixCarton != null ? (typeof article.prixCarton === 'number' ? article.prixCarton : Number(article.prixCarton)) : null;

  return (
    <article className="rounded-xl border border-stone-200 bg-white shadow-sm overflow-hidden transition hover:shadow-md flex flex-col">
      <div className="aspect-[3/4] bg-stone-100 relative overflow-hidden">
        {article.photoUrl ? (
          <img
            src={article.photoUrl}
            alt={article.libelle}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm">
            Vin
          </div>
        )}
        {article.annee != null && (
          <span className="absolute top-2 right-2 rounded bg-bordeaux/90 text-white text-xs font-semibold px-2 py-0.5">
            {article.annee}
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-stone-500 text-xs uppercase tracking-wide mt-0 mb-1">
          {article.famille?.nom ?? '—'} · {article.maison?.nom ?? '—'}
        </p>
        <h3 className="font-semibold text-stone-900 mb-2 line-clamp-2">{article.libelle}</h3>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-bordeaux font-bold">{prixU.toFixed(2)} €</span>
          <span className="text-stone-500 text-sm">/ unité</span>
          {prixC != null && (
            <span className="text-stone-400 text-xs">Carton : {prixC.toFixed(2)} €</span>
          )}
        </div>
        <p className="text-stone-500 text-sm mb-3">
          Stock : <span className={stock > 0 ? 'text-green-700 font-medium' : 'text-red-600'}>{stock} dispo</span>
        </p>
        <button
          type="button"
          onClick={() => onAddToCart?.(article.id, quantity)}
          disabled={stock < 1}
          className="mt-auto w-full rounded-lg bg-bordeaux text-white font-medium py-2 px-4 hover:bg-bordeaux-dark disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Ajouter au panier
        </button>
      </div>
    </article>
  );
}
