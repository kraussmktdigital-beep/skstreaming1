import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'SK STREAMING — Seu espaço, sua comunidade',
  description: 'Uma nova casa para criadores e comunidades ao vivo.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
