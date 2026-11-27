import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const main = Archivo({ subsets: ['latin'], variable: '--font-main' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono' });

export const metadata = {
  title: 'Kora Studio | Architecture and interiors in Bangalore',
  description: 'Homes, interiors and hospitality spaces shaped around light and local materials.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${main.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
