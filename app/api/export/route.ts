import { currentUser } from '@/lib/session';
import { backupToCsv, exportBackup } from '@/lib/backup';

export async function GET(request: Request): Promise<Response> {
  const me = await currentUser();
  if (!me) return new Response('Log in first', { status: 401 });
  const csv = new URL(request.url).searchParams.get('format') === 'csv';
  const backup = await exportBackup(me.id);
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv ? backupToCsv(backup) : JSON.stringify(backup, null, 1), {
    headers: {
      'content-type': csv ? 'text/csv; charset=utf-8' : 'application/json; charset=utf-8',
      'content-disposition': `attachment; filename="moni-track-${stamp}.${csv ? 'csv' : 'json'}"`,
      'cache-control': 'no-store',
    },
  });
}
