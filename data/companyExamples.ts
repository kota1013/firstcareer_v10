// 職業ごとの代表的な企業例
export const companyExamples: Record<string, string[]> = {
  bank: [
    '三菱UFJ銀行',
    '三井住友銀行',
    'みずほ銀行',
    'りそな銀行',
    '三井住友信託銀行',
    '地方銀行各社'
  ],
  insurance: [
    '日本生命保険',
    '第一生命保険',
    '明治安田生命保険',
    '住友生命保険',
    'かんぽ生命保険',
    '損害保険会社各社'
  ],
  maker_planning: [
    'トヨタ自動車',
    'ソニーグループ',
    'パナソニック',
    '日立製作所',
    '富士通',
    'キーエンス',
    '各種メーカー企画部門'
  ],
  management: [
    '各種大企業の経営企画部門',
    '持株会社の戦略部門',
    '事業会社の企画部門'
  ],
  btob_sales: [
    'キーエンス',
    '富士通',
    'NEC',
    '大塚商会',
    'リクルート',
    '各種BtoB企業'
  ],
  accounting: [
    'EY新日本有限責任監査法人',
    '有限責任監査法人トーマツ',
    'PwC Japan',
    'KPMG',
    '各種監査法人・会計事務所'
  ],
  legal: [
    '各種企業の法務部門',
    '法律事務所',
    'コンプライアンス部門'
  ],
  it_consult: [
    'アクセンチュア',
    'デロイト トーマツ コンサルティング',
    'PwCコンサルティング',
    'NTTデータ',
    '野村総合研究所',
    'アビームコンサルティング'
  ],
  strategy_consult: [
    'マッキンゼー・アンド・カンパニー',
    'ボストン コンサルティング グループ',
    'ベイン・アンド・カンパニー',
    'A.T.カーニー',
    'ローランド・ベルガー',
    'Strategy&'
  ],
  trading: [
    '三菱商事',
    '三井物産',
    '伊藤忠商事',
    '住友商事',
    '丸紅',
    '豊田通商',
    '双日'
  ],
  public: [
    '中央省庁',
    '地方自治体',
    '独立行政法人',
    '電力会社',
    'ガス会社',
    '鉄道会社'
  ],
  marketing: [
    '各種企業のマーケティング部門',
    '広告代理店',
    'デジタルマーケティング会社',
    'ブランドコンサルティング会社'
  ],
  engineer: [
    'Google',
    'LINE',
    'サイバーエージェント',
    'DeNA',
    'メルカリ',
    '楽天グループ',
    'Yahoo! JAPAN',
    '各種IT企業'
  ],
  data: [
    'Google',
    'LINE',
    'メルカリ',
    'SmartNews',
    'Preferred Networks',
    'リクルート',
    '各種AI/データ分析企業'
  ]
};

// タイムラインデータ（時刻、タイトル、説明）
export interface TimelineItem {
  time: string;
  title: string;
  description?: string;
  type?: 'work' | 'meeting' | 'break' | 'intense';
}

