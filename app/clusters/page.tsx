import Link from 'next/link';

export default function ClustersPage() {
  const clusters = [
    {
      id: 'C1',
      name: '思考・分析型',
      description: '考えることで価値を出すタイプ',
      jobExamples: ['戦略コンサル', '経営企画', '会計コンサル', 'データアナリスト']
    },
    {
      id: 'C2',
      name: '調整・推進型',
      description: '人と物事を前に進めるタイプ',
      jobExamples: ['ITコンサル', 'メーカー企画', 'プロジェクトマネージャー', 'PMO']
    },
    {
      id: 'C3',
      name: '対人・説得型',
      description: '人との関係性で成果を出すタイプ',
      jobExamples: ['法人営業', '銀行営業', '保険営業', 'リクルーター']
    },
    {
      id: 'C4',
      name: '企画・創造型',
      description: '新しい形を考え、作るタイプ',
      jobExamples: ['メーカー企画', 'マーケティング企画', '事業企画', '商品企画']
    },
    {
      id: 'C5',
      name: '実行・技術型',
      description: '作る・積み上げることで価値を出すタイプ',
      jobExamples: ['ソフトウェアエンジニア', 'データサイエンティスト', 'AI/ML開発']
    },
    {
      id: 'C6',
      name: '安定・運用型',
      description: '安定した運用で社会を支えるタイプ',
      jobExamples: ['公務員', 'インフラ運営', '銀行本部', '品質管理']
    },
    {
      id: 'C7',
      name: '挑戦・高負荷型',
      description: '負荷が高い環境でも前に進めるタイプ',
      jobExamples: ['戦略コンサル', '総合商社', 'スタートアップ', '投資銀行']
    }
  ];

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
          <span className="text-gray-900 font-medium">仕事のタイプについて</span>
        </nav>

        {/* タイトル */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            仕事のタイプ（クラスター）について
          </h1>
          <p className="text-lg text-gray-600">
            自分の傾向を知り、働き方を考えるヒントに
          </p>
        </div>

        {/* 冒頭説明 */}
        <div className="card-elevated p-8 mb-10">
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              このサービスは、<strong className="text-blue-600">才能を決めつけるものではありません</strong>。
              今のあなたの状態で、どのような仕事の場面で「消耗しやすいか／しにくいか」という傾向を見るためのものです。
            </p>
            <p>
              人は役割や環境、経験を重ねることで変化します。クラスター（タイプ）は、あくまで「今の傾向の分類」であり、
              あなたを固定するラベルではありません。
            </p>
            <div className="alert alert-info mt-6">
              <div className="flex gap-3">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold text-blue-900 mb-1">大切なこと</p>
                  <p className="text-sm text-blue-800">
                    クラスターは優劣ではありません。どのタイプも、それぞれの環境で価値を発揮できる可能性を持っています。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* クラスターとは何か */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            クラスターとは何か
          </h2>
          <div className="card p-6 bg-gradient-to-r from-indigo-50 to-blue-50">
            <div className="space-y-3 text-gray-700 leading-relaxed">
              <p>
                人が仕事で消耗しやすくなる要因には、ある程度のパターンがあります。
                それを整理したものが「クラスター」です。
              </p>
              <p>
                どれか1つに完全に当てはまる必要はなく、複数の傾向を持つこともあります。
                また、経験や環境の変化によって、傾向が変わることも自然なことです。
              </p>
            </div>
          </div>
        </div>

        {/* クラスター一覧 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            7つのクラスター
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {clusters.map((cluster, idx) => (
              <div 
                key={cluster.id} 
                className="card-elevated p-6 hover:shadow-2xl transition-all duration-300"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {cluster.name}
                    </h3>
                    <p className="text-gray-600">
                      {cluster.description}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    このタイプの人が多い職業例：
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cluster.jobExamples.map((job, jidx) => (
                      <span 
                        key={jidx}
                        className="inline-flex items-center px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-700"
                      >
                        {job}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    ※ あくまで一例です。職業や企業、役割によって大きく異なります。
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 補足説明 */}
        <div className="alert alert-warning mb-10">
          <div className="flex gap-3">
            <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-semibold text-amber-900 mb-2">クラスターの読み方</p>
              <ul className="text-sm text-amber-900 space-y-1">
                <li>• 上記の職業例は「このタイプの傾向を持つ人が多い」という参考情報です</li>
                <li>• 「あなたはこの職業に向いている」という意味ではありません</li>
                <li>• 同じ職業でも、役割・企業・部署によって求められる傾向は大きく変わります</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="card-elevated p-8 bg-gradient-to-r from-blue-50 to-indigo-50">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              自分の傾向を診断してみませんか？
            </h3>
            <p className="text-gray-600 mb-6">
              21問の質問に答えることで、あなたの今の傾向がわかります
            </p>
            <Link href="/diagnosis" className="btn-primary text-lg px-12 py-5">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              診断して自分の傾向を見る
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
