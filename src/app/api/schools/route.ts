// src/app/api/schools/route.ts
import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';
import pool from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Helper: sanitize filenames (avoid special chars)
function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

// GET: return all schools
export async function GET() {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, address, city, state, contact, email_id, image FROM schools ORDER BY id DESC'
    );
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to fetch schools' }, { status: 500 });
  }
}


// POST: add a new school
export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const name = String(form.get('name') || '').trim();
    const address = String(form.get('address') || '').trim();
    const city = String(form.get('city') || '').trim();
    const state = String(form.get('state') || '').trim();
    const contact = String(form.get('contact') || '').trim();
    const email_id = String(form.get('email_id') || '').trim();
    const file = form.get('image');

    // Validate inputs
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email_id);
    const contactOk = /^\d{6,15}$/.test(contact);
    if (!name || !address || !city || !state || !contactOk || !emailOk || !file) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image is required' }, { status: 400 });
    }

    // Save image to /public/schoolImages
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    await fs.mkdir(uploadDir, { recursive: true });

    const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const ext = path.extname(file.name) || '.jpg';
    const filename = sanitizeFilename(`${unique}${ext}`);
    const filepath = path.join(uploadDir, filename);

    await fs.writeFile(filepath, buffer);

    const imagePath = `/schoolImages/${filename}`;

    // Insert into MySQL
    await pool.query(
      'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, city, state, contact, imagePath, email_id]
    );

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to save school' }, { status: 500 });
  }
}
