'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Job, Role } from '@/types';
import { companyExamples, scheduleTimelines, TimelineItem } from '@/data/companyExamples';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'roles'>('overview');

  useEffect(() => {
    if (!params.id) return;

    fetch(`/api/jobs/${params.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Job not found');
        return res.json();
      })
      .then(data => {
        setJob(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load job:', err);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">職業が見つかりません</h1>
          <p className="text-gray-600 mb-6">指定された職業情報は存在しません</p>
          <Link href="/" className="btn-primary">
            トップに戻る
          </Link>
        </div>
      </div>
    );
  }

  const getJobNameInJapanese = (jobId: string): string => {
    const jobMap: Record<string, string> = {
      'bank': '銀行(総合職)',
      'insurance': '保険(個人営業)',
      'maker_planning': 'メーカー企画',
      'management': '経営企画',
      'btob_sales': '法人営業(BtoB)',
      'accounting': '会計コンサル',
      'legal': '法務・コンプライアンス',
      'it_consult': 'ITコンサル',
      'strategy_consult': '戦略コンサル',
      'trading': '総合商社',
      'public': '公務員・インフラ',
      'marketing': 'マーケティング企画',
      'engineer': 'エンジニア(ソフトウェア)',
      'data': 'データ・AI'
    };
    return jobMap[jobId] || jobId;
  };

  return (
    <div className="min-h-screen gradient-bg">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ファーストキャリア診断</span>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        {/* パンくず */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition">トップ</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900 font-medium">{job.name}</span>
        </nav>

        {/* タイトルセクション */}
        <div className="card-elevated p-8 mb-8">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                {job.name}
              </h1>
              <p className="text-xl text-gray-600">
                {job.shortDesc}
              </p>
            </div>
          </div>
        </div>

        {/* タブナビゲーション */}
        <div className="card mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                概要・リアル
              </div>
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`flex-1 px-6 py-4 font-semibold transition-all ${
                activeTab === 'roles'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                役割で分岐
              </div>
            </button>
          </div>
        </div>

        {/* 概要タブ */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* 一言で言うと */}
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
                一言で言うと
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {job.sections.summary}
              </p>
            </div>

            {/* 仕事のリアル */}
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                1日のスケジュール例
              </h2>
              
              {/* タイムライン */}
              {scheduleTimelines[job.id] && (
                <div className="relative pl-8 space-y-6">
                  {/* 縦線 */}
                  <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-indigo-300 via-blue-300 to-indigo-200"></div>
                  
                  {scheduleTimelines[job.id].map((item: TimelineItem, idx: number) => (
                    <div key={idx} className="relative">
                      {/* 時刻ドット */}
                      <div className={`absolute -left-8 w-6 h-6 rounded-full border-4 border-white ${
                        item.type === 'meeting' ? 'bg-blue-500' :
                        item.type === 'break' ? 'bg-green-500' :
                        item.type === 'intense' ? 'bg-red-500' :
                        'bg-indigo-500'
                      } shadow-md`}></div>
                      
                      {/* コンテンツ */}
                      <div className={`p-4 rounded-xl transition-all hover:shadow-md ${
                        item.type === 'break' ? 'bg-green-50 border border-green-200' :
                        item.type === 'intense' ? 'bg-red-50 border border-red-200' :
                        'bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100'
                      }`}>
                        <div className="flex items-baseline gap-3 mb-1">
                          <span className="text-sm font-bold text-indigo-900 font-mono">{item.time}</span>
                          <span className="font-semibold text-gray-900">{item.title}</span>
                        </div>
                        {item.description && (
                          <p className="text-sm text-gray-600 ml-16">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* 凡例 */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                    <span className="text-gray-600">通常業務</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600">会議</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-600">休憩</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">高負荷</span>
                  </div>
                </div>
              </div>
            </div>

            {/* きついポイント */}
            <div className="card-elevated p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                きついポイント（体感翻訳）
              </h2>
              <div className="bg-orange-50 p-6 rounded-xl">
                <div className="text-gray-800 whitespace-pre-line leading-relaxed space-y-2">
                  {job.sections.painPoints.split('\n').map((line, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      {line.trim() && (
                        <>
                          <span className="text-orange-600 font-bold flex-shrink-0">•</span>
                          <span>{line.replace(/^[・•]\s*/, '')}</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 企業例セクション */}
            {companyExamples[job.id] && (
              <div className="card-elevated p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  この職業に含まれる代表的な企業例（※一例）
                </h2>
                
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl mb-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    {companyExamples[job.id].map((company, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-800">
                        <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-medium">{company}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="alert alert-warning">
                  <div className="flex gap-3">
                    <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-amber-900 mb-2">重要な注意事項</p>
                      <p className="text-sm text-amber-900 leading-relaxed">
                        企業や部署・役割によって仕事内容や求められる耐性は大きく異なります。<br />
                        この診断は特定の企業への適性や内定可能性を示すものではありません。<br />
                        あくまで職業カテゴリの理解を深めるための参考情報としてご活用ください。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 役割タブ */}
        {activeTab === 'roles' && (
          <div className="space-y-6">
            <div className="alert alert-info mb-6">
              <div className="flex gap-3">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold text-blue-900 mb-1">💡 役割による違い</p>
                  <p className="text-sm text-blue-800">
                    同じ職業でも、担当する役割によって求められる能力が変わります。<br />
                    カードをクリックすると詳細が表示されます。
                  </p>
                </div>
              </div>
            </div>

            {job.roles.map((role, idx) => (
              <div
                key={role.id}
                className="card-elevated hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() => setSelectedRole(selectedRole?.id === role.id ? null : role)}
                  className="w-full p-6 text-left"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
                          {idx + 1}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {role.name}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-lg ml-13">
                        {role.shortDesc}
                      </p>
                    </div>
                    <svg
                      className={`w-6 h-6 text-gray-400 flex-shrink-0 ml-4 transition-transform ${
                        selectedRole?.id === role.id ? 'transform rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* 展開コンテンツ */}
                {selectedRole?.id === role.id && (
                  <div className="px-6 pb-6 animate-slide-up">
                    <div className="pt-6 border-t border-gray-200">
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                        <h4 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          この役割で求められる能力水準
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {[
                            { key: 'V1', label: '構造化力' },
                            { key: 'V2', label: '正確性' },
                            { key: 'V3', label: 'やり切り力' },
                            { key: 'V4', label: '変化対応力' },
                            { key: 'V5', label: '調整力' },
                            { key: 'V6', label: '説得力' },
                            { key: 'V7', label: 'FB耐性' },
                            { key: 'V8', label: '学習力' }
                          ].map(v => {
                            const value = role.required[v.key as keyof typeof role.required];
                            const isBlocker = role.blockers.includes(v.key as keyof import('@/types').VariableScore);
                            return (
                              <div
                                key={v.key}
                                className={`p-3 rounded-lg ${
                                  isBlocker ? 'bg-red-100 border-2 border-red-300' : 'bg-white'
                                }`}
                              >
                                <div className="text-xs text-gray-600 mb-1">{v.label}</div>
                                <div className={`text-2xl font-bold ${
                                  isBlocker ? 'text-red-700' : 'text-blue-600'
                                }`}>
                                  {value.toFixed(1)}
                                  {isBlocker && <span className="text-xs ml-1">⚠️</span>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        {role.blockers.length > 0 && (
                          <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 rounded">
                            <p className="text-red-900 text-sm font-semibold">
                              ⚠️ 特に重要な能力: {role.blockers.join(', ')}
                            </p>
                            <p className="text-red-800 text-xs mt-1">
                              これらの能力が不足すると、業務の遂行が困難になる可能性があります
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 次に見るべき選択肢 */}
        <div className="card-elevated p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            次に見るべき選択肢
          </h2>
          <div className="space-y-4">
            {job.nextLinks.map((link, idx) => (
              <Link
                key={idx}
                href={`/jobs/${link.jobId}`}
                className="block p-5 bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-500 rounded-xl hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition">
                      {getJobNameInJapanese(link.jobId)}
                    </div>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-purple-700">理由:</span> {link.why}
                    </p>
                  </div>
                  <svg className="w-6 h-6 text-purple-400 group-hover:text-purple-600 transition flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ナビゲーションボタン */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-between">
          <button
            onClick={() => router.back()}
            className="btn-secondary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            戻る
          </button>
          <Link href="/diagnosis" className="btn-primary">
            もう一度診断する
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </Link>
        </div>
      </main>
    </div>
  );
}
