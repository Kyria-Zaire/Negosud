import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@stive/api-client';
import { ProduitClient } from './ProduitClient';

export const dynamic = 'force-dynamic';

export default async function ProduitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let article;
  try {
    article = await api.getArticle(id);
  } catch {
    notFound();
  }

  const prixU = typeof article.prixUnitaire === 'number' ? article.prixUnitaire : Number(article.prixUnitaire);
  const prixC = article.prixCarton != null ? (typeof article.prixCarton === 'number' ? article.prixCarton : Number(article.prixCarton)) : null;
  const stock = article.stock ?? article.currentStock ?? 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/catalogue" className="text-bordeaux font-medium mb-6 inline-block hover:underline">
        ← Retour au catalogue
      </Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-[3/4] rounded-xl bg-stone-100 overflow-hidden">
          {article.photoUrl ? (
            <img src={article.photoUrl} alt={article.libelle} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400">Image non disponible</div>
          )}
        </div>
        <div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">
            {article.famille?.nom ?? '—'} · {article.maison?.nom ?? '—'}
          </p>
          <h1 className="text-2xl font-bold text-stone-900 mt-1">{article.libelle}</h1>
          <p className="text-stone-600 mt-2">Réf. {article.reference}</p>
          {article.annee != null && (
            <p className="text-stone-600">Millésime {article.annee}</p>
          )}
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-bordeaux">{prixU.toFixed(2)} €</span>
            <span className="text-stone-500">/ unité</span>
          </div>
          {prixC != null && (
            <p className="text-stone-500 text-sm mt-1">Carton : {prixC.toFixed(2)} €</p>
          )}
          <p className="mt-4">
            Stock : <span className={stock > 0 ? 'text-green-700 font-medium' : 'text-red-600'}>{stock} disponible(s)</span>
          </p>
          <ProduitClient article={article} />
        </div>
      </div>
    </div>
  );
}
