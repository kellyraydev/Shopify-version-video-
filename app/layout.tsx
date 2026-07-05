import type {Metadata} from 'next';
import { Inter, Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vennix Shopify Video Hero Generator',
  description: 'Design and generate premium Custom Liquid video hero sections for your Shopify store with high-end parallax effects, smooth transitions, and custom badges.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${plusJakarta.variable} ${jetbrains.variable}`}>
      <body suppressHydrationWarning className="bg-[#050505] text-white min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

