import { 
  DiagnosisAnswers, 
  VariableScore, 
  JobMatch, 
  DiagnosisResult,
  MatchLabel,
  Priority,
  Cluster,
  PreferenceScore
} from '@/types';
import { questionMapping } from '@/data/questions';
import { jobs } from '@/data/jobs';
import { clusters } from '@/data/clusters';
import { addHopeScoreAndSort, addHopeScoreToAll } from './hopeScore';

/**
 * 回答から8変数を計算
 */
export function calculateVariables(answers: DiagnosisAnswers): VariableScore {
  const varCounts: Record<keyof VariableScore, number> = {
    V1: 0, V2: 0, V3: 0, V4: 0, V5: 0, V6: 0, V7: 0, V8: 0
  };
  
  const varSums: Record<keyof VariableScore, number> = {
    V1: 0, V2: 0, V3: 0, V4: 0, V5: 0, V6: 0, V7: 0, V8: 0
  };

  // Q1-Q20の回答から各変数を集計
  Object.entries(questionMapping).forEach(([qId, varKey]) => {
    const answer = answers[qId];
    if (typeof answer === 'number') {
      varSums[varKey] += answer;
      varCounts[varKey]++;
    }
  });

  // 平均を計算
  const result: VariableScore = {
    V1: varCounts.V1 > 0 ? varSums.V1 / varCounts.V1 : 3,
    V2: varCounts.V2 > 0 ? varSums.V2 / varCounts.V2 : 3,
    V3: varCounts.V3 > 0 ? varSums.V3 / varCounts.V3 : 3,
    V4: varCounts.V4 > 0 ? varSums.V4 / varCounts.V4 : 3,
    V5: varCounts.V5 > 0 ? varSums.V5 / varCounts.V5 : 3,
    V6: varCounts.V6 > 0 ? varSums.V6 / varCounts.V6 : 3,
    V7: varCounts.V7 > 0 ? varSums.V7 / varCounts.V7 : 3,
    V8: varCounts.V8 > 0 ? varSums.V8 / varCounts.V8 : 3,
  };

  return result;
}

/**
 * クラスターを判定（簡易版：上位2変数から割当）
 */
export function determineCluster(userVars: VariableScore): Cluster {
  const vars = Object.entries(userVars) as [keyof VariableScore, number][];
  vars.sort((a, b) => b[1] - a[1]);
  
  const top1 = vars[0][0];
  const top2 = vars[1][0];
  
  // 上位2変数の組み合わせでクラスターを判定
  const combo = [top1, top2].sort().join('-');
  
  // V1が高い→思考型
  if (top1 === 'V1' || top2 === 'V1') {
    if (top1 === 'V8' || top2 === 'V8') return clusters.find(c => c.id === 'C5')!;
    return clusters.find(c => c.id === 'C1')!;
  }
  
  // V4,V5が高い→挑戦型
  if ((top1 === 'V4' || top2 === 'V4') && (top1 === 'V5' || top2 === 'V5')) {
    return clusters.find(c => c.id === 'C7')!;
  }
  
  // V5が高い→調整型
  if (top1 === 'V5' || top2 === 'V5') {
    return clusters.find(c => c.id === 'C2')!;
  }
  
  // V6が高い→対人型
  if (top1 === 'V6' || top2 === 'V6') {
    return clusters.find(c => c.id === 'C3')!;
  }
  
  // V8が高い→実行技術型
  if (top1 === 'V8' || top2 === 'V8') {
    return clusters.find(c => c.id === 'C5')!;
  }
  
  // V2が高い→安定運用型
  if (top1 === 'V2' || top2 === 'V2') {
    return clusters.find(c => c.id === 'C6')!;
  }
  
  // その他→企画創造型
  return clusters.find(c => c.id === 'C4')!;
}

/**
 * 職業とのマッチングを判定
 */
