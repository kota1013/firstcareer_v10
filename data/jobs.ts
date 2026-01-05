import { Job, Role } from '@/types';
import { jobPreferenceTags } from './jobPreferenceTags';

// 役割データ
const bankRoles: Role[] = [
  {
    id: 'bank_corporate',
    name: '法人営業型',
    shortDesc: '企業向けに融資や金融ソリューションを提案',
    required: { V1: 3, V2: 3, V3: 3, V4: 3, V5: 4, V6: 4, V7: 3, V8: 2 },
    blockers: ['V6']
  },
  {
    id: 'bank_retail',
    name: '個人営業型',
    shortDesc: '個人顧客へのローンや資産運用の提案',
    required: { V1: 2, V2: 3, V3: 3, V4: 2, V5: 3, V6: 4, V7: 3, V8: 2 },
    blockers: ['V6']
  },
  {
    id: 'bank_hq',
    name: '本部企画審査型',
    shortDesc: 'リスク管理や企画業務を担当',
    required: { V1: 4, V2: 4, V3: 3, V4: 2, V5: 3, V6: 2, V7: 3, V8: 2 },
    blockers: []
  }
];

const insuranceRoles: Role[] = [
  {
    id: 'insurance_new',
    name: '新規開拓型',
    shortDesc: '新規顧客を開拓し保険契約を獲得',
    required: { V1: 2, V2: 2, V3: 4, V4: 3, V5: 4, V6: 5, V7: 4, V8: 2 },
    blockers: ['V6', 'V7']
  },
  {
    id: 'insurance_existing',
    name: '既存深耕型',
    shortDesc: '既存顧客との関係を深め追加提案',
    required: { V1: 2, V2: 2, V3: 3, V4: 3, V5: 4, V6: 4, V7: 3, V8: 2 },
    blockers: ['V7']
  },
  {
    id: 'insurance_agency',
    name: '代理店型',
    shortDesc: '代理店との関係構築とサポート',
    required: { V1: 2, V2: 2, V3: 3, V4: 3, V5: 4, V6: 3, V7: 3, V8: 2 },
    blockers: []
  }
];

const makerRoles: Role[] = [
  {
    id: 'maker_product',
    name: '商品企画',
    shortDesc: '市場ニーズから商品コンセプトを企画',
    required: { V1: 5, V2: 3, V3: 3, V4: 4, V5: 4, V6: 3, V7: 3, V8: 3 },
    blockers: ['V1']
  },
  {
    id: 'maker_business',
    name: '事業企画',
    shortDesc: '事業戦略の立案と推進',
    required: { V1: 5, V2: 3, V3: 4, V4: 3, V5: 4, V6: 4, V7: 3, V8: 2 },
    blockers: ['V1', 'V5']
  },
  {
    id: 'maker_pm',
    name: '推進PM',
    shortDesc: 'プロジェクトの進行管理と調整',
    required: { V1: 3, V2: 3, V3: 4, V4: 4, V5: 5, V6: 3, V7: 3, V8: 2 },
    blockers: ['V5']
  }
];

const managementRoles: Role[] = [
  {
    id: 'mgmt_strategy',
    name: '戦略企画',
    shortDesc: '中長期の経営戦略を策定',
    required: { V1: 5, V2: 3, V3: 3, V4: 4, V5: 4, V6: 4, V7: 3, V8: 3 },
    blockers: ['V1']
  },
  {
    id: 'mgmt_finance',
    name: '財務企画',
    shortDesc: '予算管理や投資判断をサポート',
    required: { V1: 5, V2: 4, V3: 3, V4: 3, V5: 4, V6: 3, V7: 3, V8: 3 },
    blockers: ['V1']
  },
  {
    id: 'mgmt_coordination',
    name: '全社調整型',
    shortDesc: '部門間の調整と推進を担当',
    required: { V1: 4, V2: 3, V3: 3, V4: 3, V5: 5, V6: 4, V7: 3, V8: 3 },
    blockers: ['V5']
  }
];

