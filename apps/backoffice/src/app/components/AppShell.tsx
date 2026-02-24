'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { href: '/', label: 'Tableau de bord' },
  { href: '/familles', label: 'Familles' },
  { href: '/maisons', label: 'Maisons' },
  { href: '/articles', label: 'Articles' },
  { href: '/inventaire', label: 'Inventaire' },
  { href: '/commandes-fournisseurs', label: 'Commandes fournisseurs' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    logout();
    router.replace('/login');
  }

  return (
    <div className="app-shell-with-sidebar">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <Link href="/" onClick={() => setSidebarOpen(false)}>
            STIVE · Back-office
          </Link>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href || (href !== '/' && pathname.startsWith(href)) ? 'active' : ''}
              onClick={() => setSidebarOpen(false)}
            >
              {label}
            </Link>
          ))}
          {token ? (
            <button type="button" className="sidebar-link" onClick={() => { setSidebarOpen(false); handleLogout(); }} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%', padding: 'var(--space-sm) var(--space-md)', color: 'inherit', fontSize: 'inherit' }}>
              Déconnexion
            </button>
          ) : (
            <Link href="/login" className={pathname === '/login' ? 'active' : ''} onClick={() => setSidebarOpen(false)}>
              Connexion
            </Link>
          )}
        </nav>
      </aside>
      <header className="app-header">
        <span className="logo-mobile">STIVE</span>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setSidebarOpen((o) => !o)}
          aria-label="Menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {sidebarOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </header>
      <main className="app-main">
        {children}
      </main>
    </div>
  );
}
