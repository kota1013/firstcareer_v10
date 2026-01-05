'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PreferenceScore } from '@/types';
import { preferenceQuestions, PreferenceQuestion } from '@/data/preferences';

export default function PreferencesPage() {
  const router = useRouter();
  const [preferences, setPreferences] = useState<PreferenceScore>({
    P1: 3,
    P2: 3,
    P3: 3,
    P4: 3,
    P5: 3
  });

  const handleSliderChange = (key: keyof PreferenceScore, value: number) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    // 既存の診断回答を取得
    const existingAnswers = sessionStorage.getItem('diagnosisAnswers');
    if (!existingAnswers) {
      alert('診断データが見つかりません。最初からやり直してください。');
      router.push('/diagnosis');
      return;
    }

    // 希望プロファイルを追加
    const answers = JSON.parse(existingAnswers);
    answers.preferences = preferences;
    sessionStorage.setItem('diagnosisAnswers', JSON.stringify(answers));

    // 診断実行へ
    router.push('/diagnosis/result');
  };

  const getScoreLabel = (score: number): string => {
    const labels = ['重視しない', 'やや重視しない', 'どちらでもない', 'やや重視する', '非常に重視する'];
    return labels[score - 1];
  };

  const getScoreColor = (score: number): string => {
    if (score <= 2) return 'text-gray-500';
    if (score === 3) return 'text-gray-700';
    if (score === 4) return 'text-indigo-600';
    return 'text-indigo-700 font-bold';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            最後のステップ
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            あなたの希望を教えてください
          </h1>
          <p className="text-lg text-gray-600">
            キャリアで重視したいことを5段階で評価してください
          </p>
          <p className="text-sm text-gray-500 mt-2">
            ※ これにより、あなたの価値観に合った職業を優先的に提案します
          </p>
        </div>

        {/* 質問カード */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="space-y-10">
            {preferenceQuestions.map((q) => (
              <div key={q.id} className="border-b border-gray-200 pb-8 last:border-0 last:pb-0">
                {/* 質問文 */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {q.text}
                  </h3>
                  <p className="text-sm text-gray-600">{q.description}</p>
                </div>

                {/* スライダー */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">重視しない</span>
                    <span className={`text-lg font-bold ${getScoreColor(preferences[q.id])}`}>
                      {getScoreLabel(preferences[q.id])}
                    </span>
                    <span className="text-sm text-gray-500">非常に重視</span>
                  </div>
                  
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={preferences[q.id]}
                    onChange={(e) => handleSliderChange(q.id, parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, 
                        #e5e7eb 0%, 
                        #e5e7eb ${((preferences[q.id] - 1) / 4) * 100}%, 
                        #6366f1 ${((preferences[q.id] - 1) / 4) * 100}%, 
                        #6366f1 100%)`
                    }}
                  />
                  
                  {/* 目盛り */}
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                  </div>
                </div>

                {/* アイコン表示 */}
                <div className="mt-4 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 flex-1 rounded ${
                        level <= preferences[q.id]
                          ? 'bg-indigo-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 注意書き */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-amber-900">
              <p className="font-bold mb-1">重要なお知らせ</p>
              <p>
                これは「向き・不向き」ではなく、あなたの<strong>希望傾向</strong>を反映するためのものです。
                同じ職業でも、企業・部署・役割によって実態は大きく異なります。
              </p>
            </div>
          </div>
        </div>

        {/* 送信ボタン */}
        <div className="flex gap-4">
          <button
            onClick={() => router.back()}
            className="flex-1 bg-gray-200 text-gray-700 py-4 px-6 rounded-xl font-bold text-lg hover:bg-gray-300 transition-colors"
          >
            戻る
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
          >
            診断結果を見る →
          </button>
        </div>

        {/* 現在の設定プレビュー */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-2">現在の希望設定</p>
          <div className="flex justify-center gap-3 flex-wrap">
            {preferenceQuestions.map((q) => (
              <div key={q.id} className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                <span className="text-gray-600">{q.shortLabel}: </span>
                <span className="font-bold text-indigo-600">{preferences[q.id]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: #4f46e5;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(79, 70, 229, 0.4);
          transition: all 0.2s;
        }
        .slider::-webkit-slider-thumb:hover {
          background: #4338ca;
          transform: scale(1.2);
        }
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #4f46e5;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(79, 70, 229, 0.4);
          transition: all 0.2s;
        }
        .slider::-moz-range-thumb:hover {
          background: #4338ca;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}