export function matchJobs(
  userVars: VariableScore, 
  priorities: Priority[]
): JobMatch[] {
  const matches: JobMatch[] = [];
  
  jobs.forEach(job => {
    const diff: Partial<Record<keyof VariableScore, number>> = {};
    let strengthCount = 0;
    let acceptableCount = 0;
    let effortCount = 0;
    let drainCount = 0;
    let hasBlocker = false;
    
    // 各変数の差分を計算（blockersは除外）
    const scoreKeys = (Object.keys(job.required) as string[]).filter(
      (k): k is keyof VariableScore => k !== 'blockers'
    );
    
    scoreKeys.forEach(varKey => {
      const d = userVars[varKey] - job.required[varKey];
      diff[varKey] = d;
      
      // Blocker判定
      if (job.blockers.includes(varKey) && d < -1.0) {
        hasBlocker = true;
      }
      
      // 差分分類
      if (d >= 0.5) strengthCount++;
      else if (d >= -0.5) acceptableCount++;
      else if (d >= -1.0) effortCount++;
      else drainCount++;
    });
    
    // ラベル判定
    let label: MatchLabel;
    if (hasBlocker) {
      label = '非推奨';
    } else if (drainCount >= 4) {
      label = '消耗リスク高';
    } else if (drainCount >= 2 || effortCount >= 3) {
      label = '努力が必要';
    } else {
      label = '成立';
    }
    
    // 合う理由を生成
    const reasons: string[] = [];
    const topStrengths = (Object.entries(diff) as [keyof VariableScore, number][])
      .filter(([k, v]) => v >= 0.5)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([k]) => getVariableName(k));
    
    if (topStrengths.length > 0) {
      reasons.push(`${topStrengths.join('と')}が強み`);
    }
    
    if (label === '成立') {
      reasons.push('全体的に要求水準を満たしています');
    } else if (label === '努力が必要') {
      const weakVars = (Object.entries(diff) as [keyof VariableScore, number][])
        .filter(([k, v]) => v < -0.5)
        .map(([k]) => getVariableName(k));
      if (weakVars.length > 0) {
        reasons.push(`${weakVars.slice(0, 2).join('と')}を伸ばす必要あり`);
      }
    }
    
    // 注意点
    const warnings: string[] = [];
    
    // Priority警告
    if (priorities.includes('region') && 
        ['strategy_consult', 'trading'].includes(job.id)) {
      warnings.push('転勤・海外駐在が多い可能性');
    }
    if (priorities.includes('stability') && 
        ['strategy_consult', 'trading', 'it_consult'].includes(job.id)) {
      warnings.push('労働時間・負荷が高めの傾向');
    }
    if ((priorities.includes('income') || priorities.includes('growth')) && 
        ['public'].includes(job.id)) {
      warnings.push('年功序列で成長実感が得にくい可能性');
    }
    
    // 向いてる役割を1つ選ぶ
    let suggestedRole = job.roles[0].name;
    if (job.roles.length > 1) {
      // 役割との適合度を計算して最適なものを選ぶ
      const roleFits = job.roles.map(role => {
        let fit = 0;
        const roleScoreKeys = (Object.keys(role.required) as string[]).filter(
          (k): k is keyof VariableScore => k !== 'blockers'
        );
        roleScoreKeys.forEach(varKey => {
          fit += userVars[varKey] - role.required[varKey];
        });
        return { role, fit };
      });
      roleFits.sort((a, b) => b.fit - a.fit);
      suggestedRole = roleFits[0].role.name;
    }
    
    matches.push({
      job,
      label,
      diff,
      reasons: reasons.slice(0, 2),
      warnings,
      suggestedRole
    });
  });
  
  // 非推奨以外を返す（成立→努力→消耗の順）
  return matches
    .filter(m => m.label !== '非推奨')
    .sort((a, b) => {
      const order = { '成立': 0, '努力が必要': 1, '消耗リスク高': 2, '非推奨': 3 };
      return order[a.label] - order[b.label];
    });
}

function getVariableName(varKey: keyof VariableScore): string {
  const names: Record<keyof VariableScore, string> = {
    V1: '構造化力',
    V2: '正確性',
    V3: 'やり切り力',
    V4: '変化対応力',
    V5: '調整力',
    V6: '説得力',
    V7: 'フィードバック耐性',
    V8: '学習力'
  };
  return names[varKey];
}

/**
 * 診断を実行
 */
export function diagnose(answers: DiagnosisAnswers): DiagnosisResult {
  const userVars = calculateVariables(answers);
  const priorities = (answers.Q21 as Priority[]) || [];
  const cluster = determineCluster(userVars);
  const allMatches = matchJobs(userVars, priorities);
  
  // 希望プロファイルを取得（デフォルト値）
  const preferences: PreferenceScore = (answers.preferences as any) || {
    P1: 3,
    P2: 3,
    P3: 3,
    P4: 3,
    P5: 3
  };
  
  // HopeScoreを追加し、並び替え（おすすめ用）
  const sortedMatches = addHopeScoreAndSort(allMatches, preferences);
  
  // 全職業リストにもHopeScoreを追加（透明性用）
  const allJobsWithHopeScore = addHopeScoreToAll(allMatches, preferences);
  
  // 全体警告
  const warnings: string[] = [];
  if (priorities.includes('region')) {
    warnings.push('地域固定を重視する場合、転勤が多い職種は慎重に検討してください');
  }
  if (priorities.includes('stability')) {
    warnings.push('安定を重視する場合、ワークライフバランスも確認しましょう');
  }
  
  return {
    cluster,
    userVars,
    preferences,
    matches: sortedMatches.slice(0, 10), // 上位10件（HopeScoreベース）
    allJobs: allJobsWithHopeScore, // 全職業一覧（透明性・HopeScore付き）
    priorities,
    warnings
  };
}
