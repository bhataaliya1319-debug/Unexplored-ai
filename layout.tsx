import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Unexplored — Intelligence without boundaries',
  description: 'Explore ideas, solve problems, and discover what is possible.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
