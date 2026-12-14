import type { Metadata, Viewport } from 'next';
import '@fontsource/great-vibes/400.css';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/amiri/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Huraira & Mawra wedding invite',
  description:
    'You are invited to the wedding celebrations of Mr & Mrs Dr Huraira: Mehndi 24 Dec, Sehra Bandi & Barat 25 Dec, Walima 26 Dec 2026 at Royal Palace, Tandliawala.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7e3e6',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="locked">{children}</body>
    </html>
  );
}