export const scheduleTimelines: Record<string, TimelineItem[]> = {
  bank: [
    { time: '08:30', title: '出社・朝礼', type: 'meeting' },
    { time: '09:00', title: '法人顧客訪問', description: '融資提案や定期訪問', type: 'work' },
    { time: '12:00', title: '昼休憩', type: 'break' },
    { time: '13:00', title: '稟議書作成', description: '融資案件の書類作成', type: 'work' },
    { time: '15:00', title: '審査部門との調整', description: '案件の進捗確認', type: 'meeting' },
    { time: '17:00', title: '支店での営業会議', type: 'meeting' },
    { time: '18:30', title: '退社（繁忙期は残業）', type: 'work' }
  ],
  insurance: [
    { time: '09:00', title: '朝の計画確認', type: 'work' },
    { time: '10:00', title: '既存顧客フォロー', description: '契約後のサポート訪問', type: 'work' },
    { time: '12:00', title: '昼休憩', type: 'break' },
    { time: '13:30', title: '新規見込み客との面談', description: 'ニーズヒアリングと提案', type: 'meeting' },
    { time: '16:00', title: '提案書作成', description: '次回面談の資料準備', type: 'work' },
    { time: '18:00', title: '事務作業・報告', type: 'work' },
    { time: '19:00', title: '退社（顧客都合で夜訪問もあり）', type: 'work' }
  ],
  maker_planning: [
    { time: '09:00', title: '市場調査データ分析', description: 'トレンドや競合の確認', type: 'work' },
    { time: '11:00', title: '企画会議', description: '新商品のアイデア討議', type: 'meeting' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: '開発部門と仕様調整', description: '実現可能性の確認', type: 'meeting' },
    { time: '15:30', title: '営業部門への説明', description: '商品コンセプトの共有', type: 'meeting' },
    { time: '17:00', title: '企画書のブラッシュアップ', type: 'work' },
    { time: '19:00', title: '退社', type: 'work' }
  ],
  management: [
    { time: '08:30', title: '経営会議資料の最終確認', type: 'work' },
    { time: '10:00', title: '経営会議', description: '戦略の報告とディスカッション', type: 'meeting' },
    { time: '12:00', title: '昼休憩', type: 'break' },
    { time: '13:00', title: '事業部門ヒアリング', description: '現場の課題把握', type: 'meeting' },
    { time: '15:00', title: '財務データ分析', description: '予算進捗の確認', type: 'work' },
    { time: '17:00', title: 'M&A案件の検討', type: 'work' },
    { time: '19:00', title: '退社（案件により残業）', type: 'work' }
  ],
  btob_sales: [
    { time: '09:00', title: '顧客訪問準備', description: '提案内容の最終確認', type: 'work' },
    { time: '10:00', title: '顧客訪問・提案', description: 'ニーズヒアリングと提案', type: 'meeting' },
    { time: '12:00', title: '昼食（移動中）', type: 'break' },
    { time: '13:30', title: '別の顧客訪問', description: 'フォローアップ', type: 'meeting' },
    { time: '15:30', title: '見積作成', description: '提案内容の価格算出', type: 'work' },
    { time: '17:00', title: '社内調整', description: '在庫確認や納期調整', type: 'work' },
    { time: '18:30', title: '案件進捗管理', type: 'work' },
    { time: '19:30', title: '退社', type: 'work' }
  ],
  accounting: [
    { time: '08:30', title: 'チーム朝会', type: 'meeting' },
    { time: '09:00', title: 'クライアント往査', description: '資料の確認作業', type: 'work' },
    { time: '12:00', title: '昼休憩', type: 'break' },
    { time: '13:00', title: '監査調書作成', description: '往査結果の整理', type: 'work' },
    { time: '16:00', title: 'クライアントとの打合せ', description: '疑問点の確認', type: 'meeting' },
    { time: '18:00', title: 'チーム内レビュー', description: '調書のチェック', type: 'meeting' },
    { time: '21:00', title: '退社（繁忙期は深夜まで）', type: 'intense' }
  ],
  legal: [
    { time: '09:00', title: '契約書レビュー', description: 'リスク確認と修正案作成', type: 'work' },
    { time: '11:00', title: '事業部門との相談対応', description: '法的観点からのアドバイス', type: 'meeting' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: '規程改定作業', description: '社内ルールの見直し', type: 'work' },
    { time: '15:30', title: '外部弁護士との打合せ', description: '訴訟案件の相談', type: 'meeting' },
    { time: '17:00', title: '法律調査', description: '新規事業の法的検討', type: 'work' },
    { time: '19:00', title: '退社（緊急案件で残業もあり）', type: 'work' }
  ],
  it_consult: [
    { time: '09:00', title: 'クライアントとの要件定義MTG', description: 'ニーズの深掘り', type: 'meeting' },
    { time: '11:00', title: '要件整理', description: 'ヒアリング内容の構造化', type: 'work' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: 'ベンダー調整', description: '開発体制の確認', type: 'meeting' },
    { time: '15:00', title: '提案資料作成', description: '次回提案の準備', type: 'work' },
    { time: '17:00', title: 'プロジェクト進捗会議', type: 'meeting' },
    { time: '19:00', title: '資料ブラッシュアップ', type: 'work' },
    { time: '21:00', title: '退社（納期前は深夜もあり）', type: 'intense' }
  ],
  strategy_consult: [
    { time: '08:00', title: '朝の分析作業', description: '仮説検証のためのデータ分析', type: 'work' },
    { time: '12:00', title: '昼食（デスクで）', type: 'break' },
    { time: '13:00', title: '分析作業継続', type: 'work' },
    { time: '15:00', title: 'クライアント経営層へのプレゼン', description: '提案内容の説明', type: 'meeting' },
    { time: '17:00', title: 'フィードバック対応', description: '指摘事項の修正', type: 'intense' },
    { time: '20:00', title: '資料ブラッシュアップ', description: '経営層への再提出準備', type: 'intense' },
    { time: '24:00', title: '退社（深夜労働が日常的）', type: 'intense' }
  ],
  trading: [
    { time: '07:00', title: '海外拠点とのTV会議', description: '時差対応', type: 'meeting' },
    { time: '09:00', title: 'マーケット情報確認', description: '相場や市況のチェック', type: 'work' },
    { time: '12:00', title: '昼休憩（短時間）', type: 'break' },
    { time: '13:00', title: '投資案件の精査', description: 'デューデリジェンス', type: 'work' },
    { time: '15:00', title: 'パートナー企業との交渉', type: 'meeting' },
    { time: '17:00', title: '社内決裁資料作成', type: 'work' },
    { time: '19:00', title: '夜の会食（顧客接待）', type: 'meeting' },
    { time: '22:00', title: '帰社・メール対応', type: 'work' }
  ],
  public: [
    { time: '08:30', title: '出勤・朝礼', type: 'meeting' },
    { time: '09:00', title: '窓口対応', description: '市民からの問い合わせ対応', type: 'work' },
    { time: '11:00', title: '申請書類の確認', description: '内容チェックと処理', type: 'work' },
    { time: '12:00', title: '昼休憩', type: 'break' },
    { time: '13:00', title: '制度企画の会議', description: '政策立案の検討', type: 'meeting' },
    { time: '15:00', title: '議会対応準備', description: '質問への回答資料作成', type: 'work' },
    { time: '17:00', title: '事務処理', type: 'work' },
    { time: '17:30', title: '退社（基本定時）', type: 'work' }
  ],
  marketing: [
    { time: '09:00', title: 'キャンペーン効果分析', description: '数値データの確認', type: 'work' },
    { time: '11:00', title: 'マーケティング会議', description: '戦略の進捗確認', type: 'meeting' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: '広告代理店との打合せ', description: 'クリエイティブの確認', type: 'meeting' },
    { time: '15:30', title: 'SNS投稿内容の検討', description: 'コンテンツ企画', type: 'work' },
    { time: '17:00', title: '次期戦略の企画', description: '新キャンペーンの立案', type: 'work' },
    { time: '19:00', title: '退社', type: 'work' }
  ],
  engineer: [
    { time: '10:00', title: '出社・スタンドアップMTG', description: '進捗共有（短時間）', type: 'meeting' },
    { time: '10:15', title: 'コードレビュー', description: '他メンバーのコード確認', type: 'work' },
    { time: '11:00', title: '実装作業', description: '新機能の開発', type: 'work' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: '設計MTG', description: 'アーキテクチャの検討', type: 'meeting' },
    { time: '15:00', title: '実装・テスト', description: 'バグ修正と動作確認', type: 'work' },
    { time: '17:00', title: '技術調査', description: '新しいライブラリの検証', type: 'work' },
    { time: '19:00', title: '退社（納期前は残業）', type: 'work' }
  ],
  data: [
    { time: '10:00', title: 'データ確認', description: 'ダッシュボードのチェック', type: 'work' },
    { time: '11:00', title: 'データ前処理', description: 'クレンジングと整形', type: 'work' },
    { time: '12:30', title: '昼休憩', type: 'break' },
    { time: '13:30', title: 'モデル構築', description: '機械学習モデルの開発', type: 'work' },
    { time: '15:30', title: '精度改善', description: 'パラメータチューニング', type: 'work' },
    { time: '17:00', title: 'ビジネス部門への報告', description: '分析結果の説明', type: 'meeting' },
    { time: '18:30', title: '技術論文読み', description: '最新手法のキャッチアップ', type: 'work' },
    { time: '20:00', title: '退社', type: 'work' }
  ]
};
