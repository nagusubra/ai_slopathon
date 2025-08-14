import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'AI Slopathon Hello World',
  description: 'Most over-engineered hello world'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
