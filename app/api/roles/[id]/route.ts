import { NextRequest, NextResponse } from 'next/server';
import { jobs } from '@/data/jobs';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // すべての役割から該当IDを検索
  for (const job of jobs) {
    const role = job.roles.find(r => r.id === params.id);
    if (role) {
      return NextResponse.json({ ...role, jobId: job.id, jobName: job.name });
    }
  }
  
  return NextResponse.json(
    { error: '役割が見つかりません' },
    { status: 404 }
  );
}
