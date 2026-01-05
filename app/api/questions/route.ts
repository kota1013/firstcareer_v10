import { NextRequest, NextResponse } from 'next/server';
import { questions } from '@/data/questions';

export async function GET(request: NextRequest) {
  return NextResponse.json(questions);
}
