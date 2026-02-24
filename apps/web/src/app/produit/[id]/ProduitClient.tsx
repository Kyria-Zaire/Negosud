'use client';

import { usePanier } from '../../context/PanierContext';
import type { Article } from '@stive/api-client';

export function ProduitClient({ article }: { article: Article }) {
  const { add } = usePanier();
  const stock = article.stock ?? article.currentStock ?? 0;

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => add(article, 1)}
        disabled={stock < 1}
        className="w-full md:w-auto rounded-xl bg-bordeaux text-white font-semibold py-3 px-8 hover:bg-bordeaux-dark disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        Ajouter au panier
      </button>
    </div>
  );
}
