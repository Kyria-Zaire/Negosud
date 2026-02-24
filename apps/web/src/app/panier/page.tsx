import { PanierPageClient } from './PanierPageClient';

export const dynamic = 'force-dynamic';

export default function PanierPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-stone-900 mb-6">Panier</h1>
      <PanierPageClient />
    </div>
  );
}
