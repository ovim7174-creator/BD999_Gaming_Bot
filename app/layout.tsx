import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { AuthProvider } from '@/components/AuthProvider';
export const metadata: Metadata = { title: 'BD999 — Play. Connect. Win.', description: 'Games, live voice rooms, and the BD999 community.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><AuthProvider><SiteHeader/><main>{children}</main><footer className="footer">BD999 Gaming · Play fair. Have fun.</footer></AuthProvider></body></html>; }
