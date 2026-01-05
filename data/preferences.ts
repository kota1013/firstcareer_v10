/**
 * 希望プロファイル質問の型定義
 */
export interface PreferenceQuestion {
  id: 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
  text: string;
  description: string;
  shortLabel: string;
}

/**
 * 希望プロファイル質問（P1〜P5）
 * 診断の最後に追加する価値観の質問
 */
export const preferenceQuestions: PreferenceQuestion[] = [
  {
    id: 'P1',
    text: '収入を優先したい',
    description: 'できれば年収を上げたい、高収入を得たい',
    shortLabel: '収入'
  },
  {
    id: 'P2',
    text: '生活の余白（WLB）を優先したい',
    description: '残業少なめ・安定した生活・プライベートの時間を大切にしたい',
    shortLabel: 'WLB'
  },
  {
    id: 'P3',
    text: '成長を優先したい',
    description: '負荷があっても成長できる環境・スキルアップを重視したい',
    shortLabel: '成長'
  },
  {
    id: 'P4',
    text: '社会的意義（インパクト）を優先したい',
    description: '社会や人への影響・やりがいを感じられる仕事をしたい',
    shortLabel: '社会的意義'
  },
  {
    id: 'P5',
    text: '安定性を優先したい',
    description: '雇用・収入のブレの小ささ／将来の不安が少ない環境で働きたい',
    shortLabel: '安定性'
  }
];

/**
 * 希望プロファイルのラベル
 */
export const preferenceLabels: Record<string, string> = {
  P1: '収入',
  P2: 'WLB',
  P3: '成長',
  P4: '社会的意義',
  P5: '安定性'
};

/**
 * 希望プロファイルの説明
 */
export const preferenceDescriptions: Record<string, string> = {
  P1: '収入を優先したい（年収を上げたい）',
  P2: '生活の余白を優先したい（残業少なめ・WLB）',
  P3: '成長を優先したい（負荷があっても成長したい）',
  P4: '社会的意義を優先したい（インパクトを出したい）',
  P5: '安定性を優先したい（雇用・収入の安定）'
};
