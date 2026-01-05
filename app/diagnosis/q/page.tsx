'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Question, Priority } from '@/types';

export default function DiagnosisQuestions() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | Priority[]>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showEncouragement, setShowEncouragement] = useState(false);

  useEffect(() => {
    fetch('/api/questions')
      .then(res => res.json())
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load questions:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (currentIndex === 9 && !showEncouragement) {
      setShowEncouragement(true);
    }
  }, [currentIndex]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">質問を読み込んでいます...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion?.id];
  const totalQuestions = questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  const handleScaleAnswer = (value: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handlePriorityToggle = (value: Priority) => {
    const current = (answers[currentQuestion.id] as Priority[]) || [];
    if (current.includes(value)) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: current.filter(v => v !== value)
      }));
    } else if (current.length < 2) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: [...current, value]
      }));
    }
  };

  const canProceed = () => {
    if (!currentAnswer) return false;
    if (currentQuestion.type === 'priority') {
      return (currentAnswer as Priority[]).length === 2;
    }
    return true;
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowEncouragement(false);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowEncouragement(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // 回答をsessionStorageに保存
      sessionStorage.setItem('diagnosisAnswers', JSON.stringify(answers));
      
      // 希望プロファイル画面へ遷移
      router.push('/diagnosis/preferences');
    } catch (error) {
      console.error('Submit error:', error);
      alert('回答の保存に失敗しました。もう一度お試しください。');
      setSubmitting(false);
    }
  };

  if (submitting) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-2xl text-gray-900 font-bold mb-2">診断結果を作成中...</p>
          <p className="text-gray-500">少々お待ちください</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ファーストキャリア診断</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 進捗バー */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-gray-900">
              質問 {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-sm font-semibold text-blue-600">
              {Math.round(progress)}% 完了
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* 励ましメッセージ */}
        {showEncouragement && (
          <div className="alert alert-success mb-6 animate-slide-up">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-semibold text-emerald-900">
                  🎉 折り返し地点です！
                </p>
                <p className="text-sm text-emerald-800 mt-1">
                  あと半分、その調子で頑張りましょう！
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 質問カード */}
        <div className="card-elevated p-8 mb-8 animate-fade-in">
          <div className="mb-2">
            <span className="badge badge-info">
              {currentQuestion?.type === 'scale' ? '5段階評価' : '2つ選択'}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-relaxed">
            {currentQuestion?.text}
          </h2>

          {currentQuestion?.type === 'scale' && (
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map(value => (
                <button
                  key={value}
                  onClick={() => handleScaleAnswer(value)}
                  className={`w-full p-5 rounded-xl border-2 transition-all duration-200 ${
                    currentAnswer === value
                      ? 'border-blue-600 bg-blue-50 shadow-md transform scale-[1.02]'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${
                      value === 5 ? 'bg-emerald-500 text-white' :
                      value === 4 ? 'bg-blue-500 text-white' :
                      value === 3 ? 'bg-gray-400 text-white' :
                      value === 2 ? 'bg-orange-500 text-white' :
                      'bg-red-500 text-white'
                    }`}>
                      {value}
                    </div>
                    <span className="font-semibold text-gray-900 text-left">
                      {value === 5 && 'とても当てはまる'}
                      {value === 4 && 'やや当てはまる'}
                      {value === 3 && 'どちらともいえない'}
                      {value === 2 && 'あまり当てはまらない'}
                      {value === 1 && 'まったく当てはまらない'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {currentQuestion?.type === 'priority' && (
            <div>
              <p className="text-sm font-medium text-gray-600 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                2つ選択してください（現在: {(currentAnswer as Priority[] || []).length}/2）
              </p>
              <div className="space-y-3">
                {currentQuestion.options?.map(option => {
                  const isSelected = (currentAnswer as Priority[] || []).includes(option.value as Priority);
                  return (
                    <button
                      key={option.value}
                      onClick={() => handlePriorityToggle(option.value as Priority)}
                      className={`w-full p-5 rounded-xl border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                          isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                        }`}>
                          {isSelected && (
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="font-semibold text-gray-900">{option.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ナビゲーションボタン */}
        <div className="flex justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            戻る
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentIndex === totalQuestions - 1 ? (
              <>
                診断結果を見る
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </>
            ) : (
              <>
                次へ
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
