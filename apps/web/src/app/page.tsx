import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-4 bg-gradient-to-b from-stone-100 to-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1920&q=80"
            alt="Vignoble"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-bordeaux/20" />
        </div>
        <div className="relative z-10 text-center max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 mb-4 tracking-tight">
            NEGOSUD
          </h1>
          <p className="text-lg sm:text-xl text-stone-700 mb-8">
            Vins de Gascogne et du Sud-Ouest. Sélectionnés avec soin pour les amateurs et les professionnels.
          </p>
          <Link
            href="/catalogue"
            className="inline-block rounded-xl bg-bordeaux text-white font-semibold px-8 py-4 hover:bg-bordeaux-dark transition shadow-lg"
          >
            Découvrir nos vins
          </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 py-16 grid sm:grid-cols-3 gap-8 text-center">
        <div>
          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-3 text-gold font-bold">🍇</div>
          <h2 className="font-semibold text-stone-900 mb-1">Catalogue varié</h2>
          <p className="text-stone-600 text-sm">Blancs, rouges, rosés et bulles du terroir.</p>
        </div>
        <div>
          <div className="w-12 h-12 rounded-full bg-bordeaux/10 flex items-center justify-center mx-auto mb-3 text-bordeaux font-bold">📦</div>
          <h2 className="font-semibold text-stone-900 mb-1">Livraison</h2>
          <p className="text-stone-600 text-sm">Expédition soignée partout en France.</p>
        </div>
        <div>
          <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center mx-auto mb-3 text-stone-700 font-bold">✉️</div>
          <h2 className="font-semibold text-stone-900 mb-1">Contact</h2>
          <p className="text-stone-600 text-sm">Une question ? Écrivez-nous.</p>
        </div>
      </section>
    </div>
  );
}