const btobSalesRoles: Role[] = [
  {
    id: 'btob_new',
    name: '新規開拓',
    shortDesc: '新規顧客の開拓と案件創出',
    required: { V1: 2, V2: 2, V3: 4, V4: 4, V5: 4, V6: 5, V7: 4, V8: 2 },
    blockers: ['V6']
  },
  {
    id: 'btob_existing',
    name: '既存深耕',
    shortDesc: '既存顧客への追加提案と関係深化',
    required: { V1: 2, V2: 2, V3: 3, V4: 3, V5: 4, V6: 4, V7: 3, V8: 2 },
    blockers: ['V6']
  },
  {
    id: 'btob_solution',
    name: 'ソリューション',
    shortDesc: '顧客課題を分析し最適な提案を設計',
    required: { V1: 3, V2: 2, V3: 3, V4: 3, V5: 4, V6: 4, V7: 3, V8: 3 },
    blockers: ['V6']
  }
];

const accountingRoles: Role[] = [
  {
    id: 'acc_audit',
    name: '監査業務',
    shortDesc: '財務諸表の監査と検証',
    required: { V1: 5, V2: 5, V3: 4, V4: 2, V5: 3, V6: 3, V7: 4, V8: 3 },
    blockers: ['V2']
  },
  {
    id: 'acc_advisory',
    name: 'アドバイザリー',
    shortDesc: 'M&Aや財務戦略のコンサルティング',
    required: { V1: 5, V2: 4, V3: 4, V4: 3, V5: 4, V6: 4, V7: 3, V8: 3 },
    blockers: ['V1']
  },
  {
    id: 'acc_tax',
    name: '税務コンサル',
    shortDesc: '税務申告と節税提案',
    required: { V1: 4, V2: 5, V3: 4, V4: 2, V5: 3, V6: 3, V7: 3, V8: 3 },
    blockers: ['V2']
  }
];

const legalRoles: Role[] = [
  {
    id: 'legal_contract',
    name: '契約法務',
    shortDesc: '契約書のレビューと交渉サポート',
    required: { V1: 4, V2: 5, V3: 3, V4: 2, V5: 3, V6: 3, V7: 3, V8: 2 },
    blockers: ['V2']
  },
  {
    id: 'legal_compliance',
    name: 'コンプライアンス',
    shortDesc: '社内規程整備とリスク管理',
    required: { V1: 4, V2: 4, V3: 3, V4: 2, V5: 3, V6: 3, V7: 3, V8: 2 },
    blockers: []
  },
  {
    id: 'legal_dispute',
    name: '紛争対応',
    shortDesc: '訴訟対応と紛争解決',
    required: { V1: 4, V2: 4, V3: 4, V4: 3, V5: 4, V6: 4, V7: 4, V8: 2 },
    blockers: ['V7']
  }
];

const itConsultRoles: Role[] = [
  {
    id: 'itc_upstream',
    name: '要件定義上流',
    shortDesc: 'ビジネス要件をシステム要件に落とし込む',
    required: { V1: 5, V2: 3, V3: 4, V4: 4, V5: 4, V6: 4, V7: 4, V8: 4 },
    blockers: ['V1', 'V4']
  },
  {
    id: 'itc_pmo',
    name: 'PMO推進',
    shortDesc: 'プロジェクトの進行管理と調整',
    required: { V1: 4, V2: 3, V3: 5, V4: 4, V5: 5, V6: 4, V7: 4, V8: 3 },
    blockers: ['V5']
  },
  {
    id: 'itc_improvement',
    name: '業務改善',
    shortDesc: '業務プロセスの分析と改善提案',
    required: { V1: 5, V2: 3, V3: 3, V4: 4, V5: 4, V6: 4, V7: 3, V8: 4 },
    blockers: ['V1', 'V4']
  }
];

