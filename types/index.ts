// 型定義
export type QuestionType = 'scale' | 'priority';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: { value: string; label: string }[];
}

export interface VariableScore {
  V1: number; // 構造化・整理
  V2: number; // 正確性・反復耐性
  V3: number; // 締切・やり切り
  V4: number; // 曖昧・変化耐性
  V5: number; // 調整・摩擦耐性
  V6: number; // 説得・説明力
  V7: number; // フィードバック耐性
  V8: number; // 学習継続力
}

export interface JobRequirement extends VariableScore {
  blockers: (keyof VariableScore)[];
}

export interface Role {
  id: string;
  name: string;
  shortDesc: string;
  required: VariableScore;
  blockers: (keyof VariableScore)[];
}

// 希望プロファイル（価値観）
export interface PreferenceScore {
  P1: number; // 収入優先度（1-5）
  P2: number; // WLB優先度（1-5）
  P3: number; // 成長優先度（1-5）
  P4: number; // 社会的意義優先度（1-5）
  P5: number; // 安定性優先度（1-5）
}

// 職業の希望タグ（0.0-1.0）
export interface JobPreferenceTags {
  tag_income: number;     // 収入の高さ
  tag_wlb: number;        // WLBの良さ
  tag_growth: number;     // 成長機会の多さ
  tag_impact: number;     // 社会的インパクト
  tag_stability: number;  // 安定性の高さ
}

export interface Job {
  id: string;
  name: string;
  shortDesc: string;
  cluster: string;
  required: VariableScore;
  blockers: (keyof VariableScore)[];
  preferenceTags: JobPreferenceTags; // 🆕 希望タグ追加
  sections: {
    summary: string;
    reality: string;
    painPoints: string;
  };
  roles: Role[];
  nextLinks: {
    jobId: string;
    why: string;
  }[];
}

export interface Cluster {
  id: string;
  name: string;
  oneLiner: string;
  strengths: string[];
  drains: string[];
}

export type Priority = 'stability' | 'region' | 'income' | 'growth' | 'certainty';

export interface DiagnosisAnswers {
  [key: string]: number | Priority[] | PreferenceScore;
}

export type MatchLabel = '成立' | '努力が必要' | '消耗リスク高' | '非推奨';

export interface JobMatch {
  job: Job;
  label: MatchLabel;
  diff: Partial<Record<keyof VariableScore, number>>;
  reasons: string[];
  warnings: string[];
  suggestedRole: string;
  hopeScore?: number; // 🆕 希望スコア
  hopeReason?: string; // 🆕 希望マッチの理由
}

export interface DiagnosisResult {
  cluster: Cluster;
  userVars: VariableScore;
  preferences: PreferenceScore; // 🆕 希望プロファイル
  matches: JobMatch[];
  allJobs: JobMatch[]; // 🆕 全職業一覧（透明性）
  priorities: Priority[];
  warnings: string[];
}
