import { NextRequest, NextResponse } from 'next/server';
import { diagnose } from '@/lib/diagnosis';
import { DiagnosisAnswers } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const answers: DiagnosisAnswers = body.answers;
    
    if (!answers) {
      return NextResponse.json(
        { error: '回答データが不正です' },
        { status: 400 }
      );
    }
    
    const result = diagnose(answers);
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('Diagnosis error:', error);
    return NextResponse.json(
      { error: '診断処理に失敗しました' },
      { status: 500 }
    );
  }
}
