import type { ReactNode } from 'react';
import './globals.css';
export const metadata = { title: 'Travelina — Explore the planet', description: 'Amazing and unforgettable travel tours.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang='en'><body>{children}</body></html>;
}
