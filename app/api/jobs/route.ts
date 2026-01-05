import { NextRequest, NextResponse } from 'next/server';
import { jobs } from '@/data/jobs';

export async function GET(request: NextRequest) {
  return NextResponse.json(jobs);
}
