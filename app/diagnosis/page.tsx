import Link from 'next/link';

export default function DiagnosisIntro() {
  return (
    <div className="min-h-screen gradient-bg">
      <header className="bg-white/80 backdrop-blur-md shadow-sm">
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card-elevated p-8 sm:p-12 animate-fade-in">
          {/* タイトル */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              診断を始める前に
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              診断の進め方
            </h1>
            <p className="text-gray-600">
              約5分で完了します。リラックスして回答してください。
            </p>
          </div>

          {/* 考え方 */}
          <div className="alert alert-info mb-8">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <div>
                <p className="font-semibold mb-2">💡 この診断の考え方</p>
                <p className="text-sm leading-relaxed">
                  これは才能判定ではありません。<br />
                  「今の状態で、どの職業・役割だと消耗しやすいか」を確認するものです。<br />
                  役割や環境が変われば、適性も変わります。
                </p>
              </div>
            </div>
          </div>

          {/* 回答のルール */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              回答のルール
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '📝', title: '全21問', desc: 'Q1〜Q20は5段階、Q21は2つ選択' },
                { icon: '⏱️', title: '所要時間', desc: '約5分（途中で戻ることも可能）' },
                { icon: '💭', title: '直感でOK', desc: '正解はありません。素直に答えてください' },
                { icon: '🎯', title: '10問目', desc: '励ましメッセージが表示されます' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5段階の目安 */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
              5段階評価の目安
            </h2>
            <div className="space-y-3">
              {[
                { num: 5, label: 'とても当てはまる', color: 'bg-emerald-500' },
                { num: 4, label: 'やや当てはまる', color: 'bg-blue-500' },
                { num: 3, label: 'どちらともいえない', color: 'bg-gray-400' },
                { num: 2, label: 'あまり当てはまらない', color: 'bg-orange-500' },
                { num: 1, label: 'まったく当てはまらない', color: 'bg-red-500' }
              ].map((item) => (
                <div key={item.num} className="flex items-center gap-4 p-3 bg-white border-2 border-gray-100 rounded-xl">
                  <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm`}>
                    {item.num}
                  </div>
                  <span className="font-medium text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 注意事項 */}
          <div className="alert alert-warning mb-10">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="font-semibold mb-2">⚠️ 注意事項</p>
                <ul className="text-sm space-y-1">
                  <li>• すべての質問に回答しないと、次に進めません</li>
                  <li>• 「戻る」ボタンで前の質問に戻れます</li>
                  <li>• 結果は参考情報です。最終的な判断はご自身で行ってください</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/diagnosis/q" className="btn-primary text-lg px-12 py-5">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              診断を開始する
            </Link>
            <p className="text-gray-500 text-sm mt-4">
              準備ができたらボタンを押してください
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
