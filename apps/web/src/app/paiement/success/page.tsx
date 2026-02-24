import Link from 'next/link';

export const metadata = {
  title: 'Paiement réussi — NEGOSUD',
  description: 'Votre paiement a bien été enregistré.',
};

export default function PaiementSuccessPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="rounded-full bg-green-100 w-16 h-16 flex items-center justify-center mx-auto mb-6 text-green-600">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Paiement réussi</h1>
      <p className="text-stone-600 mb-8">
        Merci pour votre commande. Un email de confirmation vous sera envoyé sous peu.
      </p>
      <Link
        href="/catalogue"
        className="inline-block rounded-xl bg-bordeaux text-white font-semibold py-3 px-8 hover:bg-bordeaux-dark"
      >
        Retour au catalogue
      </Link>
    </div>
  );
}
