import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ether Balance Checker',
  description: 'Check Ethereum account balance via MetaMask',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
