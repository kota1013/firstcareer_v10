import { Question } from '@/types';

export const questions: Question[] = [
  {
    id: 'Q1',
    text: '正解が決まっていない課題でも、自分なりに考えて進められる',
    type: 'scale'
  },
  {
    id: 'Q2',
    text: '抽象的な話を、図や言葉で整理するのが得意だ',
    type: 'scale'
  },
  {
    id: 'Q3',
    text: '同じ作業を正確に繰り返すことは苦ではない',
    type: 'scale'
  },
  {
    id: 'Q4',
    text: '細かいミスや違和感に気づきやすい',
    type: 'scale'
  },
  {
    id: 'Q5',
    text: '期限が決まっている方が集中できる',
    type: 'scale'
  },
  {
    id: 'Q6',
    text: '情報を集めて比較し、結論を出すのが好きだ',
    type: 'scale'
  },
  {
    id: 'Q7',
    text: '一人で考える時間が長くても苦にならない',
    type: 'scale'
  },
  {
    id: 'Q8',
    text: '状況に応じてやり方を変えるのは割と得意だ',
    type: 'scale'
  },
  {
    id: 'Q9',
    text: '利害が対立する人同士の間に立つことは耐えられる',
    type: 'scale'
  },
  {
    id: 'Q10',
    text: '感情的な相手と話す場面でも冷静でいられる',
    type: 'scale'
  },
  {
    id: 'Q11',
    text: '状況が頻繁に変わっても、強いストレスは感じにくい',
    type: 'scale'
  },
  {
    id: 'Q12',
    text: '自分の意見を説明して、相手に納得してもらうのは苦ではない',
    type: 'scale'
  },
  {
    id: 'Q13',
    text: '人からの厳しい指摘やフィードバックを受け止められる',
    type: 'scale'
  },
  {
    id: 'Q14',
    text: '人間関係の摩擦があっても、仕事として割り切れる',
    type: 'scale'
  },
  {
    id: 'Q15',
    text: '曖昧な指示でも、ある程度は動きながら考えられる',
    type: 'scale'
  },
  {
    id: 'Q16',
    text: '新しいことを継続して学ぶことに抵抗はない',
    type: 'scale'
  },
  {
    id: 'Q17',
    text: '最初はできなくても、後から伸ばせるタイプだと思う',
    type: 'scale'
  },
  {
    id: 'Q18',
    text: 'フィードバックをもらうと、改善しやすい',
    type: 'scale'
  },
  {
    id: 'Q19',
    text: '成果が出るまで時間がかかっても、ある程度は耐えられる',
    type: 'scale'
  },
  {
    id: 'Q20',
    text: '自分の弱点を自覚して、対策を考えることができる',
    type: 'scale'
  },
  {
    id: 'Q21',
    text: '今のあなたが最優先したいものを2つ選んでください',
    type: 'priority',
    options: [
      { value: 'stability', label: '生活の安定' },
      { value: 'region', label: '地域固定' },
      { value: 'income', label: '収入' },
      { value: 'growth', label: '成長' },
      { value: 'certainty', label: '安心' }
    ]
  }
];

// 質問→変数マッピング
export const questionMapping: Record<string, keyof import('@/types').VariableScore> = {
  Q1: 'V4',
  Q2: 'V1',
  Q3: 'V2',
  Q4: 'V2',
  Q5: 'V3',
  Q6: 'V1',
  Q7: 'V2',
  Q8: 'V4',
  Q9: 'V5',
  Q10: 'V7',
  Q11: 'V4',
  Q12: 'V6',
  Q13: 'V7',
  Q14: 'V5',
  Q15: 'V4',
  Q16: 'V8',
  Q17: 'V8',
  Q18: 'V7',
  Q19: 'V3',
  Q20: 'V8'
};
