import React from 'react';
import {
  MULTIPLE_CHOICE_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  SHORT_ANSWER_QUESTIONS,
  ESSAY_QUESTIONS,
} from '../data/examData';
import { Award, CheckCircle, BookOpen, AlertCircle, FileSpreadsheet } from 'lucide-react';

export const AnswerGuideView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-md">
            Phần 4
          </span>
          <span className="text-xs text-slate-500 font-medium">Quy chuẩn chấm bài & Biểu điểm</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM ĐỊNH KỲ GIỮA HỌC KỲ 1
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Môn: Công nghệ 7 • Thang điểm 10,0 • Hướng dẫn chấm linh hoạt theo tiêu chí phát triển năng lực
        </p>
      </div>

      {/* PHẦN I: ĐÁP ÁN TRẮC NGHIỆM NHIỀU LỰA CHỌN */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              PHẦN I. ĐÁP ÁN TRẮC NGHIỆM NHIỀU LỰA CHỌN (3,0 ĐIỂM)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium font-mono">12 câu x 0,25 đ = 3,0 đ</span>
        </div>

        <div className="p-5 space-y-4">
          {/* Quick Matrix Row */}
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  {MULTIPLE_CHOICE_QUESTIONS.map((q) => (
                    <th key={q.id} className="p-2 border border-slate-200 min-w-[36px]">
                      C{q.id}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="font-bold font-mono text-emerald-700 bg-emerald-50/40">
                  {MULTIPLE_CHOICE_QUESTIONS.map((q) => (
                    <td key={q.id} className="p-2.5 border border-slate-200 text-sm">
                      {q.correctAnswer}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Detailed Explanations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
            {MULTIPLE_CHOICE_QUESTIONS.map((q) => (
              <div key={q.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="flex items-center justify-between font-semibold mb-1">
                  <span className="text-slate-800">
                    Câu {q.id}: Đáp án <strong className="text-emerald-700 text-sm font-mono font-extrabold">{q.correctAnswer}</strong>
                  </span>
                  <span className="text-[11px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {q.sgkRef}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{q.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PHẦN II: ĐÁP ÁN TRẮC NGHIỆM ĐÚNG/SAI */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              PHẦN II. ĐÁP ÁN TRẮC NGHIỆM ĐÚNG - SAI (2,0 ĐIỂM)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Quy tắc chuẩn QĐ 764/BGDĐT</span>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200 text-xs text-amber-950 font-medium">
            💡 <strong>Quy tắc tính điểm theo lệnh hỏi trong 1 câu:</strong> Đúng 1 ý: <strong>0,1 đ</strong> • Đúng 2 ý: <strong>0,25 đ</strong> • Đúng 3 ý: <strong>0,5 đ</strong> • Đúng 4 ý: <strong>1,0 đ</strong>.
          </div>

          <div className="space-y-4">
            {TRUE_FALSE_QUESTIONS.map((q) => (
              <div key={q.id} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-100/70 px-4 py-2.5 font-semibold text-xs md:text-sm text-slate-800 border-b border-slate-200">
                  Câu {q.id}: {q.scenario}
                </div>
                <div className="divide-y divide-slate-100 text-xs md:text-sm">
                  {q.items.map((item) => (
                    <div key={item.subId} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/80">
                      <div className="flex items-start gap-2">
                        <span className="font-bold font-mono text-slate-700 bg-slate-200/70 px-2 py-0.5 rounded text-xs">
                          {item.subId})
                        </span>
                        <span className="text-slate-800">{item.statement}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                        <span
                          className={`font-mono font-bold text-xs px-2.5 py-1 rounded-md ${
                            item.correctAnswer
                              ? 'bg-blue-100 text-blue-900 border border-blue-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}
                        >
                          {item.correctAnswer ? 'ĐÚNG (Đ)' : 'SAI (S)'}
                        </span>
                        <span className="text-[11px] text-slate-500 italic max-w-xs text-right hidden lg:block">
                          {item.sgkRef}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PHẦN III: ĐÁP ÁN TRẢ LỜI NGẮN */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              PHẦN III. ĐÁP ÁN TRẮC NGHIỆM TRẢ LỜI NGẮN (2,0 ĐIỂM)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium font-mono">4 câu x 0,5 đ = 2,0 đ</span>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SHORT_ANSWER_QUESTIONS.map((q) => (
              <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs md:text-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded text-xs">
                    Câu {q.id} (0,5 điểm)
                  </span>
                  <span className="text-[11px] text-slate-500">{q.sgkRef}</span>
                </div>
                <p className="text-slate-700 text-xs">{q.question}</p>
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                  <p className="text-xs font-bold text-emerald-900">
                    Đáp án chấp nhận: <span className="font-mono underline">{q.acceptedAnswers[0]}</span>
                  </p>
                  <p className="text-[11px] text-emerald-800 mt-1">
                    <em>(Các cách diễn đạt tương đương: {q.acceptedAnswers.slice(1).join(', ')})</em>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PHẦN IV: HƯỚNG DẪN CHẤM TỰ LUẬN & BIỂU ĐIỂM CHI TIẾT */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-base md:text-lg">
              PHẦN IV. BIỂU ĐIỂM & HƯỚNG DẪN CHẤM TỰ LUẬN (3,0 ĐIỂM)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Theo rubric phát triển năng lực</span>
        </div>

        <div className="p-5 space-y-6">
          {ESSAY_QUESTIONS.map((q) => (
            <div key={q.id} className="border border-slate-200 rounded-2xl p-5 bg-slate-50/40 space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-md">
                  Câu {q.id} ({q.totalPoints} điểm)
                </span>
                <p className="text-xs md:text-sm font-semibold text-slate-900 mt-2 leading-relaxed">
                  {q.scenario}
                </p>
              </div>

              <div className="space-y-4">
                {q.items.map((item) => (
                  <div key={item.subId} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs md:text-sm font-bold text-slate-800">
                        {item.subId}) ({item.points} điểm): {item.prompt}
                      </p>
                      <span className="text-[11px] text-slate-500 font-mono shrink-0">{item.sgkRef}</span>
                    </div>

                    <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-100 text-xs text-slate-800 space-y-1">
                      <span className="font-bold text-emerald-900 block">Nội dung yêu cầu cần đạt (Đáp án chuẩn):</span>
                      <p className="whitespace-pre-line leading-relaxed">{item.sampleAnswer}</p>
                    </div>

                    {/* Criteria Rubric */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 font-semibold">
                            <th className="p-2 border border-slate-200">Tiêu chí đánh giá mức độ</th>
                            <th className="p-2 border border-slate-200 text-center w-24">Điểm tối đa</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.gradingCriteria.map((crit, cIdx) => (
                            <tr key={cIdx} className="hover:bg-slate-50">
                              <td className="p-2 border border-slate-200 text-slate-700">
                                {crit.criterion}
                              </td>
                              <td className="p-2 border border-slate-200 text-center font-mono font-bold text-emerald-700">
                                {crit.maxPoints} đ
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
