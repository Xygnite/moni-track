import { requireAdmin } from '@/lib/session';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <div className="screen-head"><h1>Admin</h1></div>
      {children}
    </>
  );
}
