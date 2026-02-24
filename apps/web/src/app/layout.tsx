import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from './components/Navbar';
import { PanierProvider } from './context/PanierContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://negosud.vercel.app';

export const metadata: Metadata = {
  title: {
    default: 'NEGOSUD — Vins de Gascogne & Champagne Reims',
    template: '%s | NEGOSUD',
  },
  description:
    'Vente en ligne de vins de Gascogne (Tariquet, Madiran, Pacherenc) et Champagne Reims. Catalogue, panier et commande sécurisée.',
  keywords: ['vin', 'Gascogne', 'Tariquet', 'Champagne', 'Reims', 'négociant', 'vente en ligne'],
  authors: [{ name: 'NEGOSUD' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: 'NEGOSUD',
    title: 'NEGOSUD — Vins de Gascogne & Champagne Reims',
    description: 'Vente en ligne de vins de Gascogne et Champagne. Catalogue et commande sécurisée.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEGOSUD — Vins de Gascogne & Champagne Reims',
    description: 'Vente en ligne de vins de Gascogne et Champagne. Catalogue et commande sécurisée.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <PanierProvider>
          <Navbar />
          <main>{children}</main>
        </PanierProvider>
      </body>
    </html>
  );
}
