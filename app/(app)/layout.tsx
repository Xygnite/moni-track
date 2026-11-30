import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/session';
import TimeZoneSync from '@/components/TimeZoneSync';
import NavLinks from '@/components/NavLinks';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (!user.set_up) redirect('/welcome'); // first login: pick a currency and a first account
  const links = [
    { href: '/', label: 'Home' },
    { href: '/transactions', label: 'Activity' },
    { href: '/add', label: 'Add', className: 'nav-add' },
    { href: '/budgets', label: 'Budgets' },
    { href: '/settings', label: 'More' },
  ];
  return (
    <>
      <TimeZoneSync />
      <nav className="appnav" aria-label="Main">
        <div className="appnav-inner">
          <Link href="/" className="wordmark">Moni Track</Link>
          <NavLinks links={links} className="navlinks" />
        </div>
      </nav>
      <main className="page">{children}</main>
    </>
  );
}
