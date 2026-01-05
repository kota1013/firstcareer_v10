/**
 * 職業ごとの希望タグ（価値観マッチング用）
 * 各タグは 0.0〜1.0 の範囲
 * 
 * 注意：これらは一般的な傾向であり、企業・部署・役割で大きく変わります
 */

import { JobPreferenceTags } from '@/types';

export const jobPreferenceTags: Record<string, JobPreferenceTags> = {
  // 銀行（総合職）
  bank: {
    tag_income: 0.7,      // 収入は比較的高め
    tag_wlb: 0.4,         // WLBは部署次第
    tag_growth: 0.5,      // 成長機会は中程度
    tag_impact: 0.6,      // 金融インフラとしての社会的意義
    tag_stability: 0.8    // 雇用・収入の安定性は高い
  },
  
  // 保険（個人営業）
  insurance: {
    tag_income: 0.6,      // 成果次第で変動
    tag_wlb: 0.5,         // 自由度はあるが顧客都合に左右
    tag_growth: 0.6,      // 対人スキルの成長
    tag_impact: 0.7,      // 顧客のライフプラン支援
    tag_stability: 0.6    // 成果に依存
  },
  
  // メーカー企画
  maker_planning: {
    tag_income: 0.6,      // 安定的だが超高収入ではない
    tag_wlb: 0.6,         // 比較的バランスが取れている
    tag_growth: 0.7,      // 企画スキルの成長
    tag_impact: 0.8,      // 製品を通じた社会貢献
    tag_stability: 0.7    // 大手メーカーは安定
  },
  
  // 経営企画
  management: {
    tag_income: 0.8,      // 高収入の傾向
    tag_wlb: 0.4,         // 経営層との調整で忙しい
    tag_growth: 0.9,      // 経営視点の大きな成長
    tag_impact: 0.8,      // 会社全体への影響
    tag_stability: 0.7    // 大手なら安定
  },
  
  // 法人営業（BtoB）
  btob_sales: {
    tag_income: 0.7,      // インセンティブ次第
    tag_wlb: 0.5,         // 顧客都合に左右
    tag_growth: 0.6,      // 営業スキルの成長
    tag_impact: 0.6,      // 顧客企業への貢献
    tag_stability: 0.6    // 成果に依存
  },
  
  // 会計コンサル
  accounting: {
    tag_income: 0.8,      // 専門職として高収入
    tag_wlb: 0.3,         // 繁忙期は非常に厳しい
    tag_growth: 0.8,      // 専門性の高い成長
    tag_impact: 0.7,      // 企業の健全性に貢献
    tag_stability: 0.7    // 専門職として需要安定
  },
  
  // 法務・コンプライアンス
  legal: {
    tag_income: 0.7,      // 専門職として安定的
    tag_wlb: 0.6,         // 緊急対応はあるが比較的安定
    tag_growth: 0.7,      // 法務スキルの専門性向上
    tag_impact: 0.7,      // 会社を守る重要な役割
    tag_stability: 0.8    // 専門職として需要安定
  },
  
  // ITコンサル
  it_consult: {
    tag_income: 0.8,      // 高収入の傾向
    tag_wlb: 0.4,         // プロジェクト次第で忙しい
    tag_growth: 0.9,      // IT×ビジネスの急速な成長
    tag_impact: 0.7,      // 企業のDX推進
    tag_stability: 0.6    // プロジェクトベースで変動
  },
  
  // 戦略コンサル
  strategy_consult: {
    tag_income: 1.0,      // 最高水準の収入
    tag_wlb: 0.2,         // 非常に厳しい労働環境
    tag_growth: 1.0,      // 最高水準の成長機会
    tag_impact: 0.9,      // 経営層への影響大
    tag_stability: 0.5    // Up or Out文化
  },
  
  // 総合商社
  trading: {
    tag_income: 0.9,      // 高収入
    tag_wlb: 0.3,         // 長時間労働・出張多い
    tag_growth: 0.9,      // グローバルな成長機会
    tag_impact: 0.8,      // 大規模ビジネスの影響
    tag_stability: 0.7    // 大手は安定
  },
  
  // 公務員・インフラ
  public: {
    tag_income: 0.5,      // 安定的だが高収入ではない
    tag_wlb: 0.8,         // 比較的良好
    tag_growth: 0.4,      // 成長実感は得にくい
    tag_impact: 0.9,      // 社会インフラの維持
    tag_stability: 1.0    // 最高水準の安定性
  },
  
  // マーケティング企画
  marketing: {
    tag_income: 0.7,      // 企業規模次第
    tag_wlb: 0.5,         // キャンペーン期は忙しい
    tag_growth: 0.8,      // マーケスキルの成長
    tag_impact: 0.8,      // ブランド・市場への影響
    tag_stability: 0.6    // 企業業績に依存
  },
  
  // エンジニア（ソフトウェア）
  engineer: {
    tag_income: 0.8,      // 技術職として高収入
    tag_wlb: 0.6,         // リリース前は忙しいが比較的良好
    tag_growth: 0.9,      // 技術の急速な成長
    tag_impact: 0.7,      // プロダクトを通じた影響
    tag_stability: 0.7    // 技術職として需要安定
  },
  
  // データ・AI
  data: {
    tag_income: 0.9,      // 最先端技術で高収入
    tag_wlb: 0.5,         // プロジェクト次第
    tag_growth: 1.0,      // 最先端技術の最速成長
    tag_impact: 0.8,      // データ活用で企業変革
    tag_stability: 0.7    // 需要は高いが専門性が必要
  }
};
