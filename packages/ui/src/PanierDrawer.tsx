'use client';

import type { Article } from '@stive/api-client';

export type PanierItem = {
  article: Article;
  quantity: number;
};

export type PanierDrawerProps = {
  open: boolean;
  onClose: () => void;
  items: PanierItem[];
  onUpdateQuantity: (articleId: string, quantity: number) => void;
  onRemove: (articleId: string) => void;
  checkoutUrl?: string;
};

export function PanierDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
  checkoutUrl = '/panier',
}: PanierDrawerProps) {
  const total = items.reduce((acc, i) => {
    const p = typeof i.article.prixUnitaire === 'number' ? i.article.prixUnitaire : Number(i.article.prixUnitaire);
    return acc + p * i.quantity;
  }, 0);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-stone-200">
          <h2 className="text-lg font-semibold text-stone-900">Panier</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-stone-100 text-stone-600"
            aria-label="Fermer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <p className="text-stone-500 text-center py-8">Votre panier est vide.</p>
          ) : (
            items.map(({ article, quantity }) => {
              const prix = typeof article.prixUnitaire === 'number' ? article.prixUnitaire : Number(article.prixUnitaire);
              return (
                <div
                  key={article.id}
                  className="flex gap-3 rounded-lg border border-stone-200 p-3"
                >
                  <div className="w-16 h-16 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">
                    {article.photoUrl ? (
                      <img src={article.photoUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">Vin</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-stone-900 truncate">{article.libelle}</p>
                    <p className="text-sm text-bordeaux font-semibold">{prix.toFixed(2)} € × {quantity}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(article.id, Math.max(0, quantity - 1))}
                        className="w-7 h-7 rounded border border-stone-300 text-stone-600 hover:bg-stone-100"
                      >
                        −
                      </button>
                      <span className="text-sm w-6 text-center">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(article.id, quantity + 1)}
                        className="w-7 h-7 rounded border border-stone-300 text-stone-600 hover:bg-stone-100"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(article.id)}
                        className="text-red-600 text-xs ml-2"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {items.length > 0 && (
          <div className="p-4 border-t border-stone-200">
            <p className="text-right font-bold text-stone-900 mb-3">
              Total : {total.toFixed(2)} €
            </p>
            <a
              href={checkoutUrl}
              className="block w-full rounded-lg bg-bordeaux text-white font-medium py-3 text-center hover:bg-bordeaux-dark transition"
            >
              Passer commande
            </a>
          </div>
        )}
      </div>
    </>
  );
}
