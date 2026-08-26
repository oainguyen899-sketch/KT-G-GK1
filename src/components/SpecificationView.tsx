import React, { useState } from 'react';
import { OFFICIAL_SPEC_UNITS } from '../data/specificationData';
import { OfficialSpecUnit, OfficialSpecLevelBlock, QuestionBadgeInfo, CognitionLevel } from '../types';
import {
  ListChecks,
  Search,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  TableProperties,
  Layers,
  FileText,
  Copy,
  Printer,
  Check,
  Sparkles,
  Info,
  ChevronRight,
  Eye,
  X,
  Target,
  Award,
  Filter,
  ArrowUpDown,
  BookMarked,
  ShieldCheck,
} from 'lucide-react';

export const SpecificationView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'export'>('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'all' | CognitionLevel>('all');
  const [selectedLesson, setSelectedLesson] = useState<number | 'all'>('all');
  const [selectedType, setSelectedType] = useState<'all' | 'mc' | 'tf' | 'sa' | 'essay'>('all');
  const [inspectingQuestion, setInspectingQuestion] = useState<QuestionBadgeInfo | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  // Filter logic
  const filteredUnits = OFFICIAL_SPEC_UNITS.filter((unit) => {
    if (selectedLesson !== 'all' && unit.lessonNumber !== selectedLesson) {
      return false;
    }
    return true;
  }).map((unit) => {
    const filteredBlocks = unit.levelBlocks.filter((block) => {
      if (selectedLevel !== 'all' && block.level !== selectedLevel) {
        return false;
      }
      if (selectedType !== 'all') {
        const hasType =
          (selectedType === 'mc' && block.mcItems.length > 0) ||
          (selectedType === 'tf' && block.tfItems.length > 0) ||
          (selectedType === 'sa' && block.saItems.length > 0) ||
          (selectedType === 'essay' && block.essayItems.length > 0);
        if (!hasType) return false;
      }
      if (searchTerm.trim() !== '') {
        const term = searchTerm.toLowerCase();
        const matchText =
          unit.lesson.toLowerCase().includes(term) ||
          block.yccdContent.toLowerCase().includes(term) ||
          block.actionVerb.toLowerCase().includes(term) ||
          block.level.toLowerCase().includes(term) ||
          block.mcItems.some((q) => q.code.toLowerCase().includes(term) || q.questionText.toLowerCase().includes(term)) ||
          block.tfItems.some((q) => q.code.toLowerCase().includes(term) || q.questionText.toLowerCase().includes(term)) ||
          block.saItems.some((q) => q.code.toLowerCase().includes(term) || q.questionText.toLowerCase().includes(term)) ||
          block.essayItems.some((q) => q.code.toLowerCase().includes(term) || q.questionText.toLowerCase().includes(term));
        return matchText;
      }
      return true;
    });

    return {
      ...unit,
      levelBlocks: filteredBlocks,
    };
  }).filter((unit) => unit.levelBlocks.length > 0);

  // Copy Markdown table function
  const handleCopyMarkdown = () => {
    let md = `# BẢN ĐẶC TẢ ĐỀ KIỂM TRA ĐỊNH KỲ GIỮA HỌC KỲ 1\n`;
    md += `**Môn**: Công nghệ 7 – Phân môn Trồng trọt (Bộ sách Kết nối tri thức với cuộc sống)\n`;
    md += `**Thời gian làm bài**: 45 phút | **Thang điểm**: 10.0 | **Tỉ lệ**: 40% Nhận biết - 30% Thông hiểu - 30% Vận dụng\n\n`;
    md += `| TT | Chương / Chủ đề | Nội dung / Đơn vị kiến thức | Mức độ đánh giá | Yêu cầu cần đạt | Phần I (TNKQ 4 lựa chọn) | Phần II (TNKQ Đúng/Sai) | Phần III (TNKQ Trả lời ngắn) | Phần IV (Tự luận) | Tổng điểm |\n`;
    md += `|---|---|---|---|---|---|---|---|---|---|\n`;

    OFFICIAL_SPEC_UNITS.forEach((unit) => {
      unit.levelBlocks.forEach((block, bIdx) => {
        const mcStr = block.mcItems.map((q) => `${q.code} (${q.points}đ)`).join(', ') || '—';
        const tfStr = block.tfItems.map((q) => `${q.code} (${q.points}đ)`).join(', ') || '—';
        const saStr = block.saItems.map((q) => `${q.code} (${q.points}đ)`).join(', ') || '—';
        const essayStr = block.essayItems.map((q) => `${q.code} (${q.points}đ)`).join(', ') || '—';

        const ttCol = bIdx === 0 ? unit.id : '';
        const topicCol = bIdx === 0 ? unit.topic : '';
        const lessonCol = bIdx === 0 ? unit.lesson : '';

        md += `| ${ttCol} | ${topicCol} | ${lessonCol} | ${block.level} | **${block.actionVerb}**: ${block.yccdContent} | ${mcStr} | ${tfStr} | ${saStr} | ${essayStr} | ${block.totalPoints.toFixed(2)}đ |\n`;
      });
      md += `| | | **Tổng ${unit.lesson}** | | | | | | | **${unit.totalLessonPoints.toFixed(1)}đ (${unit.percent}%)** |\n`;
    });

    md += `| | | **TỔNG CỘNG TOÀN ĐỀ** | | | **12 câu (3.0đ)** | **2 câu - 8 ý (2.0đ)** | **4 câu (2.0đ)** | **2 câu - 5 ý (3.0đ)** | **10.0 điểm (100%)** |\n`;

    navigator.clipboard.writeText(md);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const getLevelColor = (level: CognitionLevel) => {
    switch (level) {
      case 'Nhận biết':
        return {
          bg: 'bg-blue-50',
          text: 'text-blue-700',
          border: 'border-blue-200',
          badge: 'bg-blue-100 text-blue-800 border-blue-300',
          bullet: 'text-blue-500',
        };
      case 'Thông hiểu':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-700',
          border: 'border-amber-200',
          badge: 'bg-amber-100 text-amber-800 border-amber-300',
          bullet: 'text-amber-500',
        };
      case 'Vận dụng':
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-700',
          border: 'border-emerald-200',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          bullet: 'text-emerald-500',
        };
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'mc':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'tf':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'sa':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'essay':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Official Specification Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-emerald-700 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
                VĂN BẢN QUẢN LÝ CHUYÊN MÔN
              </span>
              <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-200">
                Công văn 7991/BGDĐT-GDTrH
              </span>
              <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-blue-200">
                Thông tư 22/2021/TT-BGDĐT
              </span>
            </div>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
              BẢN ĐẶC TẢ ĐỀ KIỂM TRA ĐỊNH KỲ GIỮA HỌC KỲ 1
            </h2>

            <p className="text-xs md:text-sm text-slate-600 max-w-3xl leading-relaxed">
              <strong>Môn: Công nghệ 7</strong> • <strong>Phần một: Trồng trọt</strong> (Từ Bài 1 đến Bài 4 — SGK Kết nối tri thức với cuộc sống).
              Thời lượng 45 phút, Thang điểm 10.0, Kết hợp 4 định dạng câu hỏi chuẩn Quyết định 764/QĐ-BGDĐT.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <button
              onClick={handleCopyMarkdown}
              id="btn-copy-spec"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 transition shadow-sm"
              title="Sao chép bảng đặc tả chuẩn Markdown"
            >
              {copiedText ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Đã sao chép!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-600" />
                  <span>Sao chép Markdown</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              id="btn-print-spec"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>In bản đặc tả</span>
            </button>
          </div>
        </div>

        {/* Statistical KPI Strip */}
        <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Phạm vi</div>
            <div className="text-lg font-bold text-slate-800 mt-0.5">4 Bài học</div>
            <div className="text-[11px] text-slate-500">Bài 1, 2, 3, 4 (SGK)</div>
          </div>

          <div className="bg-blue-50/60 rounded-xl p-3 border border-blue-200/80">
            <div className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider">1. Nhận biết</div>
            <div className="text-lg font-bold text-blue-900 mt-0.5">4.0 điểm</div>
            <div className="text-[11px] text-blue-700">40% • 12 lệnh hỏi</div>
          </div>

          <div className="bg-amber-50/60 rounded-xl p-3 border border-amber-200/80">
            <div className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">2. Thông hiểu</div>
            <div className="text-lg font-bold text-amber-900 mt-0.5">3.0 điểm</div>
            <div className="text-[11px] text-amber-700">30% • 8 lệnh hỏi</div>
          </div>

          <div className="bg-emerald-50/60 rounded-xl p-3 border border-emerald-200/80">
            <div className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">3. Vận dụng</div>
            <div className="text-lg font-bold text-emerald-900 mt-0.5">3.0 điểm</div>
            <div className="text-[11px] text-emerald-700">30% • 9 lệnh hỏi</div>
          </div>

          <div className="bg-purple-50/60 rounded-xl p-3 border border-purple-200/80">
            <div className="text-[11px] font-semibold text-purple-700 uppercase tracking-wider">Chỉ báo YCCĐ</div>
            <div className="text-lg font-bold text-purple-900 mt-0.5">24 YCCĐ</div>
            <div className="text-[11px] text-purple-700">Chuẩn hóa GDPT 2018</div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-3 shadow-sm">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Tổng cộng</div>
            <div className="text-lg font-bold text-emerald-400 mt-0.5">10.0 điểm</div>
            <div className="text-[11px] text-slate-300">100% • 45 phút</div>
          </div>
        </div>
      </div>

      {/* Control Navigation & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* View Mode Switcher */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 self-start">
            <button
              onClick={() => setViewMode('table')}
              id="tab-spec-table"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TableProperties className="w-3.5 h-3.5 text-emerald-600" />
              <span>Bảng chuẩn Công văn (Bộ GD&ĐT)</span>
            </button>

            <button
              onClick={() => setViewMode('cards')}
              id="tab-spec-cards"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'cards'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>Khung năng lực theo Bài học</span>
            </button>

            <button
              onClick={() => setViewMode('export')}
              id="tab-spec-export"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'export'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-purple-600" />
              <span>Bản in / Xuất văn bản</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm YCCĐ, động từ, mã câu (C1, TL1...)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1 text-slate-400 font-semibold mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Lọc:</span>
          </div>

          {/* Level Filter */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {(['all', 'Nhận biết', 'Thông hiểu', 'Vận dụng'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  selectedLevel === lvl
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl === 'all' ? 'Tất cả cấp độ' : lvl}
              </button>
            ))}
          </div>

          {/* Lesson Filter */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            <button
              onClick={() => setSelectedLesson('all')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                selectedLesson === 'all'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cả 4 bài
            </button>
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                onClick={() => setSelectedLesson(num)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  selectedLesson === num
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bài {num}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {[
              { id: 'all', label: 'Tất cả định dạng' },
              { id: 'mc', label: 'Phần I (MC)' },
              { id: 'tf', label: 'Phần II (Đ/S)' },
              { id: 'sa', label: 'Phần III (Ngắn)' },
              { id: 'essay', label: 'Phần IV (TL)' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedType(t.id as any)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  selectedType === t.id
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* VIEW 1: OFFICIAL MOET TABLE SPECIFICATION */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-2xl border border-slate-300 shadow-sm overflow-hidden p-6">
          {/* Official Document Header */}
          <div className="text-center pb-6 border-b border-slate-300 space-y-1.5">
            <h2 className="text-base sm:text-lg md:text-xl font-black text-slate-900 uppercase tracking-wide">
              ĐẶC TẢ ĐỀ KIỂM TRA GIỮA KÌ I – NĂM HỌC 2026 – 2027
            </h2>
            <div className="text-xs sm:text-sm font-bold text-slate-800">
              Môn: Công nghệ 7 (Phân môn Trồng trọt – Bộ sách Kết nối tri thức với cuộc sống)
            </div>
            <div className="text-xs text-slate-600 font-medium">
              Thời gian làm bài: 45 phút • Thang điểm: 10,0 điểm • Tỉ lệ nhận thức: 40% Nhận biết – 30% Thông hiểu – 30% Vận dụng
            </div>
          </div>

          <div className="overflow-x-auto mt-6">
            <table className="w-full text-xs border-collapse border border-slate-900 table-fixed min-w-[1100px]">
              <colgroup>
                <col className="w-10" />
                <col className="w-28" />
                <col className="w-44" />
                <col className="min-w-[320px]" />
                {/* TNKQ Nhiều lựa chọn */}
                <col className="w-11" />
                <col className="w-11" />
                <col className="w-11" />
                {/* TNKQ Đúng - Sai */}
                <col className="w-11" />
                <col className="w-11" />
                <col className="w-11" />
                {/* TNKQ Trả lời ngắn */}
                <col className="w-11" />
                <col className="w-11" />
                <col className="w-11" />
                {/* Tự luận */}
                <col className="w-11" />
                <col className="w-11" />
                <col className="w-11" />
              </colgroup>
              <thead>
                {/* Header Row 1 */}
                <tr className="bg-slate-100 text-slate-900 font-bold border-b border-slate-900 text-center">
                  <th rowSpan={2} className="p-2 border border-slate-900 align-middle">
                    TT
                  </th>
                  <th rowSpan={2} className="p-2 border border-slate-900 align-middle">
                    Chủ đề
                  </th>
                  <th rowSpan={2} className="p-2 border border-slate-900 align-middle">
                    Nội dung/đơn vị kiến thức
                  </th>
                  <th rowSpan={2} className="p-2 border border-slate-900 align-middle">
                    Đặc tả nội dung theo năng lực của môn học
                  </th>
                  <th colSpan={3} className="p-2 border border-slate-900 text-center uppercase tracking-wide bg-sky-50/70 text-sky-950 font-bold">
                    TNKQ Nhiều lựa chọn
                  </th>
                  <th colSpan={3} className="p-2 border border-slate-900 text-center uppercase tracking-wide bg-purple-50/70 text-purple-950 font-bold">
                    TNKQ “Đúng - Sai”
                  </th>
                  <th colSpan={3} className="p-2 border border-slate-900 text-center uppercase tracking-wide bg-amber-50/70 text-amber-950 font-bold">
                    TNKQ Trả lời ngắn
                  </th>
                  <th colSpan={3} className="p-2 border border-slate-900 text-center uppercase tracking-wide bg-emerald-50/70 text-emerald-950 font-bold">
                    Tự luận
                  </th>
                </tr>

                {/* Header Row 2 */}
                <tr className="bg-slate-100 text-slate-900 font-bold border-b border-slate-900 text-center text-[11px]">
                  {/* Nhiều lựa chọn */}
                  <th className="p-1 border border-slate-900 bg-sky-50/40">Biết</th>
                  <th className="p-1 border border-slate-900 bg-sky-50/40">Hiểu</th>
                  <th className="p-1 border border-slate-900 bg-sky-50/40">Vận dụng</th>
                  {/* Đúng - Sai */}
                  <th className="p-1 border border-slate-900 bg-purple-50/40">Biết</th>
                  <th className="p-1 border border-slate-900 bg-purple-50/40">Hiểu</th>
                  <th className="p-1 border border-slate-900 bg-purple-50/40">Vận dụng</th>
                  {/* Trả lời ngắn */}
                  <th className="p-1 border border-slate-900 bg-amber-50/40">Biết</th>
                  <th className="p-1 border border-slate-900 bg-amber-50/40">Hiểu</th>
                  <th className="p-1 border border-slate-900 bg-amber-50/40">Vận dụng</th>
                  {/* Tự luận */}
                  <th className="p-1 border border-slate-900 bg-emerald-50/40">Biết</th>
                  <th className="p-1 border border-slate-900 bg-emerald-50/40">Hiểu</th>
                  <th className="p-1 border border-slate-900 bg-emerald-50/40">Vận dụng</th>
                </tr>
              </thead>

              <tbody className="text-slate-900 divide-y divide-slate-900">
                {/* Row 1: Bài 1 */}
                <tr>
                  <td className="p-2.5 border border-slate-900 text-center font-medium align-top">
                    1
                  </td>
                  <td
                    rowSpan={4}
                    className="p-3 border border-slate-900 font-bold text-center align-middle bg-slate-50/60 leading-tight"
                  >
                    CHƯƠNG 1.<br />Trồng trọt
                  </td>
                  <td className="p-3 border border-slate-900 font-semibold align-top">
                    Bài 1: Giới thiệu về trồng trọt
                  </td>
                  <td className="p-3 border border-slate-900 text-left align-top space-y-2 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Nhận biết:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Trình bày được vai trò, triển vọng của trồng trọt ở Việt Nam.</li>
                        <li>Kể tên được các nhóm cây trồng phổ biến theo mục đích sử dụng (cây lương thực, cây công nghiệp, cây ăn quả, cây rau, cây thuốc...).</li>
                        <li>Nêu được một số phương thức trồng trọt phổ biến ở Việt Nam.</li>
                        <li>Nhận biết được những đặc điểm cơ bản của trồng trọt công nghệ cao (sử dụng giống mới, trồng cây không dùng đất, tự động hóa).</li>
                        <li>Trình bày được đặc điểm cơ bản của một số ngành nghề trong trồng trọt (kĩ sư trồng trọt, kĩ sư bảo vệ thực vật, kĩ sư chọn giống cây trồng).</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Thông hiểu:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Mô tả và phân tích được ưu điểm, nhược điểm của các phương thức trồng trọt phổ biến (ngoài tự nhiên và trong nhà có mái che).</li>
                        <li>Giải thích được vì sao phương thức trồng trọt trong nhà có mái che giúp chủ động kiểm soát sâu bệnh và hạn chế tác động bất lợi của thời tiết.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Vận dụng:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Phân tích tình huống thực tiễn, xác định được môi trường dinh dưỡng (dung dịch thủy canh) phù hợp trong công nghệ trồng cây không dùng đất.</li>
                      </ul>
                    </div>
                  </td>
                  {/* MC: 2 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">2</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* TF: 2 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">2</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* SA: 0 Biết, 0 Hiểu, 1 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-emerald-800">1</td>
                  {/* Essay: 0, 0, 0 */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                </tr>

                {/* Row 2: Bài 2 */}
                <tr>
                  <td className="p-2.5 border border-slate-900 text-center font-medium align-top">
                    2
                  </td>
                  <td className="p-3 border border-slate-900 font-semibold align-top">
                    Bài 2: Làm đất trồng cây
                  </td>
                  <td className="p-3 border border-slate-900 text-left align-top space-y-2 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Nhận biết:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Nêu được các thành phần chính của đất trồng (phần rắn, phần lỏng, phần khí) và vai trò của từng thành phần đối với cây trồng.</li>
                        <li>Trình bày được mục đích của các bước làm đất cơ bản (cày đất, bừa/đập đất, lên luống).</li>
                        <li>Nhận biết được biện pháp xử lí đất bằng vôi bột để khử chua và diệt trừ mầm bệnh hại.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Thông hiểu:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Giải thích được mục đích của việc bón phân lót vào đất trước khi gieo trồng nhằm cung cấp sẵn chất dinh dưỡng khi rễ vừa phát triển.</li>
                        <li>Giải thích được tác dụng của việc lên luống đối với việc thoát nước chống úng và tạo tầng đất dày cho bộ rễ sinh trưởng.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Vận dụng:</span>
                      <p className="text-slate-400 italic pl-4">(Không kiểm tra mức độ vận dụng)</p>
                    </div>
                  </td>
                  {/* MC: 2 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">2</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* TF: 1 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* SA: 1 Biết, 0 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* Essay: 0, 0, 0 */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                </tr>

                {/* Row 3: Bài 3 */}
                <tr>
                  <td className="p-2.5 border border-slate-900 text-center font-medium align-top">
                    3
                  </td>
                  <td className="p-3 border border-slate-900 font-semibold align-top">
                    Bài 3: Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng
                  </td>
                  <td className="p-3 border border-slate-900 text-left align-top space-y-2 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Nhận biết:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Nêu được yêu cầu kĩ thuật về độ sâu gieo hạt theo kích thước của hạt giống.</li>
                        <li>Trình bày được mục đích của việc tỉa, dặm cây và làm cỏ, vun xới cho cây trồng.</li>
                        <li>Nêu được nguyên tắc “phòng là chính” trong phòng trừ sâu, bệnh hại cây trồng.</li>
                        <li>Xác định được khái niệm thời gian cách li khi sử dụng thuốc bảo vệ thực vật hoá học.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Thông hiểu:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Giải thích được vì sao cần làm sạch cỏ dại trước khi tiến hành bón phân thúc.</li>
                        <li>Phân biệt được các biện pháp phòng trừ sâu, bệnh (biện pháp canh tác, thủ công, hoá học, sinh học).</li>
                        <li>Phân tích nguyên nhân và hệ quả khi cây trồng bị thừa nước ngập úng dẫn đến rễ thiếu oxygen, thối hỏng và vàng lá.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Vận dụng:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Phân tích tình huống thực tế, đánh giá và phê phán hành vi lạm dụng thuốc bảo vệ thực vật hoá học trong sản xuất nông sản.</li>
                        <li>Liên hệ thực tiễn, đề xuất các biện pháp kĩ thuật xử lí cứu vớt vườn cây sau khi bị ngập úng do mưa bão.</li>
                        <li>Vận dụng các nguyên tắc an toàn lao động và bảo vệ môi trường khi sử dụng thuốc BVTV tại gia đình và địa phương.</li>
                      </ul>
                    </div>
                  </td>
                  {/* MC: 3 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">3</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* TF: 0 Biết, 0 Hiểu, 1 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-purple-800">1</td>
                  {/* SA: 1 Biết, 1 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* Essay: 0 Biết, 1(a) Hiểu, 2 VD [1(b), 1(c)] */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-rose-800">1</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-rose-800">2</td>
                </tr>

                {/* Row 4: Bài 4 */}
                <tr>
                  <td className="p-2.5 border border-slate-900 text-center font-medium align-top">
                    4
                  </td>
                  <td className="p-3 border border-slate-900 font-semibold align-top">
                    Bài 4: Thu hoạch sản phẩm trồng trọt
                  </td>
                  <td className="p-3 border border-slate-900 text-left align-top space-y-2 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Nhận biết:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Kể tên và xác định được các phương pháp thu hoạch phổ biến (hái, cắt, nhổ, đào) tương ứng với từng loại cây trồng.</li>
                        <li>Nêu được 4 yêu cầu kĩ thuật cơ bản khi thu hoạch (đúng lúc, nhanh gọn, cẩn thận, đúng phương pháp).</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Thông hiểu:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Giải thích được ý nghĩa của khâu sơ chế loại bỏ củ/quả giập nát, thối hỏng trước khi đưa vào bảo quản.</li>
                        <li>Giải thích được nguyên lí bảo quản lạnh nhằm làm chậm quá trình biến đổi sinh hoá và ức chế sự phát triển của vi sinh vật gây hại.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-slate-950 block mb-0.5">- Vận dụng:</span>
                      <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                        <li>Vận dụng kiến thức thực tiễn, thực hiện đúng thao tác thu hái quả tươi đảm bảo không làm giập nát và giữ nguyên cuống quả.</li>
                        <li>Đề xuất quy trình sơ chế và lựa chọn phương pháp bảo quản phù hợp tại gia đình để kéo dài thời gian sử dụng nông sản an toàn.</li>
                      </ul>
                    </div>
                  </td>
                  {/* MC: 2 Biết, 0 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">2</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* TF: 0 Biết, 2 Hiểu, 0 VD */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold">2</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* SA: 0, 0, 0 */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  {/* Essay: 0 Biết, 0 Hiểu, 2 VD [2(a), 2(b)] */}
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-rose-800">2</td>
                </tr>

                {/* Summary Row 1: Tổng số điểm */}
                <tr className="bg-slate-100 font-bold border-t-2 border-slate-900">
                  <td colSpan={4} className="p-2.5 border border-slate-900 text-center uppercase tracking-wider">
                    Tổng số điểm
                  </td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-sky-900">2,25</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-sky-900">0,75</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-purple-900">0,75</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-purple-900">1,00</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-purple-900">0,25</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-amber-900">1,00</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-amber-900">0,50</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-amber-900">0,50</td>
                  <td className="p-2 border border-slate-900 text-center font-mono text-slate-400">0</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-emerald-900">0,75</td>
                  <td className="p-2 border border-slate-900 text-center font-mono font-bold text-emerald-900">2,25</td>
                </tr>

                {/* Summary Row 2: Tỉ lệ % */}
                <tr className="bg-slate-200/90 font-black text-xs sm:text-sm">
                  <td colSpan={4} className="p-2.5 border border-slate-900 text-center uppercase tracking-wider">
                    Tỉ lệ %
                  </td>
                  <td colSpan={3} className="p-2 border border-slate-900 text-center font-black text-sky-950 bg-sky-100">
                    30% (3,0 đ)
                  </td>
                  <td colSpan={3} className="p-2 border border-slate-900 text-center font-black text-purple-950 bg-purple-100">
                    20% (2,0 đ)
                  </td>
                  <td colSpan={3} className="p-2 border border-slate-900 text-center font-black text-amber-950 bg-amber-100">
                    20% (2,0 đ)
                  </td>
                  <td colSpan={3} className="p-2 border border-slate-900 text-center font-black text-emerald-950 bg-emerald-100">
                    30% (3,0 đ)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: INTERACTIVE COMPETENCY CARDS EXPLORER */}
      {viewMode === 'cards' && (
        <div className="space-y-6">
          {filteredUnits.map((unit) => (
            <div
              key={unit.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition hover:border-slate-300"
            >
              {/* Unit Header */}
              <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-900 font-extrabold text-sm flex items-center justify-center shadow-sm">
                    0{unit.id}
                  </span>
                  <div>
                    <h3 className="font-bold text-base md:text-lg text-white">{unit.lesson}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {unit.topic} • {unit.sgkRange}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-lg text-xs font-bold font-mono">
                    {unit.totalLessonPoints.toFixed(1)} Điểm ({unit.percent}%)
                  </span>
                </div>
              </div>

              {/* Level Blocks Grid */}
              <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
                {unit.levelBlocks.map((block) => {
                  const lvlStyle = getLevelColor(block.level);
                  return (
                    <div
                      key={block.level}
                      className={`rounded-2xl p-4.5 border ${lvlStyle.border} ${lvlStyle.bg} flex flex-col justify-between space-y-4`}
                    >
                      <div>
                        {/* Header Level & Action Verb */}
                        <div className="flex items-center justify-between mb-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider px-2.5 py-1 rounded-md border ${lvlStyle.badge}`}
                          >
                            {block.level === 'Nhận biết' && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {block.level === 'Thông hiểu' && <BookOpen className="w-3.5 h-3.5" />}
                            {block.level === 'Vận dụng' && <HelpCircle className="w-3.5 h-3.5" />}
                            {block.level}
                          </span>
                          <span className="font-extrabold text-xs text-slate-800">
                            {block.totalPoints.toFixed(2)} đ
                          </span>
                        </div>

                        <div className="font-bold text-slate-900 text-xs mb-1.5 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-slate-600" />
                          <span>Hành vi: {block.actionVerb}</span>
                        </div>

                        <p className="text-xs text-slate-700 leading-relaxed">{block.yccdContent}</p>

                        {block.competencyFocus && (
                          <div className="mt-3 text-[11px] text-slate-600 bg-white/70 p-2 rounded-lg border border-slate-200/60 flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>
                              <strong>Năng lực trọng tâm:</strong> {block.competencyFocus}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Question Badges in Block */}
                      <div className="pt-3 border-t border-slate-200/80">
                        <div className="text-[11px] font-bold text-slate-600 mb-2">
                          Mã câu hỏi định danh trong đề:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {block.mcItems.map((q) => (
                            <button
                              key={q.code}
                              onClick={() => setInspectingQuestion(q)}
                              className="px-2 py-1 rounded-lg text-xs font-bold font-mono bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 transition flex items-center gap-1 shadow-xs"
                            >
                              <span>{q.code}</span>
                              <span className="text-[10px] opacity-75">({q.points}đ)</span>
                            </button>
                          ))}
                          {block.tfItems.map((q) => (
                            <button
                              key={q.code}
                              onClick={() => setInspectingQuestion(q)}
                              className="px-2 py-1 rounded-lg text-xs font-bold font-mono bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 transition flex items-center gap-1 shadow-xs"
                            >
                              <span>{q.code}</span>
                              <span className="text-[10px] opacity-75">({q.points}đ)</span>
                            </button>
                          ))}
                          {block.saItems.map((q) => (
                            <button
                              key={q.code}
                              onClick={() => setInspectingQuestion(q)}
                              className="px-2 py-1 rounded-lg text-xs font-bold font-mono bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 transition flex items-center gap-1 shadow-xs"
                            >
                              <span>{q.code}</span>
                              <span className="text-[10px] opacity-75">({q.points}đ)</span>
                            </button>
                          ))}
                          {block.essayItems.map((q) => (
                            <button
                              key={q.code}
                              onClick={() => setInspectingQuestion(q)}
                              className="px-2 py-1 rounded-lg text-xs font-bold font-mono bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 transition flex items-center gap-1 shadow-xs"
                            >
                              <span>{q.code}</span>
                              <span className="text-[10px] opacity-75">({q.points}đ)</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: PRINTABLE & FORMAL EXPORT VIEW */}
      {viewMode === 'export' && (
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6 font-serif">
          <div className="flex justify-between items-start border-b border-slate-300 pb-4 text-xs font-sans">
            <div>
              <p className="font-bold uppercase">ỦY BAN NHÂN DÂN QUẬN / HUYỆN</p>
              <p className="font-bold uppercase">TRƯỜNG TRUNG HỌC CƠ SỞ</p>
              <p className="text-slate-500">Tổ: Khoa học Tự nhiên & Công nghệ</p>
            </div>
            <div className="text-right">
              <p className="font-bold">HỒ SƠ KHẢO THÍ & ĐÁNH GIÁ ĐỊNH KỲ</p>
              <p className="font-semibold">NĂM HỌC 2024 - 2025</p>
              <p className="text-slate-500">Môn: Công nghệ 7 (Kết nối tri thức)</p>
            </div>
          </div>

          <div className="text-center font-sans space-y-1">
            <h3 className="text-lg md:text-xl font-bold text-slate-900">
              BẢN ĐẶC TẢ MA TRẬN ĐỀ KIỂM TRA GIỮA HỌC KỲ I
            </h3>
            <p className="text-xs text-slate-600">
              Căn cứ Công văn số 7991/BGDĐT-GDTrH và Thông tư số 22/2021/TT-BGDĐT
            </p>
          </div>

          <div className="space-y-6 text-xs text-slate-800 leading-relaxed font-sans">
            {OFFICIAL_SPEC_UNITS.map((unit) => (
              <div key={unit.id} className="border border-slate-300 rounded-xl p-4 bg-slate-50/40">
                <div className="flex justify-between items-center font-bold text-slate-900 text-sm border-b border-slate-200 pb-2 mb-3">
                  <span>
                    Bài {unit.id}: {unit.lesson} ({unit.sgkRange})
                  </span>
                  <span className="text-emerald-700 font-mono">
                    {unit.totalLessonPoints.toFixed(1)} điểm ({unit.percent}%)
                  </span>
                </div>

                <div className="space-y-3">
                  {unit.levelBlocks.map((block) => (
                    <div key={block.level} className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <div className="font-bold text-slate-800 md:col-span-1">
                        • {block.level} ({block.totalPoints.toFixed(2)}đ):
                      </div>
                      <div className="md:col-span-3 text-slate-700">
                        <p className="mb-1">
                          <strong>{block.actionVerb}:</strong> {block.yccdContent}
                        </p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Phân bổ: {[
                            ...block.mcItems.map((q) => `TN ${q.code} (${q.points}đ)`),
                            ...block.tfItems.map((q) => `Đ/S ${q.code} (${q.points}đ)`),
                            ...block.saItems.map((q) => `Ngắn ${q.code} (${q.points}đ)`),
                            ...block.essayItems.map((q) => `TL ${q.code} (${q.points}đ)`),
                          ].join(', ') || 'Không bố trí câu hỏi ở cấp độ này'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sign-off footer */}
          <div className="pt-6 border-t border-slate-300 grid grid-cols-2 text-center text-xs font-sans">
            <div>
              <p className="font-bold uppercase">TỔ TRƯỞNG CHUYÊN MÔN</p>
              <p className="italic text-slate-400 mt-12">(Ký và ghi rõ họ tên)</p>
            </div>
            <div>
              <p className="font-bold uppercase">NGƯỜI BIÊN SOẠN BẢN ĐẶC TẢ</p>
              <p className="italic text-slate-400 mt-12">(Ký và ghi rõ họ tên)</p>
            </div>
          </div>
        </div>
      )}

      {/* QUESTION INSPECTION MODAL */}
      {inspectingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-900 text-white">
                  Mã: {inspectingQuestion.code}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${getLevelColor(
                    inspectingQuestion.level
                  ).badge}`}
                >
                  {inspectingQuestion.level}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${getTypeBadge(
                    inspectingQuestion.type
                  )}`}
                >
                  {inspectingQuestion.type === 'mc' && 'TNKQ 4 lựa chọn'}
                  {inspectingQuestion.type === 'tf' && 'TNKQ Đúng/Sai'}
                  {inspectingQuestion.type === 'sa' && 'TNKQ Trả lời ngắn'}
                  {inspectingQuestion.type === 'essay' && 'Tự luận'}
                </span>
              </div>

              <button
                onClick={() => setInspectingQuestion(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Question Content */}
            <div className="space-y-3">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Nội dung câu hỏi / Lệnh hỏi:
                </span>
                <div className="text-sm font-semibold text-slate-900 mt-1 p-3 bg-slate-50 rounded-xl border border-slate-200 leading-relaxed">
                  {inspectingQuestion.questionText}
                </div>
              </div>

              {/* Correct Answer / Rubric */}
              <div>
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Đáp án chuẩn / Hướng dẫn chấm ({inspectingQuestion.points} điểm):
                </span>
                <div className="text-xs font-medium text-emerald-950 mt-1 p-3 bg-emerald-50/80 rounded-xl border border-emerald-200 leading-relaxed whitespace-pre-line">
                  {inspectingQuestion.correctAnswer}
                </div>
              </div>

              {/* Explanation & SGK Citation */}
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Căn cứ sư phạm & Trích dẫn SGK:
                </span>
                <div className="text-xs text-slate-700 mt-1 p-3 bg-slate-50 rounded-xl border border-slate-200 leading-relaxed space-y-1">
                  <p>{inspectingQuestion.explanation}</p>
                  <p className="font-mono text-emerald-700 font-semibold text-[11px]">
                    📍 {inspectingQuestion.sgkRef}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setInspectingQuestion(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
