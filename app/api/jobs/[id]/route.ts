import { NextRequest, NextResponse } from 'next/server';
import { jobs } from '@/data/jobs';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const job = jobs.find(j => j.id === params.id);
  
  if (!job) {
    return NextResponse.json(
      { error: '職業が見つかりません' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(job);
}
