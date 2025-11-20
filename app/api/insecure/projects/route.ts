import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { decodeToken } from '@/lib/auth';

// Vulnerability: no owner filtering, any token can view all projects.
export async function GET(request: Request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ error: 'Missing token' }, { status: 401 });
  }

  const decoded = decodeToken(token);
  const projects = await prisma.project.findMany({
    include: { owner: { select: { email: true, id: true } } },
    orderBy: { id: 'asc' }
  });

  return NextResponse.json({ projects, decoded });
}
