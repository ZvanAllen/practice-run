import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Practice Run',
  description:
    'A reflective simulation prototype for career reflection and resilience in family medicine.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link href="/" className="site-brand">
              Practice Run
            </Link>
            <nav className="site-nav">
              <Link href="/onboarding">New run</Link>
              <Link href="/game">Current run</Link>
              <Link href="/content-preview">Content</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
