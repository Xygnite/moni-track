import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'node:fs';

// Vercel's Neon integration names it STORAGE_DATABASE_URL when the database is connected with the default prefix.
const url = process.env.DATABASE_URL || process.env.STORAGE_DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set (run `npx vercel env pull .env.local`)');
const sql = neon(url);
const statements = readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8')
  .split(';').map((s) => s.trim()).filter(Boolean);
for (const s of statements) await sql.query(s);
console.log(`Applied ${statements.length} statements.`);
