import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fitness Applied',
  description: 'Fitness Applied — online magazine, tools, and programs.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
