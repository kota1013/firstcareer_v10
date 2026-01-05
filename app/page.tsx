import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg">
      {/* ヘッダー */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                ファーストキャリア診断
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* ヒーローセクション */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            無料診断 / 所要時間約5分
          </div>

          <h2 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            あなたに合った<br className="sm:hidden" />
            <span className="text-gradient">ファーストキャリア</span>を<br className="sm:hidden" />
            見つけよう
          </h2>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-3 font-medium">
            才能判定ではなく、<span className="text-blue-600 font-semibold">「消耗しやすさ」</span>から考える
          </p>
          <p className="text-lg text-gray-500 mb-12">
            役割や環境で変わる。だから可能性を狭めない。
          </p>

          <div className="flex flex-col items-center gap-4">
            <Link href="/diagnosis" className="btn-primary text-lg px-12 py-5">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              無料で診断を始める
            </Link>
            <Link 
              href="/clusters" 
              className="text-gray-600 hover:text-blue-600 transition text-sm flex items-center gap-2 underline"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              仕事のタイプ（クラスター）について知る
            </Link>
          </div>
        </div>

        {/* 特徴カード */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="card p-8 animate-slide-up">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">断定しない</h3>
            <p className="text-gray-600 leading-relaxed">
              「向いてない」ではなく「今の状態では消耗しやすい」という表現で、可能性を狭めません
            </p>
          </div>

          <div className="card p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">役割で変わる</h3>
            <p className="text-gray-600 leading-relaxed">
              同じ職業でも役割次第で適性は変化。複数の選択肢を提示します
            </p>
          </div>

          <div className="card p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="font-bold text-xl mb-3 text-gray-900">14職業を網羅</h3>
            <p className="text-gray-600 leading-relaxed">
              コンサル、商社、メーカー、エンジニアなど主要キャリアを幅広くカバー
            </p>
          </div>
        </div>

        {/* 統計セクション */}
        <div className="card-elevated p-10 mb-20 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">21</div>
              <div className="text-gray-600 font-medium">質問数</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">14</div>
              <div className="text-gray-600 font-medium">職業カテゴリ</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">7</div>
              <div className="text-gray-600 font-medium">タイプ分類</div>
            </div>
          </div>
        </div>

        {/* 診断の流れ */}
        <div className="card-elevated p-10 mb-20">
          <h3 className="section-title text-center mb-12">診断の流れ</h3>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: '質問に回答',
                desc: '21問の質問に5段階で回答。最後の質問は優先したい価値観を2つ選択します',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                )
              },
              {
                step: '2',
                title: 'あなたのタイプを判定',
                desc: '8つの変数からクラスターを判定し、強み・消耗ポイントを明確化',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                )
              },
              {
                step: '3',
                title: '職業候補を確認',
                desc: '3〜5つの職業候補と、それぞれに向いている具体的な役割を表示',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                )
              },
              {
                step: '4',
                title: '詳細を深掘り',
                desc: '気になる職業の詳細ページで、リアルな仕事内容ときついポイントを確認',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                )
              }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h4 className="font-bold text-xl mb-2 text-gray-900">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex-shrink-0 hidden sm:block">
                  <svg className="w-10 h-10 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/diagnosis" className="btn-primary text-lg px-12 py-5">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            今すぐ無料で診断する
          </Link>
          <p className="text-gray-500 text-sm mt-4">
            登録不要 / 所要時間: 約5分
          </p>
        </div>
      </main>

      {/* フッター */}
      <footer className="bg-gray-900 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-white font-semibold text-lg">ファーストキャリア診断</span>
            </div>
            <p className="text-gray-400 text-sm">© 2024 ファーストキャリア診断. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
