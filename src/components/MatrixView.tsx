import React from 'react';
import { MATRIX_DATA } from '../data/examData';
import { CheckCircle2, PieChart, Layers, FileSpreadsheet, Printer } from 'lucide-react';

export const MatrixView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Info & Action Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm print:border-none print:p-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100 print:border-none">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded-md">
                Phần 1
              </span>
              <span className="text-xs text-slate-500 font-medium">Khung cấu trúc đề chuẩn Bộ Giáo dục & Đào tạo</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 uppercase">
              MA TRẬN ĐỀ KIỂM TRA ĐỊNH KỲ GIỮA HỌC KỲ 1
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Môn: <span className="font-semibold text-slate-800">Công nghệ 7</span> • Thời gian làm bài: <span className="font-semibold text-slate-800">45 phút</span> • Tổng điểm: <span className="font-semibold text-slate-800">10,0 điểm</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition-colors print:hidden"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              In / Xuất Ma trận
            </button>
          </div>
        </div>
      </div>

      {/* Official Matrix Table (Exact Match to Standard Template) */}
      <div className="bg-white rounded-2xl border border-slate-300 shadow-sm overflow-hidden print:border-none print:shadow-none">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-800 text-base">
              KHUNG MA TRẬN ĐỀ KIỂM TRA GIỮA HỌC KỲ I – MÔN CÔNG NGHỆ 7
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium font-mono">Định dạng chuẩn Thông tư 22 / Bộ GD&ĐT</span>
        </div>

        <div className="overflow-x-auto p-4">
          <table className="w-full text-xs md:text-sm text-center border-collapse border border-slate-900 table-fixed min-w-[950px]">
            <colgroup>
              <col className="w-10" />
              <col className="w-32" />
              <col className="w-48" />
              {/* TNKQ nhiều lựa chọn */}
              <col className="w-11" />
              <col className="w-11" />
              <col className="w-11" />
              {/* TNKQ đúng - sai */}
              <col className="w-11" />
              <col className="w-11" />
              <col className="w-11" />
              {/* TNKQ trả lời ngắn */}
              <col className="w-11" />
              <col className="w-11" />
              <col className="w-11" />
              {/* Tự luận */}
              <col className="w-11" />
              <col className="w-11" />
              <col className="w-11" />
              {/* Tổng */}
              <col className="w-11" />
              <col className="w-11" />
              <col className="w-11" />
              {/* Tỉ lệ % */}
              <col className="w-16" />
            </colgroup>
            <thead>
              {/* Header Row 1 */}
              <tr className="bg-slate-100 text-slate-900 font-bold border-b border-slate-900">
                <th rowSpan={3} className="p-2 border border-slate-900 text-center align-middle">
                  TT
                </th>
                <th rowSpan={3} className="p-2 border border-slate-900 text-center align-middle">
                  Chương /<br />Chủ đề
                </th>
                <th rowSpan={3} className="p-2 border border-slate-900 text-center align-middle">
                  Nội dung / đơn vị kiến thức
                </th>
                <th colSpan={12} className="p-2 border border-slate-900 text-center uppercase tracking-wide">
                  Mức độ đánh giá
                </th>
                <th colSpan={3} className="p-2 border border-slate-900 text-center uppercase tracking-wide bg-slate-200/60">
                  Tổng
                </th>
                <th rowSpan={3} className="p-2 border border-slate-900 text-center align-middle bg-slate-100">
                  Tỉ lệ<br />% điểm
                </th>
              </tr>

              {/* Header Row 2 */}
              <tr className="bg-slate-50 text-slate-900 font-bold border-b border-slate-900 text-xs">
                <th colSpan={3} className="p-1.5 border border-slate-900 text-center">
                  TNKQ<br />nhiều lựa chọn
                </th>
                <th colSpan={3} className="p-1.5 border border-slate-900 text-center">
                  TNKQ<br />đúng - sai
                </th>
                <th colSpan={3} className="p-1.5 border border-slate-900 text-center">
                  TNKQ<br />trả lời ngắn
                </th>
                <th colSpan={3} className="p-1.5 border border-slate-900 text-center">
                  Tự luận
                </th>
                <th rowSpan={2} className="p-1 border border-slate-900 text-center align-middle bg-slate-200/50">Biết</th>
                <th rowSpan={2} className="p-1 border border-slate-900 text-center align-middle bg-slate-200/50">Hiểu</th>
                <th rowSpan={2} className="p-1 border border-slate-900 text-center align-middle bg-slate-200/50">VD</th>
              </tr>

              {/* Header Row 3 */}
              <tr className="bg-slate-50 text-slate-900 font-semibold border-b border-slate-900 text-[11px]">
                {/* TNKQ nhiều lựa chọn */}
                <th className="p-1 border border-slate-900">Biết</th>
                <th className="p-1 border border-slate-900">Hiểu</th>
                <th className="p-1 border border-slate-900">VD</th>
                {/* TNKQ đúng - sai */}
                <th className="p-1 border border-slate-900">Biết</th>
                <th className="p-1 border border-slate-900">Hiểu</th>
                <th className="p-1 border border-slate-900">VD</th>
                {/* TNKQ trả lời ngắn */}
                <th className="p-1 border border-slate-900">Biết</th>
                <th className="p-1 border border-slate-900">Hiểu</th>
                <th className="p-1 border border-slate-900">VD</th>
                {/* Tự luận */}
                <th className="p-1 border border-slate-900">Biết</th>
                <th className="p-1 border border-slate-900">Hiểu</th>
                <th className="p-1 border border-slate-900">VD</th>
              </tr>
            </thead>

            <tbody className="text-slate-900">
              {/* PHÂN MÔN HEADER */}
              <tr className="bg-slate-200/90 font-bold text-slate-900 text-left uppercase text-xs">
                <td colSpan={19} className="p-2 border border-slate-900 font-bold tracking-wider">
                  PHÂN MÔN TRỒNG TRỌT (CÔNG NGHỆ 7 – BỘ SÁCH KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
                </td>
              </tr>

              {/* Row 1: Chương 1 - Bài 1 */}
              <tr>
                <td className="p-2 border border-slate-900 text-center font-medium">1</td>
                <td rowSpan={4} className="p-2 border border-slate-900 font-bold text-center align-middle bg-slate-50/50">
                  Chương 1:<br />Trồng trọt
                </td>
                <td className="p-2 border border-slate-900 text-left font-medium">
                  Bài 1: Giới thiệu về trồng trọt
                </td>
                {/* MC: 2 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF: 2 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* SA: 0 biết, 0 hiểu, 1 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                {/* TL: 0 biết, 0 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* Tổng: Biết 4, Hiểu 2, VD 1 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-blue-900">4</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-amber-900">2</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-emerald-900">1</td>
                {/* Tỉ lệ % */}
                <td className="p-2 border border-slate-900 font-bold text-center bg-slate-50/40">20%</td>
              </tr>

              {/* Row 2: Chương 1 - Bài 2 */}
              <tr>
                <td className="p-2 border border-slate-900 text-center font-medium">2</td>
                <td className="p-2 border border-slate-900 text-left font-medium">
                  Bài 2: Làm đất trồng cây
                </td>
                {/* MC: 2 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF: 1 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* SA: 1 biết, 0 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TL: 0 biết, 0 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* Tổng: Biết 4, Hiểu 2, VD 0 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-blue-900">4</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-amber-900">2</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-slate-400">0</td>
                {/* Tỉ lệ % */}
                <td className="p-2 border border-slate-900 font-bold text-center bg-slate-50/40">17,5%</td>
              </tr>

              {/* Row 3: Chương 1 - Bài 3 */}
              <tr>
                <td className="p-2 border border-slate-900 text-center font-medium">3</td>
                <td className="p-2 border border-slate-900 text-left font-medium">
                  Bài 3: Gieo trồng, chăm sóc và phòng trừ sâu, bệnh
                </td>
                {/* MC: 3 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">3</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF: 0 biết, 0 hiểu, 1 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                {/* SA: 1 biết, 1 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TL: 0 biết, 1 hiểu, 2 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono">1</td>
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                {/* Tổng: Biết 4, Hiểu 3, VD 3 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-blue-900">4</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-amber-900">3</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-emerald-900">3</td>
                {/* Tỉ lệ % */}
                <td className="p-2 border border-slate-900 font-bold text-center bg-slate-50/40">42,5%</td>
              </tr>

              {/* Row 4: Chương 1 - Bài 4 */}
              <tr>
                <td className="p-2 border border-slate-900 text-center font-medium">4</td>
                <td className="p-2 border border-slate-900 text-left font-medium">
                  Bài 4: Thu hoạch sản phẩm trồng trọt
                </td>
                {/* MC: 2 biết, 0 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF: 0 biết, 2 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* SA: 0 biết, 0 hiểu, 0 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TL: 0 biết, 0 hiểu, 2 VD */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono">2</td>
                {/* Tổng: Biết 2, Hiểu 2, VD 2 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-blue-900">2</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-amber-900">2</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-100/60 text-emerald-900">2</td>
                {/* Tỉ lệ % */}
                <td className="p-2 border border-slate-900 font-bold text-center bg-slate-50/40">20%</td>
              </tr>

              {/* SUMMARY ROW: TỔNG SỐ CÂU */}
              <tr className="bg-slate-100 font-bold text-slate-900 border-t-2 border-slate-900">
                <td colSpan={3} className="p-2 text-center border border-slate-900 font-bold uppercase text-xs md:text-sm">
                  Tổng số câu
                </td>
                {/* MC: 9, 3, 0 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">9</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">3</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF: 3, 4, 1 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">3</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">4</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1</td>
                {/* SA: 2, 1, 1 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">2</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1</td>
                {/* TL: 0, 1, 4 */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">4</td>
                {/* Tổng: 14, 9, 6 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-200/80 text-blue-950">14</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-200/80 text-amber-950">9</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold bg-slate-200/80 text-emerald-950">6</td>
                {/* Total */}
                <td className="p-2 border border-slate-900 font-bold text-center">29 câu/lệnh</td>
              </tr>

              {/* SUMMARY ROW: TỔNG SỐ ĐIỂM */}
              <tr className="bg-slate-100 font-bold text-slate-900 border-t border-slate-900">
                <td colSpan={3} className="p-2 text-center border border-slate-900 font-bold uppercase text-xs md:text-sm">
                  Tổng số điểm
                </td>
                {/* MC Điểm: 2.25, 0.75, 0 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">2,25</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,75</td>
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                {/* TF Điểm: 0.75, 1.0, 0.25 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,75</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1,00</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,25</td>
                {/* SA Điểm: 1.0, 0.5, 0.5 */}
                <td className="p-1.5 border border-slate-900 font-mono font-bold">1,00</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,50</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,50</td>
                {/* TL Điểm: 0, 0.75, 2.25 */}
                <td className="p-1.5 border border-slate-900 font-mono text-slate-400">0</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">0,75</td>
                <td className="p-1.5 border border-slate-900 font-mono font-bold">2,25</td>
                {/* Tổng Điểm: 4.0, 3.0, 3.0 */}
                <td className="p-1.5 border border-slate-900 font-mono font-extrabold bg-blue-100/70 text-blue-900">4,0</td>
                <td className="p-1.5 border border-slate-900 font-mono font-extrabold bg-amber-100/70 text-amber-900">3,0</td>
                <td className="p-1.5 border border-slate-900 font-mono font-extrabold bg-emerald-100/70 text-emerald-900">3,0</td>
                {/* Total */}
                <td className="p-2 border border-slate-900 font-bold text-center text-emerald-800">10,0 đ</td>
              </tr>

              {/* ROW TỈ LỆ % ĐIỂM DẠNG THỨC */}
              <tr className="bg-slate-50 font-bold text-slate-900 border-t border-slate-900 text-xs">
                <td colSpan={3} className="p-2 text-center border border-slate-900 font-bold uppercase">
                  Tỉ lệ % theo dạng thức
                </td>
                <td colSpan={3} className="p-1.5 border border-slate-900 text-center font-bold">
                  30% (3,0 đ)
                </td>
                <td colSpan={3} className="p-1.5 border border-slate-900 text-center font-bold">
                  20% (2,0 đ)
                </td>
                <td colSpan={3} className="p-1.5 border border-slate-900 text-center font-bold">
                  20% (2,0 đ)
                </td>
                <td colSpan={3} className="p-1.5 border border-slate-900 text-center font-bold">
                  30% (3,0 đ)
                </td>
                <td colSpan={3} className="p-1.5 border border-slate-900 text-center font-extrabold bg-slate-200/70">
                  40% : 30% : 30%
                </td>
                <td className="p-2 border border-slate-900 text-center font-bold bg-slate-100">
                  100%
                </td>
              </tr>

              {/* ROW TỈ LỆ % CHUNG (TN 70% - TL 30%) */}
              <tr className="bg-slate-100 font-bold text-slate-900 border-t border-slate-900 text-xs md:text-sm">
                <td colSpan={3} className="p-2 text-center border border-slate-900 font-bold uppercase">
                  Đúng tỉ lệ %
                </td>
                <td colSpan={9} className="p-2 border border-slate-900 text-center font-extrabold text-blue-900 bg-blue-50/50">
                  70% (TNKQ: 7,0 điểm)
                </td>
                <td colSpan={3} className="p-2 border border-slate-900 text-center font-extrabold text-emerald-900 bg-emerald-50/50">
                  30% (Tự luận: 3,0 điểm)
                </td>
                <td colSpan={3} className="p-2 border border-slate-900 text-center font-extrabold bg-slate-200">
                  40% (Biết) - 30% (Hiểu) - 30% (VD)
                </td>
                <td className="p-2 border border-slate-900 text-center font-extrabold bg-slate-200">
                  100%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Sư phạm Notes & Compliance Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Chuẩn mẫu Ma trận Bộ GD&ĐT</h4>
            <p className="text-xs text-slate-600 mt-1">
              Khung bảng đầy đủ các trường: TT, Chương/chủ đề, Nội dung/đơn vị kiến thức, 4 dạng thức câu hỏi phân theo 3 mức độ nhận thức và Tỉ lệ % điểm.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
          <Layers className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Cân đối Trắc nghiệm 70% – Tự luận 30%</h4>
            <p className="text-xs text-slate-600 mt-1">
              Gồm 3 dạng thức trắc nghiệm (Nhiều lựa chọn, Đúng-Sai, Trả lời ngắn = 7,0đ) kết hợp Tự luận tình huống thực tiễn (3,0đ).
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
          <PieChart className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Tỉ lệ mức độ nhận thức 4 : 3 : 3</h4>
            <p className="text-xs text-slate-600 mt-1">
              Nhận biết 40% (4,0 đ), Thông hiểu 30% (3,0 đ), Vận dụng 30% (3,0 đ) đúng quy định Thông tư 22 và định hướng kiểm tra đánh giá phẩm chất, năng lực.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

