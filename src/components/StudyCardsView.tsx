import React, { useState } from 'react';
import { FLASHCARDS } from '../data/examData';
import { BookOpen, Sparkles, ChevronLeft, ChevronRight, RotateCw, CheckCircle, Tag } from 'lucide-react';

export const StudyCardsView: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<string>('all');
  const [masteredCards, setMasteredCards] = useState<Record<number, boolean>>({});

  const lessons = ['all', 'Bài 1', 'Bài 2', 'Bài 3', 'Bài 4'];

  const filteredCards = FLASHCARDS.filter((card) => {
    if (selectedLesson === 'all') return true;
    return card.lesson.includes(selectedLesson);
  });

  const card = filteredCards[currentIdx] || filteredCards[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const toggleMastered = (id: number) => {
    setMasteredCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded-md">
              Góc Ôn Tập
            </span>
            <span className="text-xs text-slate-500 font-medium">Thẻ ghi nhớ trọng tâm</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Ôn Nhanh Kiến Thức Trọng Tâm 4 Bài (Tuần 1 – Tuần 9)
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            Lật thẻ ghi nhớ để nắm vững khái niệm, vai trò, kỹ thuật làm đất, chăm sóc và thu hoạch
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
          {lessons.map((les) => (
            <button
              key={les}
              onClick={() => {
                setSelectedLesson(les);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedLesson === les
                  ? 'bg-purple-600 text-white font-bold shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {les === 'all' ? 'Tất cả 4 bài' : les}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcard Active Deck */}
      {card ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-2 font-medium">
            <span>
              Thẻ {currentIdx + 1} / {filteredCards.length}
            </span>
            <span>
              Đã ghi nhớ: {Object.values(masteredCards).filter(Boolean).length} / {FLASHCARDS.length} thẻ
            </span>
          </div>

          {/* Interactive Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer min-h-[300px] md:min-h-[340px] bg-gradient-to-br from-white to-slate-50 rounded-3xl p-8 border-2 border-slate-200 shadow-lg hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top Card Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">
                  {card.lesson}
                </span>
                <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                  • {card.topic}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                  {card.level}
                </span>
                <span className="text-xs text-purple-600 font-semibold flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  {isFlipped ? 'Mặt sau (Đáp án)' : 'Mặt trước (Câu hỏi)'}
                </span>
              </div>
            </div>

            {/* Middle Content */}
            <div className="my-6 text-center">
              {!isFlipped ? (
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">
                    CÂU HỎI ÔN TẬP
                  </span>
                  <h3 className="text-lg md:text-2xl font-bold text-slate-900 leading-snug">
                    {card.front}
                  </h3>
                  <p className="text-xs text-purple-600 font-medium">
                    (Nhấp vào thẻ để lật xem câu trả lời)
                  </p>
                </div>
              ) : (
                <div className="space-y-4 text-left max-w-xl mx-auto animate-in fade-in zoom-in duration-200">
                  <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold block text-center">
                    KIẾN THỨC CẦN NẮM VỮNG
                  </span>
                  <div className="text-xs md:text-sm text-slate-800 whitespace-pre-line leading-relaxed bg-white/80 p-4 rounded-2xl border border-slate-200">
                    {card.back}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Tag className="w-3.5 h-3.5 text-purple-500" />
                <span className="font-semibold text-slate-700">Từ khóa:</span> {card.keyTerm}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMastered(card.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition ${
                  masteredCards[card.id]
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <CheckCircle className={`w-4 h-4 ${masteredCards[card.id] ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{masteredCards[card.id] ? 'Đã nhớ' : 'Đánh dấu đã nhớ'}</span>
              </button>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm transition"
              title="Thẻ trước"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-6 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs md:text-sm font-bold shadow-md shadow-purple-600/20 transition flex items-center gap-2"
            >
              <RotateCw className="w-4 h-4" />
              <span>Lật thẻ</span>
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm transition"
              title="Thẻ kế tiếp"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500 text-sm">Không tìm thấy thẻ nào cho bài học này.</p>
        </div>
      )}
    </div>
  );
};
