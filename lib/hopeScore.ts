import { PreferenceScore, Job, JobMatch } from '@/types';
import { jobPreferenceTags } from '@/data/jobPreferenceTags';

/**
 * 希望スコア（HopeScore）を計算
 * 
 * @param preferences ユーザーの希望プロファイル（P1-P5）
 * @param job 職業データ
 * @returns 希望スコア（0.0-1.0）
 */
export function calculateHopeScore(preferences: PreferenceScore, job: Job): number {
  // 正規化（1-5 → 0-1）
  const P1_norm = (preferences.P1 - 1) / 4; // 収入
  const P2_norm = (preferences.P2 - 1) / 4; // WLB
  const P3_norm = (preferences.P3 - 1) / 4; // 成長
  const P4_norm = (preferences.P4 - 1) / 4; // 社会的意義
  const P5_norm = (preferences.P5 - 1) / 4; // 安定性

  // 職業の希望タグを取得
  const tags = job.preferenceTags;

  // 希望スコア = Σ(Pi_norm × tag_i) / 5（平均化して0-1に収める）
  const hopeScore = (
    P1_norm * tags.tag_income +
    P2_norm * tags.tag_wlb +
    P3_norm * tags.tag_growth +
    P4_norm * tags.tag_impact +
    P5_norm * tags.tag_stability
  ) / 5;

  // 0-1の範囲にクリップ
  return Math.max(0, Math.min(1, hopeScore));
}

/**
 * 希望マッチの理由を生成
 * 
 * @param preferences ユーザーの希望プロファイル
 * @param job 職業データ
 * @returns 理由文
 */
export function generateHopeReason(preferences: PreferenceScore, job: Job): string {
  const tags = job.preferenceTags;
  
  // 各軸のマッチ度を計算
  const matches = [
    { key: 'P1', label: '収入', userScore: preferences.P1, jobScore: tags.tag_income },
    { key: 'P2', label: 'WLB', userScore: preferences.P2, jobScore: tags.tag_wlb },
    { key: 'P3', label: '成長', userScore: preferences.P3, jobScore: tags.tag_growth },
    { key: 'P4', label: '社会的意義', userScore: preferences.P4, jobScore: tags.tag_impact },
    { key: 'P5', label: '安定性', userScore: preferences.P5, jobScore: tags.tag_stability }
  ];

  // ユーザーが重視している軸（4以上）で、職業スコアも高い（0.6以上）ものを抽出
  const strongMatches = matches.filter(m => m.userScore >= 4 && m.jobScore >= 0.6);

  if (strongMatches.length === 0) {
    // マッチなし → 平均的
    return 'あなたの希望とバランスが取れています';
  }

  if (strongMatches.length === 1) {
    return `${strongMatches[0].label}を重視するあなたに合っています`;
  }

  if (strongMatches.length === 2) {
    return `${strongMatches[0].label}と${strongMatches[1].label}を重視するあなたに合っています`;
  }

  // 3つ以上
  const labels = strongMatches.slice(0, 2).map(m => m.label);
  return `${labels.join('・')}などを重視するあなたに合っています`;
}

/**
 * 職業マッチリストに希望スコアを追加し、並び替え
 * 
 * @param matches 職業マッチリスト
 * @param preferences ユーザーの希望プロファイル
 * @returns HopeScoreを追加し並び替えたリスト
 */
export function addHopeScoreAndSort(
  matches: JobMatch[],
  preferences: PreferenceScore
): JobMatch[] {
  // 各マッチに希望スコアを追加
  const withHopeScore = matches.map(match => ({
    ...match,
    hopeScore: calculateHopeScore(preferences, match.job),
    hopeReason: generateHopeReason(preferences, match.job)
  }));

  // ステップ1: 成立職業のみを候補とする（努力は含めない）
  const eligible = withHopeScore.filter(m => m.label === '成立');

  // 成立が3件未満の場合、努力も含める
  if (eligible.length < 3) {
    const effort = withHopeScore.filter(m => m.label === '努力が必要');
    eligible.push(...effort);
  }

  // ステップ2: HopeScoreで降順に並び替え
  eligible.sort((a, b) => (b.hopeScore || 0) - (a.hopeScore || 0));

  // ステップ3: 多様性ルール（同一クラスターが3件以上連続しないように）
  const diversified = applyDiversityRule(eligible);

  return diversified;
}

/**
 * 全職業マッチリストに希望スコアを追加（フィルタリングなし）
 * 
 * @param matches 職業マッチリスト
 * @param preferences ユーザーの希望プロファイル
 * @returns HopeScoreを追加したリスト
 */
export function addHopeScoreToAll(
  matches: JobMatch[],
  preferences: PreferenceScore
): JobMatch[] {
  return matches.map(match => ({
    ...match,
    hopeScore: calculateHopeScore(preferences, match.job),
    hopeReason: generateHopeReason(preferences, match.job)
  }));
}

/**
 * 多様性ルール: 上位5件で同一クラスターが3件以上連続しないように調整
 * 
 * @param matches HopeScoreでソート済みのマッチリスト
 * @returns 多様性を考慮したリスト
 */
function applyDiversityRule(matches: JobMatch[]): JobMatch[] {
  if (matches.length <= 5) return matches;

  const result: JobMatch[] = [];
  const remaining = [...matches];

  for (let i = 0; i < Math.min(10, matches.length); i++) {
    if (remaining.length === 0) break;

    // 最後の2件と同じクラスターがあるかチェック
    const recentClusters = result.slice(-2).map(m => m.job.cluster);
    
    // 同一クラスターが2件連続している場合、別クラスターを優先
    if (recentClusters.length === 2 && recentClusters[0] === recentClusters[1]) {
      const targetCluster = recentClusters[0];
      
      // 別クラスターで、HopeScore差が0.25以内のものを探す
      const topScore = remaining[0].hopeScore || 0;
      const alternativeIndex = remaining.findIndex(m => 
        m.job.cluster !== targetCluster && 
        (topScore - (m.hopeScore || 0)) <= 0.25
      );

      if (alternativeIndex !== -1 && alternativeIndex <= 3) {
        // 代替候補を挿入
        result.push(remaining[alternativeIndex]);
        remaining.splice(alternativeIndex, 1);
        continue;
      }
    }

    // 通常の挿入
    result.push(remaining[0]);
    remaining.shift();
  }

  // 残りを追加
  result.push(...remaining);

  return result;
}

/**
 * 希望プロファイルの傾向を分析
 * 
 * @param preferences ユーザーの希望プロファイル
 * @returns 傾向ラベル
 */
export function analyzePreferenceTrend(preferences: PreferenceScore): string {
  const scores = [
    { key: 'P1', label: '高収入', score: preferences.P1 },
    { key: 'P2', label: 'WLB重視', score: preferences.P2 },
    { key: 'P3', label: '成長志向', score: preferences.P3 },
    { key: 'P4', label: '社会貢献', score: preferences.P4 },
    { key: 'P5', label: '安定志向', score: preferences.P5 }
  ];

  // 最も重視している軸（4以上）を抽出
  const high = scores.filter(s => s.score >= 4).map(s => s.label);

  if (high.length === 0) return 'バランス型';
  if (high.length === 1) return high[0];
  if (high.length === 2) return `${high[0]}・${high[1]}`;
  return `${high[0]}・${high[1]}など`;
}
