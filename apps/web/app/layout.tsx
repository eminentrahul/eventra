import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Eventra — Discover events near you',
  description: 'Conferences, concerts, workshops and community events. Separate interfaces for attendees, organizers and admins.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap">
            <a className="logo" href="/">Event<span>ra</span></a>
            <nav className="main-nav">
              <a href="/">Discover</a>
              <a href="/organizer">Organizer Studio</a>
              <a href="/admin">Admin Console</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="wrap">
            <span><b>Eventra</b> — events, beautifully organized.</span>
            <span>Web · Android · iOS · 9 microservices</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
