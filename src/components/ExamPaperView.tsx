import React, { useState } from 'react';
import {
  MULTIPLE_CHOICE_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  SHORT_ANSWER_QUESTIONS,
  ESSAY_QUESTIONS,
  EXAM_GENERAL_INFO,
} from '../data/examData';
import { Copy, Check, Printer, Cloud, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { uploadFileToDrive, getAccessToken, googleSignIn } from '../services/googleDriveService';

export const ExamPaperView: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [savingDrive, setSavingDrive] = useState(false);
  const [driveMsg, setDriveMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleCopyText = () => {
    let fullText = `TRƯỜNG THCS: .....................................................
HỌ VÀ TÊN HỌC SINH: .......................................
LỚP: 7....... - SBD: ..............................................

ĐỀ KIỂM TRA ĐỊNH KỲ GIỮA HỌC KỲ 1
MÔN: CÔNG NGHỆ 7 (Thời gian làm bài: 45 phút - Thang điểm 10,0)

PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (3,0 điểm)
(Mỗi câu chọn 1 đáp án đúng duy nhất, 0,25 đ/câu)
`;

    MULTIPLE_CHOICE_QUESTIONS.forEach((q) => {
      fullText += `\nCâu ${q.id}: ${q.question} (${q.level})\n`;
      fullText += `A. ${q.options.A}\n`;
      fullText += `B. ${q.options.B}\n`;
      fullText += `C. ${q.options.C}\n`;
      fullText += `D. ${q.options.D}\n`;
    });

    fullText += `\nPHẦN II. TRẮC NGHIỆM ĐÚNG/SAI (2,0 điểm)\n(Học sinh chọn Đúng hoặc Sai cho mỗi ý a, b, c, d)\n`;
    TRUE_FALSE_QUESTIONS.forEach((q) => {
      fullText += `\nCâu ${q.id}: ${q.scenario}\n`;
      q.items.forEach((item) => {
        fullText += `  ${item.subId}) ${item.statement}\n`;
      });
    });

    fullText += `\nPHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN (2,0 điểm)\n(Ghi câu trả lời ngắn gọn, 0,5 đ/câu)\n`;
    SHORT_ANSWER_QUESTIONS.forEach((q) => {
      fullText += `\nCâu ${q.id}: ${q.question}\n`;
    });

    fullText += `\nPHẦN IV. TỰ LUẬN (3,0 điểm)\n`;
    ESSAY_QUESTIONS.forEach((q) => {
      fullText += `\nCâu ${q.id} (${q.totalPoints} điểm): ${q.scenario}\n`;
      q.items.forEach((item) => {
        fullText += `  ${item.subId}) (${item.points} điểm): ${item.prompt}\n`;
      });
    });

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToDrive = async () => {
    setSavingDrive(true);
    setDriveMsg(null);
    try {
      let token = await getAccessToken();
      if (!token) {
        const loginRes = await googleSignIn();
        if (!loginRes) throw new Error('Vui lòng hoàn tất đăng nhập Google Drive.');
        token = loginRes.accessToken;
      }

      const dateStr = new Date().toISOString().slice(0, 10);
      const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8"><title>${EXAM_GENERAL_INFO.title}</title>
<style>
body { font-family: 'Times New Roman', serif; line-height: 1.6; padding: 40px; color: #111; }
h1, h2 { text-align: center; margin: 5px 0; }
.header-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
.header-table td { border: none; padding: 4px; }
.section-title { font-weight: bold; margin-top: 20px; font-size: 16px; border-bottom: 1px solid #333; }
.question { margin-bottom: 14px; }
.q-title { font-weight: bold; }
.options { margin-left: 20px; }
</style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td style="width: 45%; text-align: center;"><strong>${EXAM_GENERAL_INFO.schoolName}</strong><br><strong>TỔ KHTN & CÔNG NGHỆ</strong></td>
      <td style="width: 55%; text-align: center;"><strong>ĐỀ KIỂM TRA ĐỊNH KỲ GIỮA HỌC KỲ I</strong><br><strong>NĂM HỌC 2026 – 2027</strong><br><strong>Môn: CÔNG NGHỆ 7 (45 phút)</strong></td>
    </tr>
  </table>
  <hr/>
  <div class="section-title">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (3,0 điểm)</div>
  ${MULTIPLE_CHOICE_QUESTIONS.map(
    (q) => `<div class="question"><div class="q-title">Câu ${q.id}: ${q.question}</div><div class="options"><div>A. ${q.options.A}</div><div>B. ${q.options.B}</div><div>C. ${q.options.C}</div><div>D. ${q.options.D}</div></div></div>`
  ).join('')}
  <div class="section-title">PHẦN II. TRẮC NGHIỆM ĐÚNG/SAI (2,0 điểm)</div>
  ${TRUE_FALSE_QUESTIONS.map(
    (q) => `<div class="question"><div class="q-title">Câu ${q.id}: ${q.scenario}</div><div class="options">${q.items.map((it) => `<div>${it.subId}) ${it.statement}</div>`).join('')}</div></div>`
  ).join('')}
  <div class="section-title">PHẦN III. TRẢ LỜI NGẮN (2,0 điểm)</div>
  ${SHORT_ANSWER_QUESTIONS.map((q) => `<div class="question"><div class="q-title">Câu ${q.id}: ${q.question}</div></div>`).join('')}
  <div class="section-title">PHẦN IV. TỰ LUẬN (3,0 điểm)</div>
  ${ESSAY_QUESTIONS.map(
    (q) => `<div class="question"><div class="q-title">Câu ${q.id} (${q.totalPoints} đ): ${q.scenario}</div><div class="options">${q.items.map((it) => `<div><strong>${it.subId}) (${it.points} đ):</strong> ${it.prompt}</div>`).join('')}</div></div>`
  ).join('')}
  <p style="text-align: center; margin-top: 30px;"><strong>--- HẾT ---</strong></p>
</body>
</html>`;

      await uploadFileToDrive({
        name: `[De_Kiem_Tra]_Cong_Nghe_7_${dateStr}.html`,
        content: htmlContent,
        mimeType: 'text/html',
        description: 'Đề kiểm tra 45 phút môn Công nghệ 7',
      });

      setDriveMsg({
        type: 'success',
        text: 'Đã lưu đề thi thành công vào thư mục Google Drive!',
      });
      setTimeout(() => setDriveMsg(null), 5000);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Lưu vào Google Drive thất bại.';
      setDriveMsg({
        type: 'error',
        text: errorMsg,
      });
    } finally {
      setSavingDrive(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drive Status Alert */}
      {driveMsg && (
        <div
          className={`p-3.5 rounded-xl text-xs md:text-sm flex items-center justify-between gap-3 shadow-sm ${
            driveMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {driveMsg.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            )}
            <span>{driveMsg.text}</span>
          </div>
          <button
            onClick={() => setDriveMsg(null)}
            className="text-xs font-semibold underline hover:opacity-75"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Action Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-md">
            Phần 3
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Đề Kiểm Tra Đầy Đủ (Chuẩn In Ấn)</h2>
          <p className="text-xs text-slate-500">Môn Công nghệ 7 • Đầy đủ 4 phần • 45 phút</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSaveToDrive}
            disabled={savingDrive}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-medium rounded-xl border border-emerald-500/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition shadow-sm disabled:opacity-50"
            title="Lưu bản in HTML vào Google Drive"
          >
            {savingDrive ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
            ) : (
              <Cloud className="w-4 h-4 text-emerald-700" />
            )}
            <span>{savingDrive ? 'Đang lưu Drive...' : 'Lưu vào Drive'}</span>
          </button>

          <button
            onClick={handleCopyText}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-medium rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Đã sao chép!' : 'Sao chép văn bản'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-medium rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>In đề kiểm tra</span>
          </button>
        </div>
      </div>

      {/* Official Exam Sheet Container */}
      <div className="bg-white rounded-2xl border border-slate-300 p-6 md:p-10 shadow-sm font-sans max-w-4xl mx-auto print:shadow-none print:border-none print:p-0">
        {/* School & Student Header */}
        <div className="grid grid-cols-2 gap-4 pb-6 border-b-2 border-slate-900 text-xs md:text-sm">
          <div>
            <p className="font-bold uppercase tracking-wider text-slate-800">TRƯỜNG THCS: .......................................</p>
            <p className="mt-1">TỔ KHOA HỌC TỰ NHIÊN - CÔNG NGHỆ</p>
            <p className="mt-1 text-slate-600">ĐỀ KIỂM TRA CHÍNH THỨC</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-slate-900 uppercase">KIỂM TRA GIỮA HỌC KỲ 1</p>
            <p className="mt-1">NĂM HỌC: 2024 - 2025</p>
            <p className="font-medium text-emerald-800">Môn: CÔNG NGHỆ 7 (45 phút)</p>
          </div>
        </div>

        {/* Student Info Box */}
        <div className="my-4 p-3 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs md:text-sm">
          <div>Họ và tên: ..............................................</div>
          <div>Lớp: 7......</div>
          <div>Số báo danh: ........................</div>
        </div>

        {/* PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN */}
        <div className="mt-8">
          <div className="bg-slate-100 px-3 py-2 rounded-lg border-l-4 border-emerald-600 mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              PHẦN I. CÂU TRẮC NGHIỆM NHIỀU LỰA CHỌN (3,0 ĐIỂM)
            </h3>
            <span className="text-xs text-slate-500 font-medium italic">
              (Thí sinh chọn 1 đáp án đúng nhất từ Câu 1 đến Câu 12. Mỗi câu 0,25 đ)
            </span>
          </div>

          <div className="space-y-4">
            {MULTIPLE_CHOICE_QUESTIONS.map((q) => (
              <div key={q.id} className="p-3 rounded-lg hover:bg-slate-50/80 transition-colors border border-transparent hover:border-slate-200">
                <p className="text-xs md:text-sm font-semibold text-slate-900">
                  <span className="text-emerald-700">Câu {q.id}</span> ({q.level}): {q.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-xs md:text-sm text-slate-700 pl-2">
                  <div className="p-1.5 rounded bg-slate-50/60">
                    <span className="font-bold text-slate-900">A.</span> {q.options.A}
                  </div>
                  <div className="p-1.5 rounded bg-slate-50/60">
                    <span className="font-bold text-slate-900">B.</span> {q.options.B}
                  </div>
                  <div className="p-1.5 rounded bg-slate-50/60">
                    <span className="font-bold text-slate-900">C.</span> {q.options.C}
                  </div>
                  <div className="p-1.5 rounded bg-slate-50/60">
                    <span className="font-bold text-slate-900">D.</span> {q.options.D}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI */}
        <div className="mt-8">
          <div className="bg-slate-100 px-3 py-2 rounded-lg border-l-4 border-amber-600 mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG - SAI (2,0 ĐIỂM)
            </h3>
            <span className="text-xs text-slate-500 font-medium italic">
              (Thí sinh chọn Đúng hoặc Sai cho từng ý a, b, c, d trong mỗi câu)
            </span>
          </div>

          <div className="space-y-6">
            {TRUE_FALSE_QUESTIONS.map((q) => (
              <div key={q.id} className="p-4 rounded-xl bg-slate-50/60 border border-slate-200">
                <p className="text-xs md:text-sm font-semibold text-slate-900 mb-3">
                  <span className="text-amber-700 font-bold">Câu {q.id}:</span> {q.scenario}
                </p>
                <div className="space-y-2 text-xs md:text-sm text-slate-800">
                  {q.items.map((item) => (
                    <div key={item.subId} className="flex items-start justify-between gap-4 p-2 rounded bg-white border border-slate-200">
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-slate-900">{item.subId})</span>
                        <span>{item.statement}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 font-mono text-xs font-semibold text-slate-500">
                        <span className="border border-slate-300 px-2 py-0.5 rounded">[ Đ ]</span>
                        <span className="border border-slate-300 px-2 py-0.5 rounded">[ S ]</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PHẦN III: TRẢ LỜI NGẮN */}
        <div className="mt-8">
          <div className="bg-slate-100 px-3 py-2 rounded-lg border-l-4 border-purple-600 mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              PHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN (2,0 ĐIỂM)
            </h3>
            <span className="text-xs text-slate-500 font-medium italic">
              (Thí sinh ghi câu trả lời ngắn gọn vào ô tương ứng, mỗi câu 0,5 đ)
            </span>
          </div>

          <div className="space-y-4">
            {SHORT_ANSWER_QUESTIONS.map((q) => (
              <div key={q.id} className="p-3.5 rounded-xl bg-slate-50/60 border border-slate-200">
                <p className="text-xs md:text-sm font-semibold text-slate-900">
                  <span className="text-purple-700 font-bold">Câu {q.id}</span> ({q.level}): {q.question}
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="font-medium text-slate-500">Trả lời:</span>
                  <div className="h-7 flex-1 border-b-2 border-dotted border-slate-400"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PHẦN IV: TỰ LUẬN */}
        <div className="mt-8">
          <div className="bg-slate-100 px-3 py-2 rounded-lg border-l-4 border-blue-600 mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              PHẦN IV. TỰ LUẬN BÀI TẬP TÌNH HUỐNG (3,0 ĐIỂM)
            </h3>
            <span className="text-xs text-slate-500 font-medium italic">
              (Vận dụng kiến thức thực tế xử lý tình huống)
            </span>
          </div>

          <div className="space-y-6">
            {ESSAY_QUESTIONS.map((q) => (
              <div key={q.id} className="p-4 rounded-xl bg-blue-50/30 border border-blue-100">
                <p className="text-xs md:text-sm font-semibold text-slate-900 leading-relaxed">
                  <span className="text-blue-700 font-bold">Câu {q.id} ({q.totalPoints} điểm):</span> {q.scenario}
                </p>
                <div className="mt-3 space-y-3 pl-2 text-xs md:text-sm">
                  {q.items.map((item) => (
                    <div key={item.subId} className="space-y-1">
                      <p className="font-medium text-slate-800">
                        <span className="font-bold">{item.subId})</span> ({item.points} điểm): {item.prompt}
                      </p>
                      <div className="min-h-[50px] border border-dashed border-slate-300 rounded p-2 bg-white/60 text-slate-400 text-xs italic">
                        (Dành chỗ học sinh làm bài...)
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-4 border-t border-slate-300 text-center text-xs text-slate-500 font-medium italic">
          --- HẾT --- <br />
          (Cán bộ coi thi không giải thích gì thêm)
        </div>
      </div>
    </div>
  );
};
