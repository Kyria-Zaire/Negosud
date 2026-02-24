import Link from 'next/link';

export const metadata = {
  title: 'Paiement annulé — NEGOSUD',
  description: 'Vous avez annulé le paiement.',
};

export default function PaiementCancelPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Paiement annulé</h1>
      <p className="text-stone-600 mb-8">
        Votre paiement n&apos;a pas été effectué. Votre panier est toujours disponible.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/panier"
          className="inline-block rounded-xl bg-bordeaux text-white font-semibold py-3 px-8 hover:bg-bordeaux-dark"
        >
          Retour au panier
        </Link>
        <Link
          href="/catalogue"
          className="inline-block rounded-xl border border-stone-300 text-stone-700 font-semibold py-3 px-8 hover:bg-stone-50"
        >
          Continuer mes achats
        </Link>
      </div>
    </div>
  );
}
