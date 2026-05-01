import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kairus Admin',
  description: 'Kairus Admin Panel',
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
