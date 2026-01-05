#!/usr/bin/env python3
"""
証拠ユニットデータから職業別V要求値を算出するスクリプト

処理フロー:
1. Excelファイルを読み込み
2. 職業ごとにV1〜V8の出現頻度と強度3比率を算出
3. required値を算出（ベース4.0 + 頻度・強度による加算）
4. blocker候補を設定（上位2つの脱落要因V）
5. 結果をJSON形式で出力
"""

import pandas as pd
import json
from pathlib import Path
from collections import defaultdict

# V定義マッピング
V_MAPPING = {
    'V1': '構造化・論理',
    'V2': '調整・説得',
    'V3': '負荷耐性',
    'V4': '曖昧耐性',
    'V5': '摩擦・メンタル耐性',
    'V6': '規律・正確性',
    'V7': 'フィードバック耐性',
    'V8': '学習持久力'
}

# 職業ID マッピング（既存システムとの整合性）
JOB_ID_MAPPING = {
    '戦略コンサル': 'strategy_consulting',
    'ITコンサル': 'it_consulting',
    '銀行（総合職）': 'bank',
    '保険（個人営業）': 'insurance',
    'メーカー企画': 'maker_planning',
    '経営企画': 'management',
    '法人営業（BtoB）': 'sales',
    '会計コンサル': 'accounting',
    '法務・コンプライアンス': 'legal',
    '総合商社': 'trading',
    '公務員・インフラ': 'public',
    'マーケティング企画': 'marketing',
    'エンジニア（ソフトウェア）': 'engineer',
    'データ・AI': 'data_ai'
}

def analyze_job_data(file_path: Path, job_name: str) -> dict:
    """
    1つの職業のExcelファイルを分析
    
    Returns:
        {
            'V1': {'frequency': 0.18, 'intensity3_ratio': 0.06, 'count': 18, 'intensity3_count': 6},
            'V2': {...},
            ...
        }
    """
    try:
        # Excelファイル読み込み
        df = pd.read_excel(file_path)
        
        # カラム名の正規化
        df.columns = df.columns.str.strip()
        
        print(f"\n📊 分析中: {job_name}")
        print(f"   総ユニット数: {len(df)}")
        print(f"   カラム: {list(df.columns)}")
        
        # 必須カラムの確認
        required_columns = ['V候補1', '強度(1-3)']
        for col in required_columns:
            if col not in df.columns:
                print(f"⚠️ カラム '{col}' が見つかりません")
                return {}
        
        # V候補の統計
        v_stats = defaultdict(lambda: {'count': 0, 'intensity3_count': 0})
        total_units = len(df)
        
        for idx, row in df.iterrows():
            # V候補1を取得（V候補2も考慮する場合は追加）
            v_candidate = row.get('V候補1', '')
            intensity = row.get('強度(1-3)', 0)
            
            # V候補の正規化（例: "V3" or "V3（負荷耐性）" → "V3"）
            if pd.notna(v_candidate):
                v_key = str(v_candidate).strip().split('（')[0].split('(')[0].upper()
                
                # V1〜V8のみ対象
                if v_key in V_MAPPING:
                    v_stats[v_key]['count'] += 1
                    
                    # 強度3の場合
                    if pd.notna(intensity) and int(intensity) == 3:
                        v_stats[v_key]['intensity3_count'] += 1
        
        # 頻度と比率を計算
        result = {}
        for v_key in V_MAPPING.keys():
            count = v_stats[v_key]['count']
            intensity3_count = v_stats[v_key]['intensity3_count']
            
            result[v_key] = {
                'count': count,
                'intensity3_count': intensity3_count,
                'frequency': count / total_units if total_units > 0 else 0,
                'intensity3_ratio': intensity3_count / total_units if total_units > 0 else 0
            }
        
        return result
        
    except Exception as e:
        print(f"❌ エラー: {job_name} - {e}")
        return {}

def calculate_required(v_stats: dict) -> dict:
    """
    V要求値を算出
    
    ルール:
    - ベース値: 4.0
    - 出現頻度30％超 → +0.3
    - 出現頻度40％超 → +0.5
    - 強度3比率20％超 → +0.3
    - 強度3比率30％超 → +0.5
    - 上限: 5.0
    """
    required = {}
    
    for v_key, stats in v_stats.items():
        base = 4.0
        freq = stats['frequency']
        intensity3_ratio = stats['intensity3_ratio']
        
        # 頻度による加算
        if freq > 0.40:
            base += 0.5
        elif freq > 0.30:
            base += 0.3
        
        # 強度3比率による加算
        if intensity3_ratio > 0.30:
            base += 0.5
        elif intensity3_ratio > 0.20:
            base += 0.3
        
        # 上限処理
        required[v_key] = min(base, 5.0)
    
    return required

