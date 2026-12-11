import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeutschB1 — Luyện thi Goethe B1',
  description: 'Nền tảng luyện thi Goethe-Zertifikat B1 dành cho người Việt.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