const strategyRoles: Role[] = [
  {
    id: 'strat_hypothesis',
    name: '仮説構築',
    shortDesc: '課題を構造化し仮説を立てる',
    required: { V1: 5, V2: 3, V3: 5, V4: 5, V5: 4, V6: 4, V7: 5, V8: 4 },
    blockers: ['V1', 'V4', 'V7']
  },
  {
    id: 'strat_analysis',
    name: '分析実行',
    shortDesc: 'データ分析と示唆出し',
    required: { V1: 5, V2: 4, V3: 5, V4: 4, V5: 3, V6: 3, V7: 5, V8: 4 },
    blockers: ['V1', 'V7']
  },
  {
    id: 'strat_execution',
    name: '推進統合',
    shortDesc: 'クライアントと共に実行を推進',
    required: { V1: 4, V2: 3, V3: 5, V4: 5, V5: 5, V6: 5, V7: 5, V8: 4 },
    blockers: ['V4', 'V5', 'V7']
  }
];

const tradingRoles: Role[] = [
  {
    id: 'trading_operation',
    name: '事業運営',
    shortDesc: '投資先事業の運営と成長支援',
    required: { V1: 4, V2: 2, V3: 4, V4: 5, V5: 5, V6: 4, V7: 4, V8: 3 },
    blockers: ['V4', 'V5']
  },
  {
    id: 'trading_investment',
    name: '投資管理',
    shortDesc: '投資案件の発掘と管理',
    required: { V1: 4, V2: 3, V3: 4, V4: 5, V5: 5, V6: 4, V7: 4, V8: 3 },
    blockers: ['V4', 'V5']
  }
];

const publicRoles: Role[] = [
  {
    id: 'public_planning',
    name: '企画制度',
    shortDesc: '政策や制度の企画立案',
    required: { V1: 4, V2: 4, V3: 3, V4: 1, V5: 3, V6: 2, V7: 3, V8: 1 },
    blockers: []
  },
  {
    id: 'public_field',
    name: '現場運用',
    shortDesc: '窓口や現場での市民対応',
    required: { V1: 2, V2: 4, V3: 3, V4: 1, V5: 3, V6: 2, V7: 3, V8: 1 },
    blockers: []
  },
  {
    id: 'public_coordination',
    name: '調整管理',
    shortDesc: '部署間や外部との調整業務',
    required: { V1: 3, V2: 3, V3: 3, V4: 2, V5: 4, V6: 3, V7: 3, V8: 1 },
    blockers: []
  }
];

const marketingRoles: Role[] = [
  {
    id: 'mkt_brand',
    name: 'ブランド戦略',
    shortDesc: 'ブランド戦略の立案と実行',
    required: { V1: 5, V2: 2, V3: 3, V4: 4, V5: 4, V6: 4, V7: 3, V8: 3 },
    blockers: ['V1']
  },
  {
    id: 'mkt_digital',
    name: 'デジタルマーケ',
    shortDesc: 'Web広告やSNS運用の企画',
    required: { V1: 4, V2: 2, V3: 3, V4: 4, V5: 3, V6: 3, V7: 3, V8: 4 },
    blockers: ['V8']
  },
  {
    id: 'mkt_product',
    name: 'プロダクトマーケ',
    shortDesc: '商品の市場投入戦略を設計',
    required: { V1: 5, V2: 2, V3: 3, V4: 4, V5: 4, V6: 4, V7: 3, V8: 3 },
    blockers: ['V1']
  }
];

const engineerRoles: Role[] = [
  {
    id: 'eng_implementation',
    name: '実装主導',
    shortDesc: 'コーディングと機能実装',
    required: { V1: 3, V2: 4, V3: 3, V4: 3, V5: 2, V6: 2, V7: 2, V8: 5 },
    blockers: ['V8']
  },
  {
    id: 'eng_design',
    name: '設計主導',
    shortDesc: 'アーキテクチャ設計とレビュー',
    required: { V1: 4, V2: 4, V3: 3, V4: 3, V5: 3, V6: 3, V7: 3, V8: 5 },
    blockers: ['V8']
  },
  {
    id: 'eng_quality',
    name: '品質運用',
    shortDesc: 'テストと品質管理',
    required: { V1: 3, V2: 5, V3: 3, V4: 2, V5: 2, V6: 2, V7: 2, V8: 4 },
    blockers: ['V2']
  }
];

