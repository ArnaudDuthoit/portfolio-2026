import type { Metadata } from 'next';
import NotFoundScreen from '@/components/NotFoundScreen';

// Page 404 : renvoie bien un code HTTP 404 (Next.js), donc jamais indexée par Google
export const metadata: Metadata = {
  title: 'Page introuvable (404) — Arnaud Duthoit',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundScreen />;
}