def identify_blockers(v_stats: dict) -> list:
    """
    上位2つの脱落要因Vを特定（blocker候補）
    
    優先順位:
    1. 強度3比率が高い
    2. 出現頻度が高い
    """
    # スコアリング: 強度3比率 × 2 + 出現頻度
    scores = {}
    for v_key, stats in v_stats.items():
        scores[v_key] = stats['intensity3_ratio'] * 2 + stats['frequency']
    
    # 上位2つを取得
    sorted_vs = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    blockers = [v for v, score in sorted_vs[:2] if score > 0.1]  # スコアが0.1以上のみ
    
    return blockers

def main():
    """メイン処理"""
    data_dir = Path(__file__).parent
    
    # 分析対象ファイル
    files = {
        '戦略コンサル': data_dir / '戦略コンサル.xlsx',
        'ITコンサル': data_dir / 'ITコンサル.xlsx',
        # その他のファイルは複数職業を含むため、後で処理
    }
    
    all_results = {}
    
    # 個別ファイルを分析
    for job_name, file_path in files.items():
        if file_path.exists():
            v_stats = analyze_job_data(file_path, job_name)
            
            if v_stats:
                required = calculate_required(v_stats)
                blockers = identify_blockers(v_stats)
                
                job_id = JOB_ID_MAPPING.get(job_name, job_name.lower().replace(' ', '_'))
                
                all_results[job_id] = {
                    'job_name': job_name,
                    'v_stats': v_stats,
                    'required': required,
                    'blockers': blockers
                }
                
                # 結果表示
                print(f"\n✅ {job_name} 分析完了")
                print(f"   required: {required}")
                print(f"   blockers: {blockers}")
    
    # その他A・Bランク職業を分析
    other_file = data_dir / 'その他Aランク＋Bランク.xlsx'
    if other_file.exists():
        try:
            df = pd.read_excel(other_file)
            df.columns = df.columns.str.strip()
            
            # 職業ごとにグループ化
            if '職業' in df.columns:
                job_groups = df.groupby('職業')
                
                for job_name, group_df in job_groups:
                    print(f"\n📊 分析中: {job_name} ({len(group_df)}件)")
                    
                    # 一時ファイルとして保存（既存関数を再利用）
                    # または直接処理
                    v_stats = defaultdict(lambda: {'count': 0, 'intensity3_count': 0})
                    total_units = len(group_df)
                    
                    for idx, row in group_df.iterrows():
                        v_candidate = row.get('V候補1', '')
                        intensity = row.get('強度(1-3)', 0)
                        
                        if pd.notna(v_candidate):
                            v_key = str(v_candidate).strip().split('（')[0].split('(')[0].upper()
                            
                            if v_key in V_MAPPING:
                                v_stats[v_key]['count'] += 1
                                
                                if pd.notna(intensity) and int(intensity) == 3:
                                    v_stats[v_key]['intensity3_count'] += 1
                    
                    # 頻度計算
                    v_stats_result = {}
                    for v_key in V_MAPPING.keys():
                        count = v_stats[v_key]['count']
                        intensity3_count = v_stats[v_key]['intensity3_count']
                        
                        v_stats_result[v_key] = {
                            'count': count,
                            'intensity3_count': intensity3_count,
                            'frequency': count / total_units if total_units > 0 else 0,
                            'intensity3_ratio': intensity3_count / total_units if total_units > 0 else 0
                        }
                    
                    required = calculate_required(v_stats_result)
                    blockers = identify_blockers(v_stats_result)
                    
                    job_id = JOB_ID_MAPPING.get(job_name, job_name.lower().replace(' ', '_'))
                    
                    all_results[job_id] = {
                        'job_name': job_name,
                        'v_stats': v_stats_result,
                        'required': required,
                        'blockers': blockers
                    }
                    
                    print(f"   required: {required}")
                    print(f"   blockers: {blockers}")
        
        except Exception as e:
            print(f"❌ その他A・Bランク分析エラー: {e}")
    
    # 結果をJSONに保存
    output_file = data_dir / 'job_requirements.json'
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(all_results, f, ensure_ascii=False, indent=2)
    
    print(f"\n\n✅ 分析完了！結果を保存しました: {output_file}")
    print(f"   分析した職業数: {len(all_results)}")
    
    # テーブル形式でサマリーを出力
    print("\n" + "="*120)
    print("職業別V要求テーブル")
    print("="*120)
    print(f"{'職業':<20} | {'V1':<5} | {'V2':<5} | {'V3':<5} | {'V4':<5} | {'V5':<5} | {'V6':<5} | {'V7':<5} | {'V8':<5} | blockers")
    print("-"*120)
    
    for job_id, data in all_results.items():
        job_name = data['job_name']
        req = data['required']
        blockers = ', '.join(data['blockers'])
        
        print(f"{job_name:<20} | {req['V1']:<5.1f} | {req['V2']:<5.1f} | {req['V3']:<5.1f} | {req['V4']:<5.1f} | {req['V5']:<5.1f} | {req['V6']:<5.1f} | {req['V7']:<5.1f} | {req['V8']:<5.1f} | {blockers}")
    
    print("="*120)

if __name__ == '__main__':
    main()