const dataRoles: Role[] = [
  {
    id: 'data_analysis',
    name: 'データ分析',
    shortDesc: 'データから示唆を導出',
    required: { V1: 5, V2: 4, V3: 3, V4: 4, V5: 2, V6: 3, V7: 3, V8: 5 },
    blockers: ['V1', 'V8']
  },
  {
    id: 'data_ml',
    name: '機械学習エンジニア',
    shortDesc: 'MLモデルの開発と運用',
    required: { V1: 4, V2: 4, V3: 3, V4: 4, V5: 2, V6: 2, V7: 3, V8: 5 },
    blockers: ['V8']
  },
  {
    id: 'data_infra',
    name: 'データ基盤',
    shortDesc: 'データパイプラインの構築',
    required: { V1: 4, V2: 5, V3: 3, V4: 3, V5: 2, V6: 2, V7: 3, V8: 5 },
    blockers: ['V8']
  }
];

// 14職業データ
export const jobs: Job[] = [
  {
    id: 'bank',
    name: '銀行(総合職)',
    shortDesc: '金融サービスを通じて企業や個人を支援',
    cluster: 'C2',
    required: { V1: 3.8, V2: 4.2, V3: 4.0, V4: 3.5, V5: 4.3, V6: 4.7, V7: 3.8, V8: 3.6 },
    blockers: ['V6', 'V5'],
    preferenceTags: jobPreferenceTags.bank,
    sections: {
      summary: 'お金の流れを支える金融の要。企業や個人に融資・資産運用・決済サービスを提供します。',
      reality: '午前：法人顧客訪問と融資提案 / 午後：稟議書作成と審査部門との調整 / 夕方：支店での営業会議',
      painPoints: '・ノルマのプレッシャーが常にある\n・稟議や承認フローが多く時間がかかる\n・転勤が多い'
    },
    roles: bankRoles,
    nextLinks: [
      { jobId: 'insurance', why: '対人営業スキルが活きる' },
      { jobId: 'btob_sales', why: '法人営業の経験が直結' },
      { jobId: 'accounting', why: '財務知識を深めたい場合' }
    ]
  },
  {
    id: 'insurance',
    name: '保険(個人営業)',
    shortDesc: '顧客のライフプランに寄り添う提案営業',
    cluster: 'C3',
    required: { V1: 3.2, V2: 4.8, V3: 4.4, V4: 3.8, V5: 4.6, V6: 3.8, V7: 4.7, V8: 3.9 },
    blockers: ['V2', 'V7'],
    preferenceTags: jobPreferenceTags.insurance,
    sections: {
      summary: '顧客の人生設計に合わせた保障を提案。信頼関係の構築が成果に直結します。',
      reality: '午前：既存顧客フォローと追加提案 / 午後：新規見込み客との面談 / 夕方：提案書作成',
      painPoints: '・断られることが多くメンタル消耗しやすい\n・顧客都合で夜や休日対応が発生\n・成果が出るまで時間がかかる'
    },
    roles: insuranceRoles,
    nextLinks: [
      { jobId: 'bank', why: '金融知識を活かしつつ安定性を得る' },
      { jobId: 'btob_sales', why: '法人向けで個人営業より安定' },
      { jobId: 'maker_planning', why: '営業から企画へのシフト' }
    ]
  },
  {
    id: 'maker_planning',
    name: 'メーカー企画',
    shortDesc: '商品企画や事業企画を通じてモノづくりを推進',
    cluster: 'C4',
    required: { V1: 4.4, V2: 4.3, V3: 4.2, V4: 4.5, V5: 4.2, V6: 3.9, V7: 4.0, V8: 4.1 },
    blockers: ['V4', 'V5'],
    preferenceTags: jobPreferenceTags.maker_planning,
    sections: {
      summary: '市場ニーズを捉え、商品や事業の企画を立案。社内外の調整が鍵となります。',
      reality: '午前：市場調査データ分析 / 午後：開発部門と仕様調整 / 夕方：営業部門への説明',
      painPoints: '・社内調整に時間を取られる\n・企画が通らないことも多い\n・部門間の利害調整が難しい'
    },
    roles: makerRoles,
    nextLinks: [
      { jobId: 'management', why: '企画力をさらに経営視点で活かす' },
      { jobId: 'marketing', why: 'マーケティング視点を強化' },
      { jobId: 'it_consult', why: 'デジタル領域での企画推進' }
    ]
  },
  {
    id: 'management',
    name: '経営企画',
    shortDesc: '会社全体の戦略を描き、推進する',
    cluster: 'C1',
    required: { V1: 4.7, V2: 4.5, V3: 4.3, V4: 4.6, V5: 4.4, V6: 4.1, V7: 4.2, V8: 4.3 },
    blockers: ['V1', 'V4'],
    preferenceTags: jobPreferenceTags.management,
    sections: {
      summary: '中長期戦略の策定、M&A、予算管理など、経営の中枢を担います。',
      reality: '午前：経営会議資料作成 / 午後：事業部門へのヒアリング / 夕方：財務データ分析',
      painPoints: '・経営層と現場の板挟みになる\n・多様なステークホルダー調整が必要\n・成果が見えにくい'
    },
    roles: managementRoles,
    nextLinks: [
      { jobId: 'strategy_consult', why: '戦略スキルを外部で磨く' },
      { jobId: 'accounting', why: '財務専門性を深める' },
      { jobId: 'maker_planning', why: '事業に近い企画を担う' }
    ]
  },
  {
    id: 'btob_sales',
    name: '法人営業(BtoB)',
    shortDesc: '企業向けに商品・サービスを提案',
    cluster: 'C3',
    required: { V1: 3.6, V2: 4.7, V3: 4.3, V4: 4.0, V5: 4.5, V6: 3.7, V7: 4.6, V8: 3.8 },
    blockers: ['V2', 'V5'],
    preferenceTags: jobPreferenceTags.btob_sales,
    sections: {
      summary: '法人顧客の課題をヒアリングし、自社ソリューションで解決を提案します。',
      reality: '午前：顧客訪問と提案 / 午後：見積作成と社内調整 / 夕方：案件進捗管理',
      painPoints: '・顧客都合で予定が変わる\n・社内の承認プロセスに時間がかかる\n・ノルマプレッシャー'
    },
    roles: btobSalesRoles,
    nextLinks: [
      { jobId: 'it_consult', why: '提案力を活かしコンサルへ' },
      { jobId: 'maker_planning', why: '営業経験を企画に活かす' },
      { jobId: 'bank', why: '金融商品の提案営業へ' }
    ]
  },
  {
    id: 'accounting',
    name: '会計コンサル',
    shortDesc: '監査・財務アドバイザリーで企業を支援',
    cluster: 'C1',
    required: { V1: 4.5, V2: 4.2, V3: 4.6, V4: 3.8, V5: 4.0, V6: 4.9, V7: 4.2, V8: 4.3 },
    blockers: ['V6', 'V3'],
    preferenceTags: jobPreferenceTags.accounting,
    sections: {
      summary: '財務諸表の監査、M&A支援、税務コンサルなど、会計専門性で価値提供します。',
      reality: '午前：クライアント往査と資料確認 / 午後：監査調書作成 / 夜：チーム内レビュー',
      painPoints: '・繁忙期は深夜残業が続く\n・細かい数字の確認作業が膨大\n・ミスが許されないプレッシャー'
    },
    roles: accountingRoles,
    nextLinks: [
      { jobId: 'management', why: '財務知識を経営企画で活かす' },
      { jobId: 'strategy_consult', why: '戦略コンサルへのステップ' },
      { jobId: 'legal', why: '法務と合わせてリスク管理専門家へ' }
    ]
  },
  {
    id: 'legal',
    name: '法務・コンプライアンス',
    shortDesc: '契約審査やリスク管理で会社を守る',
    cluster: 'C6',
    required: { V1: 4.6, V2: 4.0, V3: 4.2, V4: 3.7, V5: 3.9, V6: 4.9, V7: 4.1, V8: 4.4 },
    blockers: ['V6', 'V1'],
    preferenceTags: jobPreferenceTags.legal,
    sections: {
      summary: '契約書のレビュー、社内規程整備、訴訟対応など、法的リスクから企業を守ります。',
      reality: '午前：契約書レビュー / 午後：事業部門との相談対応 / 夕方：規程改定作業',
      painPoints: '・事業部門から嫌がられることがある\n・細かい条文確認が続く\n・緊急対応が多い'
    },
    roles: legalRoles,
    nextLinks: [
      { jobId: 'accounting', why: 'コンプライアンスと財務の融合' },
      { jobId: 'management', why: 'リスク管理視点で経営企画へ' },
      { jobId: 'public', why: '公的機関で法制度に関わる' }
    ]
  },
  {
    id: 'it_consult',
    name: 'ITコンサル',
    shortDesc: 'IT視点で企業のDXや業務改善を支援',
    cluster: 'C2',
    required: { V1: 4.3, V2: 4.6, V3: 4.5, V4: 4.4, V5: 4.3, V6: 4.2, V7: 4.3, V8: 4.7 },
    blockers: ['V2', 'V8'],
    preferenceTags: jobPreferenceTags.it_consult,
    sections: {
      summary: 'システム導入、業務改革、PMOなど、IT×ビジネスで価値を創出します。',
      reality: '午前：クライアントとの要件定義MTG / 午後：ベンダー調整 / 夕方：提案資料作成',
      painPoints: '・クライアントとベンダーの板挟み\n・仕様変更が頻発\n・長時間労働になりやすい'
    },
    roles: itConsultRoles,
    nextLinks: [
      { jobId: 'strategy_consult', why: '上流の戦略コンサルへ' },
      { jobId: 'engineer', why: '技術を深めたい場合' },
      { jobId: 'maker_planning', why: '事業会社でDX推進' }
    ]
  },
  {
    id: 'strategy_consult',
    name: '戦略コンサル',
    shortDesc: '経営課題を構造化し、解決策を提示',
    cluster: 'C7',
    required: { V1: 4.8, V2: 4.6, V3: 5.0, V4: 4.6, V5: 4.9, V6: 4.2, V7: 4.8, V8: 4.5 },
    blockers: ['V3', 'V5'],
    preferenceTags: jobPreferenceTags.strategy_consult,
    sections: {
      summary: '経営トップの意思決定を支援。高度な分析力と提案力が求められます。',
      reality: '午前：仮説検証のための分析作業 / 午後：クライアント経営層へのプレゼン / 深夜：資料ブラッシュアップ',
      painPoints: '・労働時間が極めて長い\n・厳しいフィードバックが日常\n・常にアウトプットの質を求められる'
    },
    roles: strategyRoles,
    nextLinks: [
      { jobId: 'management', why: '事業会社で経営企画を担う' },
      { jobId: 'trading', why: '投資・事業運営の実行側へ' },
      { jobId: 'it_consult', why: 'ITに軸足を移す' }
    ]
  },
  {
    id: 'trading',
    name: '総合商社',
    shortDesc: 'トレード・投資・事業経営を担う',
    cluster: 'C7',
    required: { V1: 4.0, V2: 4.6, V3: 4.8, V4: 4.5, V5: 4.7, V6: 3.8, V7: 4.3, V8: 4.2 },
    blockers: ['V3', 'V5'],
    preferenceTags: jobPreferenceTags.trading,
    sections: {
      summary: '資源トレード、投資先の事業運営、新規ビジネス開発など、幅広く担当します。',
      reality: '午前：海外拠点とのTV会議 / 午後：投資案件の精査 / 夕方：パートナー企業との交渉',
      painPoints: '・海外出張・駐在が多い\n・時差対応で生活リズムが乱れる\n・プレッシャーが大きい'
    },
    roles: tradingRoles,
    nextLinks: [
      { jobId: 'strategy_consult', why: '戦略思考をさらに磨く' },
      { jobId: 'management', why: '事業会社で経営を担う' },
      { jobId: 'maker_planning', why: '特定業界で事業企画' }
    ]
  },
  {
    id: 'public',
    name: '公務員・インフラ',
    shortDesc: '安定した環境で社会基盤を支える',
    cluster: 'C6',
    required: { V1: 3.7, V2: 3.9, V3: 3.5, V4: 3.4, V5: 3.8, V6: 4.5, V7: 3.6, V8: 3.7 },
    blockers: ['V6'],
    preferenceTags: jobPreferenceTags.public,
    sections: {
      summary: '公共サービスの提供や社会インフラの運営を通じて、安定的に社会を支えます。',
      reality: '午前：窓口対応や申請書類確認 / 午後：制度企画の会議 / 夕方：議会対応準備',
      painPoints: '・成果が見えにくい\n・変化が少なくルーティン的\n・年功序列で裁量が限られる'
    },
    roles: publicRoles,
    nextLinks: [
      { jobId: 'legal', why: '法令知識を民間で活かす' },
      { jobId: 'management', why: '政策経験を企業で活かす' },
      { jobId: 'bank', why: '金融で安定性を保つ' }
    ]
  },
  {
    id: 'marketing',
    name: 'マーケティング企画',
    shortDesc: 'ブランドや商品の市場戦略を設計',
    cluster: 'C4',
    required: { V1: 4.3, V2: 4.4, V3: 4.1, V4: 4.7, V5: 4.1, V6: 3.7, V7: 4.2, V8: 4.5 },
    blockers: ['V4', 'V8'],
    preferenceTags: jobPreferenceTags.marketing,
    sections: {
      summary: 'ブランド戦略、広告企画、デジタルマーケなど、市場と顧客をつなぎます。',
      reality: '午前：キャンペーン効果分析 / 午後：広告代理店との打ち合わせ / 夕方：次期戦略の企画',
      painPoints: '・成果がすぐに出ない\n・社内外の調整が多い\n・トレンド変化が速い'
    },
    roles: marketingRoles,
    nextLinks: [
      { jobId: 'maker_planning', why: '商品企画とマーケを統合' },
      { jobId: 'it_consult', why: 'デジタルマーケを深める' },
      { jobId: 'btob_sales', why: 'マーケ知見を営業で活かす' }
    ]
  },
  {
    id: 'engineer',
    name: 'エンジニア(ソフトウェア)',
    shortDesc: 'システムやアプリを設計・実装',
    cluster: 'C5',
    required: { V1: 4.8, V2: 3.8, V3: 4.2, V4: 4.3, V5: 3.6, V6: 4.6, V7: 4.0, V8: 4.9 },
    blockers: ['V1', 'V8'],
    preferenceTags: jobPreferenceTags.engineer,
    sections: {
      summary: 'Webサービスやアプリの開発。技術を磨き続けることが価値の源泉です。',
      reality: '午前：コードレビューと実装 / 午後：設計MTGとテスト / 夕方：技術調査',
      painPoints: '・技術の変化が速く学習が必須\n・仕様変更が頻繁\n・デバッグに時間を取られる'
    },
    roles: engineerRoles,
    nextLinks: [
      { jobId: 'data', why: 'データ領域で専門性を広げる' },
      { jobId: 'it_consult', why: 'ビジネス側に軸足を移す' },
      { jobId: 'maker_planning', why: '技術知見を企画に活かす' }
    ]
  },
  {
    id: 'data',
    name: 'データ・AI',
    shortDesc: 'データ分析や機械学習で価値を生む',
    cluster: 'C5',
    required: { V1: 4.9, V2: 4.0, V3: 4.3, V4: 4.6, V5: 3.7, V6: 4.4, V7: 4.1, V8: 5.0 },
    blockers: ['V1', 'V8'],
    preferenceTags: jobPreferenceTags.data,
    sections: {
      summary: 'データから示唆を導出し、AIモデルを構築。技術と分析の両輪が求められます。',
      reality: '午前：データ前処理と分析 / 午後：モデル構築と精度改善 / 夕方：ビジネス部門への報告',
      painPoints: '・データが整備されていないことが多い\n・ビジネス側の理解を得にくい\n・技術のキャッチアップが大変'
    },
    roles: dataRoles,
    nextLinks: [
      { jobId: 'engineer', why: 'ソフトウェア開発に軸足' },
      { jobId: 'it_consult', why: 'データコンサルタントへ' },
      { jobId: 'strategy_consult', why: 'データ×戦略で価値を出す' }
    ]
  }
];
