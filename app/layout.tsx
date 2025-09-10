import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'UniverseEx',
  description: 'Explore as incríveis imagens de Marte capturadas pelos Rovers da NASA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}