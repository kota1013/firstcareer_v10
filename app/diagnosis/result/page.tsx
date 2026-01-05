'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DiagnosisResult, JobMatch } from '@/types';
import { analyzePreferenceTrend } from '@/lib/hopeScore';
import { preferenceQuestions } from '@/data/preferences';

export default function DiagnosisResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAllJobs, setShowAllJobs] = useState(false);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const answersStr = sessionStorage.getItem('diagnosisAnswers');
        if (!answersStr) {
          alert('診断データが見つかりません');
          router.push('/diagnosis');
          return;
        }

        const answers = JSON.parse(answersStr);

        const response = await fetch('/api/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers })
        });

        if (!response.ok) {
          throw new Error('診断に失敗しました');
        }

        const diagnosisResult = await response.json();
        setResult(diagnosisResult);
        setLoading(false);
      } catch (error) {
        console.error('Result fetch error:', error);
        alert('診断結果の取得に失敗しました');
        router.push('/diagnosis');
      }
    };

    fetchResult();
  }, [router]);

  if (loading || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 font-medium">診断結果を作成中...</p>
        </div>
      </div>
    );
  }

  const preferenceTrend = analyzePreferenceTrend(result.preferences);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            診断完了
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
            あなたの診断結果
          </h1>
          <p className="text-lg text-gray-600">
            タイプ: <span className="font-bold text-indigo-700">{result.cluster.name}</span>
            <span className="mx-2 text-gray-400">·</span>
            希望傾向: <span className="font-bold text-purple-700">{preferenceTrend}</span>
          </p>
        </div>

        {/* クラスター情報 */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 mb-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">あなたのタイプ</h2>
          </div>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">{result.cluster.oneLiner}</p>
          
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
              <h3 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                <span className="text-xl">✓</span> 強み
              </h3>
              <ul className="space-y-2">
                {result.cluster.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
              <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
                <span className="text-xl">!</span> 消耗ポイント
              </h3>
              <ul className="space-y-2">
                {result.cluster.drains.map((d, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-amber-600 mt-0.5">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 希望プロファイル */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-lg border border-purple-100 p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">あなたの希望プロファイル</h2>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            以下の職業リストは、この希望傾向を反映して並べられています
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {preferenceQuestions.map((q) => {
              const score = result.preferences[q.id];
              const percentage = ((score - 1) / 4) * 100;
              const isHigh = score >= 4;
              return (
                <div key={q.id} className={`bg-white rounded-2xl p-4 shadow-sm border ${isHigh ? 'border-purple-300 ring-2 ring-purple-100' : 'border-gray-200'}`}>
                  <div className="text-xs text-gray-600 mb-2 font-medium">{q.shortLabel}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${isHigh ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-400'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className={`text-sm font-bold ${isHigh ? 'text-purple-700' : 'text-gray-700'}`}>{score}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* おすすめ職業ランキング */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">あなたにおすすめの職業</h2>
          </div>
          <p className="text-sm text-gray-600 mb-6 ml-15">
            希望傾向とスキル適性を総合して、上位10職業を表示しています
          </p>
          
          <div className="space-y-3">
            {result.matches.map((match, index) => (
              <JobCard key={match.job.id} match={match} rank={index + 1} router={router} />
            ))}
          </div>
        </div>

        {/* 全職業一覧 */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 mb-6">
          <button
            onClick={() => setShowAllJobs(!showAllJobs)}
            className="w-full flex items-center justify-between text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:from-gray-600 group-hover:to-gray-700 transition-all">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">全職業の判定結果を見る</h2>
            </div>
            <svg
              className={`w-6 h-6 text-gray-500 transition-transform ${showAllJobs ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showAllJobs && (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-gray-600 mb-4">
                全{result.allJobs.length}職業の判定結果です。これは才能判定ではなく、消耗しやすさの傾向です。
              </p>
              {result.allJobs.map((match) => (
                <AllJobRow key={match.job.id} match={match} />
              ))}
            </div>
          )}
        </div>

        {/* 注意書き */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <div className="text-sm text-amber-900 leading-relaxed">
              <p className="font-bold mb-2">重要なお知らせ</p>
              <p>
                これは「向き・不向き」の断定ではありません。同じ職業でも、<strong>企業・部署・役割によって実態は大きく異なります</strong>。
                この診断は、あなたが今の状態で消耗しやすい傾向を示すものです。環境や成長により、適性は変化します。
              </p>
            </div>
          </div>
        </div>

        {/* アクションボタン */}
        <div className="flex gap-4">
          <button
            onClick={() => router.push('/')}
            className="flex-1 bg-gray-100 text-gray-700 py-4 px-6 rounded-2xl font-semibold text-lg hover:bg-gray-200 transition-all shadow-sm"
          >
            トップに戻る
          </button>
          <button
            onClick={() => {
              sessionStorage.clear();
              router.push('/diagnosis');
            }}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            もう一度診断する
          </button>
        </div>
      </div>
    </div>
  );
}

// 職業カードコンポーネント
function JobCard({ match, rank, router }: { match: JobMatch; rank: number; router: any }) {
  const getLabelStyle = (label: string) => {
    switch (label) {
      case '成立': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case '努力が必要': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case '消耗リスク高': return 'bg-orange-100 text-orange-700 border-orange-200';
      case '非推奨': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getRankDisplay = (rank: number) => {
    if (rank === 1) return <span className="text-3xl">🥇</span>;
    if (rank === 2) return <span className="text-3xl">🥈</span>;
    if (rank === 3) return <span className="text-3xl">🥉</span>;
    return <span className="text-lg font-bold text-indigo-600">#{rank}</span>;
  };

  return (
    <div 
      onClick={() => router.push(`/jobs/${match.job.id}`)}
      className="border-2 border-gray-200 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer bg-white"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex-shrink-0">{getRankDisplay(rank)}</div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{match.job.name}</h3>
            <p className="text-sm text-gray-600">{match.job.shortDesc}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getLabelStyle(match.label)} flex-shrink-0`}>
          {match.label}
        </span>
      </div>

      {match.hopeReason && (
        <div className="bg-purple-50 rounded-xl p-3 mb-2 border border-purple-100">
          <p className="text-sm text-purple-900">
            <span className="font-semibold">💫 希望マッチ: </span>
            {match.hopeReason}
          </p>
        </div>
      )}

      {match.reasons.length > 0 && (
        <div className="bg-blue-50 rounded-xl p-3 mb-3 border border-blue-100">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">✓ スキル適性: </span>
            {match.reasons.join('、')}
          </p>
        </div>
      )}

      {match.hopeScore !== undefined && (
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600 flex-shrink-0">希望一致度</span>
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
              style={{ width: `${match.hopeScore * 100}%` }}
            />
          </div>
          <span className="text-sm font-bold text-purple-700 flex-shrink-0">{Math.round(match.hopeScore * 100)}%</span>
        </div>
      )}
    </div>
  );
}

// 全職業一覧行コンポーネント
function AllJobRow({ match }: { match: JobMatch }) {
  const getLabelStyle = (label: string) => {
    switch (label) {
      case '成立': return 'bg-emerald-100 text-emerald-700';
      case '努力が必要': return 'bg-yellow-100 text-yellow-700';
      case '消耗リスク高': return 'bg-orange-100 text-orange-700';
      case '非推奨': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{match.job.name}</h4>
        <p className="text-xs text-gray-600 mt-0.5">{match.job.shortDesc}</p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        {match.hopeScore !== undefined && (
          <span className="text-xs text-gray-600">
            {Math.round(match.hopeScore * 100)}%
          </span>
        )}
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLabelStyle(match.label)}`}>
          {match.label}
        </span>
      </div>
    </div>
  );
}
