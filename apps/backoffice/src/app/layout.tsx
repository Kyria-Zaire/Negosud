import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from './components/AppShell';
import { AuthProvider } from './context/AuthContext';
import { ProtectedLayout } from './components/ProtectedLayout';

export const metadata: Metadata = {
  title: 'STIVE Back-office — NEGOSUD',
  description: 'Gestion stock & inventaire',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <ProtectedLayout>
            <AppShell>{children}</AppShell>
          </ProtectedLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
