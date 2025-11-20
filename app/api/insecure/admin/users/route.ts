import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { decodeToken } from '@/lib/auth';

// Vulnerability: uses jwt.decode() and never verifies signature.
export async function GET(request: Request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ error: 'Missing token' }, { status: 401 });
  }

  const decoded: any = decodeToken(token);
  if (!decoded || decoded.role !== 'admin') {
    return NextResponse.json({ error: 'Admin role required (decode only)' }, { status: 403 });
  }

  const users = await prisma.user.findMany({ select: { id: true, email: true, role: true } });
  return NextResponse.json({ users, decoded });
}
