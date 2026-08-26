import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  MULTIPLE_CHOICE_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  SHORT_ANSWER_QUESTIONS,
  ESSAY_QUESTIONS,
} from '../data/examData';
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Send,
  Eye,
  Award,
  BookOpen,
  HelpCircle,
  FileCheck,
  Sparkles,
} from 'lucide-react';

export const InteractiveTest: React.FC = () => {
  // Timer State (45 mins = 2700s)
  const [timeLeft, setTimeLeft] = useState<number>(45 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Student Answers
  const [mcAnswers, setMcAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({}); // key: `${qId}_${subId}`
  const [saAnswers, setSaAnswers] = useState<Record<number, string>>({});
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>({}); // key: `${qId}_${subId}`
  const [essaySelfScores, setEssaySelfScores] = useState<Record<string, number>>({});

  // Submission State
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);

  // Countdown effect
  useEffect(() => {
    if (!isTimerRunning || isSubmitted || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, isSubmitted, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Score Calculation
  const result = useMemo(() => {
    if (!isSubmitted) return null;

    // Part I: MC (12 x 0.25 = 3.0)
    let mcScore = 0;
    const mcDetails: Record<number, boolean> = {};
    MULTIPLE_CHOICE_QUESTIONS.forEach((q) => {
      const isCorrect = mcAnswers[q.id] === q.correctAnswer;
      mcDetails[q.id] = isCorrect;
      if (isCorrect) mcScore += q.points;
    });

    // Part II: TF (2 questions x 4 items)
    // Rule: 1 item correct = 0.1, 2 items = 0.25, 3 items = 0.5, 4 items = 1.0 (per question)
    let tfScore = 0;
    const tfDetails: Record<string, boolean> = {};
    const tfQuestionPoints: Record<number, number> = {};

    TRUE_FALSE_QUESTIONS.forEach((q) => {
      let correctCount = 0;
      q.items.forEach((item) => {
        const key = `${q.id}_${item.subId}`;
        const userAns = tfAnswers[key];
        const isCorrect = userAns === item.correctAnswer;
        tfDetails[key] = isCorrect;
        if (isCorrect) correctCount++;
      });

      let qPoint = 0;
      if (correctCount === 1) qPoint = 0.1;
      else if (correctCount === 2) qPoint = 0.25;
      else if (correctCount === 3) qPoint = 0.5;
      else if (correctCount === 4) qPoint = 1.0;

      tfQuestionPoints[q.id] = qPoint;
      tfScore += qPoint;
    });

    // Part III: Short Answer (4 x 0.5 = 2.0)
    let saScore = 0;
    const saDetails: Record<number, boolean> = {};
    SHORT_ANSWER_QUESTIONS.forEach((q) => {
      const rawUserAns = (saAnswers[q.id] || '').trim().toLowerCase();
      const isCorrect = q.acceptedAnswers.some((ans) => rawUserAns.includes(ans.toLowerCase()));
      saDetails[q.id] = isCorrect;
      if (isCorrect) saScore += q.points;
    });

    // Part IV: Essay (Total 3.0)
    let essayScore = 0;
    ESSAY_QUESTIONS.forEach((q) => {
      q.items.forEach((item) => {
        const key = `${q.id}_${item.subId}`;
        const selfScore = essaySelfScores[key] ?? (essayAnswers[key]?.trim() ? item.points * 0.8 : 0);
        essayScore += Math.min(item.points, Math.max(0, selfScore));
      });
    });

    const totalScore = Math.min(10.0, Number((mcScore + tfScore + saScore + essayScore).toFixed(2)));

    // Cognitive Level Breakdown
    let knowScore = 0;
    let understandScore = 0;
    let applyScore = 0;

    // MC
    MULTIPLE_CHOICE_QUESTIONS.forEach((q) => {
      if (mcDetails[q.id]) {
        if (q.level === 'Nhận biết') knowScore += q.points;
        else if (q.level === 'Thông hiểu') understandScore += q.points;
        else applyScore += q.points;
      }
    });

    // SA
    SHORT_ANSWER_QUESTIONS.forEach((q) => {
      if (saDetails[q.id]) {
        if (q.level === 'Nhận biết') knowScore += q.points;
        else if (q.level === 'Thông hiểu') understandScore += q.points;
        else applyScore += q.points;
      }
    });

    // TF approximation for cognition
    knowScore += (tfQuestionPoints[1] || 0) * 0.75;
    understandScore += (tfQuestionPoints[1] || 0) * 0.25 + (tfQuestionPoints[2] || 0) * 0.25;
    applyScore += (tfQuestionPoints[2] || 0) * 0.75;

    // Essay
    understandScore += (essaySelfScores['1_a'] ?? 0.6);
    applyScore += (essaySelfScores['1_b'] ?? 0.6) + (essaySelfScores['1_c'] ?? 0.4) + (essaySelfScores['2_a'] ?? 0.4) + (essaySelfScores['2_b'] ?? 0.4);

    return {
      totalScore,
      mcScore,
      tfScore,
      saScore,
      essayScore,
      mcDetails,
      tfDetails,
      saDetails,
      tfQuestionPoints,
      knowScore: Math.min(4.0, Number(knowScore.toFixed(2))),
      understandScore: Math.min(3.0, Number(understandScore.toFixed(2))),
      applyScore: Math.min(3.0, Number(applyScore.toFixed(2))),
    };
  }, [isSubmitted, mcAnswers, tfAnswers, saAnswers, essayAnswers, essaySelfScores]);

  const handleSubmitTest = () => {
    setIsSubmitted(true);
    setIsTimerRunning(false);
    setShowSubmitModal(false);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  const handleResetTest = () => {
    if (window.confirm('Bạn có chắc chắn muốn làm lại bài thi từ đầu không?')) {
      setMcAnswers({});
      setTfAnswers({});
      setSaAnswers({});
      setEssayAnswers({});
      setEssaySelfScores({});
      setIsSubmitted(false);
      setTimeLeft(45 * 60);
      setIsTimerRunning(true);
    }
  };

  // Total answered questions for status tracker
  const totalMcAnswered = Object.keys(mcAnswers).length;
  const totalTfAnswered = Object.keys(tfAnswers).length;
  const totalSaAnswered = Object.values(saAnswers).filter((v: string) => v && v.trim().length > 0).length;
  const totalEssayAnswered = Object.values(essayAnswers).filter((v: string) => v && v.trim().length > 0).length;

  return (
    <div className="space-y-6">
      {/* Sticky Top Status Bar */}
      <div className="bg-white rounded-2xl p-4 md:p-5 border border-slate-200 shadow-md sticky top-24 z-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Timer */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-base font-bold shadow-inner ${
              timeLeft < 300
                ? 'bg-rose-100 text-rose-700 border border-rose-300 animate-pulse'
                : 'bg-slate-900 text-emerald-400 border border-slate-700'
            }`}>
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="text-xs text-slate-500 hover:text-slate-800 underline font-medium"
              disabled={isSubmitted}
            >
              {isTimerRunning ? 'Tạm dừng' : 'Tiếp tục'}
            </button>
          </div>

          {/* Progress Summary */}
          <div className="flex items-center gap-4 text-xs">
            <div className="hidden sm:block text-slate-600">
              Tiến độ làm bài: <span className="font-bold text-slate-900">{totalMcAnswered}/12 trắc nghiệm</span> • <span className="font-bold text-slate-900">{totalTfAnswered}/8 ý Đ/S</span> • <span className="font-bold text-slate-900">{totalSaAnswered}/4 trả lời ngắn</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {isSubmitted ? (
              <button
                onClick={handleResetTest}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại đề</span>
              </button>
            ) : (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs md:text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition"
              >
                <Send className="w-4 h-4" />
                <span>Nộp bài chấm điểm</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Result Card when submitted */}
      {isSubmitted && result && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-700">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-3 py-1 rounded-full font-semibold mb-2">
                <Award className="w-4 h-4" />
                Kết Quả Đánh Giá Tự Động
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Tổng Điểm: <span className="text-emerald-400 font-mono">{result.totalScore.toFixed(2)}</span> / 10,0
              </h3>
              <p className="text-xs md:text-sm text-slate-300 mt-1">
                {result.totalScore >= 8.0
                  ? '🌟 Xuất sắc! Nắm vững kiến thức 4 bài và kỹ năng vận dụng thực tiễn rất tốt.'
                  : result.totalScore >= 6.5
                  ? '👍 Khá tốt! Đạt chuẩn yêu cầu cần đạt, cần lưu ý thêm các câu vận dụng.'
                  : '📖 Cần ôn tập lại các khái niệm cơ bản về làm đất, chăm sóc và phòng trừ sâu bệnh.'}
              </p>
            </div>

            {/* Score by Section Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center w-full md:w-auto">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block">Phần I: TN 4 LC</span>
                <span className="text-base font-bold text-blue-400">{result.mcScore.toFixed(2)} / 3.0</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block">Phần II: Đúng/Sai</span>
                <span className="text-base font-bold text-amber-400">{result.tfScore.toFixed(2)} / 2.0</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block">Phần III: TL Ngắn</span>
                <span className="text-base font-bold text-purple-400">{result.saScore.toFixed(2)} / 2.0</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block">Phần IV: Tự luận</span>
                <span className="text-base font-bold text-emerald-400">{result.essayScore.toFixed(2)} / 3.0</span>
              </div>
            </div>
          </div>

          {/* 3 Cognitive Level Score Bars */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/40 rounded-xl p-3.5 border border-slate-700">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">1. Nhận biết (40%)</span>
                <span className="font-bold text-blue-400">{result.knowScore.toFixed(1)} / 4,0 đ</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(result.knowScore / 4.0) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-800/40 rounded-xl p-3.5 border border-slate-700">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">2. Thông hiểu (30%)</span>
                <span className="font-bold text-amber-400">{result.understandScore.toFixed(1)} / 3,0 đ</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(result.understandScore / 3.0) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-800/40 rounded-xl p-3.5 border border-slate-700">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">3. Vận dụng (30%)</span>
                <span className="font-bold text-emerald-400">{result.applyScore.toFixed(1)} / 3,0 đ</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(result.applyScore / 3.0) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Interactive Test Area */}
      <div className="space-y-8">
        {/* PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 font-bold text-sm flex items-center justify-center">
                  I
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 CÂU – 3,0 ĐIỂM)
                </h3>
              </div>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                0,25 điểm / câu
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Chọn 1 đáp án đúng nhất trong các phương án A, B, C, D dưới đây:
            </p>
          </div>

          <div className="space-y-6">
            {MULTIPLE_CHOICE_QUESTIONS.map((q) => {
              const selectedOpt = mcAnswers[q.id];
              const isCorrect = isSubmitted && selectedOpt === q.correctAnswer;
              const isWrong = isSubmitted && selectedOpt && selectedOpt !== q.correctAnswer;
              const isUnanswered = isSubmitted && !selectedOpt;

              return (
                <div
                  key={q.id}
                  id={`mc-${q.id}`}
                  className={`p-5 rounded-2xl border transition-all ${
                    isSubmitted
                      ? isCorrect
                        ? 'bg-emerald-50/40 border-emerald-300'
                        : 'bg-rose-50/30 border-rose-300'
                      : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <p className="text-sm md:text-base font-semibold text-slate-900 leading-snug">
                      <span className="text-emerald-700 font-bold">Câu {q.id}:</span> {q.question}
                    </p>
                    <div className="flex items-center gap-2 shrink-0 text-xs">
                      <span className="bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded font-mono">
                        {q.level}
                      </span>
                      {isSubmitted && (
                        isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                            <CheckCircle2 className="w-4 h-4" /> +0.25đ
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-600 font-bold">
                            <XCircle className="w-4 h-4" /> 0đ
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                      const optionText = q.options[optKey];
                      const isSelected = selectedOpt === optKey;
                      const isAnswerKey = isSubmitted && optKey === q.correctAnswer;

                      let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80';
                      if (isSelected) {
                        btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20 font-medium';
                      }
                      if (isSubmitted) {
                        if (isAnswerKey) {
                          btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 line-through';
                        }
                      }

                      return (
                        <button
                          key={optKey}
                          onClick={() => !isSubmitted && setMcAnswers((prev) => ({ ...prev, [q.id]: optKey }))}
                          disabled={isSubmitted}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-left text-xs md:text-sm transition ${btnStyle}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${
                              isSelected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-700 border border-slate-300'
                            }`}
                          >
                            {optKey}
                          </span>
                          <span className="pt-0.5">{optionText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation when submitted */}
                  {isSubmitted && (
                    <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-700 bg-white/80 p-3 rounded-xl space-y-1">
                      <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Đáp án đúng: {q.correctAnswer} • Căn cứ: {q.sgkRef}</span>
                      </div>
                      <p className="text-slate-600 italic">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* PHẦN II: TRẮC NGHIỆM ĐÚNG - SAI */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center">
                  II
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  PHẦN II. TRẮC NGHIỆM ĐÚNG - SAI (2 CÂU / 8 Ý – 2,0 ĐIỂM)
                </h3>
              </div>
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                Đúng 1 ý = 0.1đ • 2 ý = 0.25đ • 3 ý = 0.5đ • 4 ý = 1.0đ
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Thí sinh chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định a, b, c, d trong mỗi tình huống:
            </p>
          </div>

          <div className="space-y-6">
            {TRUE_FALSE_QUESTIONS.map((q) => (
              <div key={q.id} className="p-5 rounded-2xl bg-slate-50/50 border border-slate-200 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm md:text-base font-semibold text-slate-900">
                    <span className="text-amber-700 font-bold">Câu {q.id}:</span> {q.scenario}
                  </p>
                  {isSubmitted && result && (
                    <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 font-mono">
                      Đạt: {(result.tfQuestionPoints[q.id] || 0).toFixed(2)} / 1.0 đ
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {q.items.map((item) => {
                    const key = `${q.id}_${item.subId}`;
                    const userVal = tfAnswers[key];
                    const isItemCorrect = isSubmitted && userVal === item.correctAnswer;

                    return (
                      <div
                        key={item.subId}
                        className={`p-3.5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 transition ${
                          isSubmitted
                            ? isItemCorrect
                              ? 'bg-emerald-50/60 border-emerald-300'
                              : 'bg-rose-50/60 border-rose-300'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 text-xs md:text-sm text-slate-800">
                          <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs">
                            {item.subId})
                          </span>
                          <span>{item.statement}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
                          <button
                            onClick={() => !isSubmitted && setTfAnswers((prev) => ({ ...prev, [key]: true }))}
                            disabled={isSubmitted}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                              userVal === true
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                            }`}
                          >
                            Đúng
                          </button>
                          <button
                            onClick={() => !isSubmitted && setTfAnswers((prev) => ({ ...prev, [key]: false }))}
                            disabled={isSubmitted}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                              userVal === false
                                ? 'bg-amber-600 text-white shadow-sm'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                            }`}
                          >
                            Sai
                          </button>

                          {isSubmitted && (
                            <span className="text-xs ml-2 font-mono font-bold">
                              {item.correctAnswer ? (
                                <span className="text-blue-700">[Chuẩn: ĐÚNG]</span>
                              ) : (
                                <span className="text-amber-700">[Chuẩn: SAI]</span>
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div className="pt-2 text-xs text-slate-600 space-y-1 bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                    <p className="font-bold text-amber-900">Giải thích chi tiết & Căn cứ SGK:</p>
                    {q.items.map((it) => (
                      <p key={it.subId} className="text-[11px] text-slate-600">
                        • <strong>{it.subId})</strong> {it.explanation} <em>({it.sgkRef})</em>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PHẦN III: TRẢ LỜI NGẮN */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-purple-100 text-purple-800 font-bold text-sm flex items-center justify-center">
                  III
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN (4 CÂU – 2,0 ĐIỂM)
                </h3>
              </div>
              <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
                0,5 điểm / câu
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Nhập câu trả lời ngắn gọn (thuật ngữ, tên chất, biện pháp kỹ thuật) vào ô bên dưới:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SHORT_ANSWER_QUESTIONS.map((q) => {
              const userVal = saAnswers[q.id] || '';
              const isCorrect = isSubmitted && result?.saDetails[q.id];

              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-2xl border flex flex-col justify-between transition ${
                    isSubmitted
                      ? isCorrect
                        ? 'bg-emerald-50/50 border-emerald-300'
                        : 'bg-rose-50/50 border-rose-300'
                      : 'bg-slate-50/50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded">
                        Câu {q.id} ({q.level})
                      </span>
                      {isSubmitted && (
                        isCorrect ? (
                          <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> +0.5đ
                          </span>
                        ) : (
                          <span className="text-rose-600 font-bold text-xs flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> 0đ
                          </span>
                        )
                      )}
                    </div>
                    <p className="text-xs md:text-sm font-semibold text-slate-900 mb-3">
                      {q.question}
                    </p>
                  </div>

                  <div className="space-y-2 mt-2">
                    <input
                      type="text"
                      placeholder="Nhập câu trả lời của em..."
                      value={userVal}
                      onChange={(e) => !isSubmitted && setSaAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      disabled={isSubmitted}
                      className="w-full px-3.5 py-2 text-xs md:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
                    />

                    {isSubmitted && (
                      <div className="text-[11px] text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                        <p className="font-bold text-emerald-800">
                          Đáp án chuẩn: <span className="underline">{q.acceptedAnswers[0]}</span>
                        </p>
                        <p className="text-slate-500">{q.explanation} <em>({q.sgkRef})</em></p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PHẦN IV: TỰ LUẬN TÌNH HUỐNG */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center">
                  IV
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  PHẦN IV. TỰ LUẬN XỬ LÝ TÌNH HUỐNG THỰC TIỄN (2 BÀI – 3,0 ĐIỂM)
                </h3>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Thang 3,0 điểm
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Học sinh trình bày câu trả lời tự luận. Sau khi nộp bài, hệ thống sẽ mở bảng tiêu chí chấm Rubric để em đối chiếu chi tiết:
            </p>
          </div>

          <div className="space-y-6">
            {ESSAY_QUESTIONS.map((q) => (
              <div key={q.id} className="p-5 rounded-2xl bg-blue-50/20 border border-blue-100 space-y-4">
                <p className="text-sm md:text-base font-semibold text-slate-900">
                  <span className="text-blue-700 font-bold">Câu {q.id} ({q.totalPoints} điểm):</span> {q.scenario}
                </p>

                <div className="space-y-4">
                  {q.items.map((item) => {
                    const key = `${q.id}_${item.subId}`;
                    const essayText = essayAnswers[key] || '';
                    const currentSelfScore = essaySelfScores[key] ?? item.points;

                    return (
                      <div key={item.subId} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs md:text-sm font-semibold text-slate-800">
                            <span className="font-bold text-blue-800">{item.subId})</span> ({item.points} điểm): {item.prompt}
                          </p>
                          <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono shrink-0">
                            {item.level}
                          </span>
                        </div>

                        <textarea
                          rows={3}
                          placeholder="Trình bày câu trả lời của em tại đây..."
                          value={essayText}
                          onChange={(e) => !isSubmitted && setEssayAnswers((prev) => ({ ...prev, [key]: e.target.value }))}
                          disabled={isSubmitted}
                          className="w-full p-3 text-xs md:text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                        />

                        {isSubmitted && (
                          <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-200 text-xs space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                                <FileCheck className="w-4 h-4 text-emerald-600" />
                                Hướng dẫn chấm & Đáp án mẫu chuẩn SGK:
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-slate-600">Tự chấm điểm:</span>
                                <select
                                  value={currentSelfScore}
                                  onChange={(e) =>
                                    setEssaySelfScores((prev) => ({
                                      ...prev,
                                      [key]: parseFloat(e.target.value),
                                    }))
                                  }
                                  className="font-mono font-bold bg-white border border-emerald-400 rounded px-2 py-0.5 text-xs text-emerald-900"
                                >
                                  <option value={item.points}>{item.points} đ (Đạt tối đa)</option>
                                  <option value={item.points * 0.75}>{(item.points * 0.75).toFixed(2)} đ (Khá)</option>
                                  <option value={item.points * 0.5}>{(item.points * 0.5).toFixed(2)} đ (Đạt 50%)</option>
                                  <option value={0}>0 đ (Chưa đạt)</option>
                                </select>
                              </div>
                            </div>

                            <div className="bg-white/90 p-2.5 rounded-lg border border-emerald-100 text-slate-700 whitespace-pre-line leading-relaxed">
                              {item.sampleAnswer}
                            </div>

                            <div className="text-[11px] text-slate-500">
                              <strong>Tiêu chí chấm năng lực:</strong>
                              <ul className="list-disc pl-4 mt-0.5">
                                {item.gradingCriteria.map((crit, cIdx) => (
                                  <li key={cIdx}>
                                    {crit.criterion} (Tối đa {crit.maxPoints} đ)
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-150">
            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Xác Nhận Nộp Bài Kiểm Tra?
            </h4>
            <p className="text-xs md:text-sm text-slate-600 mt-2">
              Thời gian còn lại: <strong className="text-slate-900 font-mono">{formatTime(timeLeft)}</strong>.
            </p>

            <div className="my-4 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <p className="flex justify-between">
                <span>Trắc nghiệm nhiều lựa chọn:</span>
                <span className="font-bold">{totalMcAnswered} / 12 câu</span>
              </p>
              <p className="flex justify-between">
                <span>Trắc nghiệm Đúng / Sai:</span>
                <span className="font-bold">{totalTfAnswered} / 8 ý</span>
              </p>
              <p className="flex justify-between">
                <span>Trả lời ngắn:</span>
                <span className="font-bold">{totalSaAnswered} / 4 câu</span>
              </p>
              <p className="flex justify-between">
                <span>Tự luận tình huống:</span>
                <span className="font-bold">{totalEssayAnswered} / 5 ý</span>
              </p>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 text-xs md:text-sm font-medium rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700"
              >
                Tiếp tục làm bài
              </button>
              <button
                onClick={handleSubmitTest}
                className="px-4 py-2 text-xs md:text-sm font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
