'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { PanierDrawer } from '@stive/ui';
import type { PanierItem } from '@stive/ui';
import type { Article } from '@stive/api-client';
import { usePanier } from '../context/PanierContext';

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== '/' && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={`px-3 py-2 rounded-lg font-medium transition ${
        active ? 'text-bordeaux bg-bordeaux/10' : 'text-stone-700 hover:bg-stone-100'
      }`}
    >
      {children}
    </Link>
  );
}

export function Navbar() {
  const { items, updateQuantity, remove } = usePanier();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const panierItems: PanierItem[] = items.map(({ article, quantity }) => ({ article, quantity }));

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="font-bold text-xl text-bordeaux tracking-tight">
            NEGOSUD
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink href="/catalogue">Catalogue</NavLink>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="relative px-3 py-2 rounded-lg font-medium text-stone-700 hover:bg-stone-100 transition"
            >
              Panier
              {items.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-bordeaux text-white text-xs flex items-center justify-center font-semibold">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
            <NavLink href="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>
      <PanierDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={panierItems}
        onUpdateQuantity={updateQuantity}
        onRemove={remove}
        checkoutUrl="/panier"
      />
    </>
  );
}
