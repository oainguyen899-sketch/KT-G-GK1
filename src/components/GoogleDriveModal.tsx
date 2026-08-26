import React, { useState, useEffect } from 'react';
import {
  googleSignIn,
  logout,
  getAccessToken,
  uploadFileToDrive,
  listAppFilesFromDrive,
  deleteFileFromDrive,
  DriveFileItem,
  auth,
} from '../services/googleDriveService';
import { User, onAuthStateChanged } from 'firebase/auth';
import {
  Cloud,
  CheckCircle2,
  UploadCloud,
  ExternalLink,
  Trash2,
  RefreshCw,
  FileText,
  TableProperties,
  Award,
  AlertTriangle,
  X,
  Lock,
  Layers,
} from 'lucide-react';
import {
  EXAM_GENERAL_INFO,
  MATRIX_DATA,
  SPEC_DATA,
  MULTIPLE_CHOICE_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  SHORT_ANSWER_QUESTIONS,
  ESSAY_QUESTIONS,
} from '../data/examData';

interface GoogleDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleDriveModal: React.FC<GoogleDriveModalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<DriveFileItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchFiles();
      } else {
        setFiles([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchFiles = async () => {
    setRefreshing(true);
    try {
      const items = await listAppFilesFromDrive();
      setFiles(items);
    } catch {
      // ignore
    } finally {
      setRefreshing(false);
    }
  };

  const handleSignIn = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setStatusMessage({
          type: 'success',
          text: `Đã kết nối thành công tài khoản Google: ${res.user.email}`,
        });
        await fetchFiles();
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Đăng nhập Google thất bại.';
      setStatusMessage({
        type: 'error',
        text: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await logout();
      setUser(null);
      setFiles([]);
      setStatusMessage({
        type: 'success',
        text: 'Đã ngắt kết nối với Google Drive.',
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Đăng xuất thất bại.';
      setStatusMessage({
        type: 'error',
        text: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  const generateExamHtml = (): string => {
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>${EXAM_GENERAL_INFO.title}</title>
  <style>
    body { font-family: 'Times New Roman', serif; line-height: 1.6; padding: 40px; color: #111; }
    h1, h2, h3 { text-align: center; margin: 5px 0; }
    .header-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .header-table td { border: none; padding: 4px; }
    .section-title { font-weight: bold; margin-top: 20px; font-size: 16px; border-bottom: 1px solid #333; padding-bottom: 4px; }
    .question { margin-bottom: 15px; }
    .q-title { font-weight: bold; }
    .options { margin-left: 20px; }
    table.data-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    table.data-table th, table.data-table td { border: 1px solid #333; padding: 6px 8px; text-align: left; }
    table.data-table th { background-color: #f2f2f2; text-align: center; }
  </style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td style="width: 45%; text-align: center;">
        <strong>${EXAM_GENERAL_INFO.schoolName}</strong><br>
        <strong>TỔ KHOA HỌC TỰ NHIÊN & CÔNG NGHỆ</strong>
      </td>
      <td style="width: 55%; text-align: center;">
        <strong>ĐỀ KIỂM TRA ĐỊNH KÌ GIỮA HỌC KÌ I</strong><br>
        <strong>NĂM HỌC 2026 – 2027</strong><br>
        <strong>Môn: CÔNG NGHỆ 7 (Bộ sách Kết nối tri thức)</strong><br>
        <em>Thời gian: 45 phút (Không kể thời gian phát đề)</em>
      </td>
    </tr>
  </table>
  <hr/>

  <div class="section-title">PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (3,0 điểm)</div>
  ${MULTIPLE_CHOICE_QUESTIONS.map(
    (q) => `
    <div class="question">
      <div class="q-title">Câu ${q.id}: ${q.question}</div>
      <div class="options">
        <div>A. ${q.options.A}</div>
        <div>B. ${q.options.B}</div>
        <div>C. ${q.options.C}</div>
        <div>D. ${q.options.D}</div>
      </div>
    </div>
  `
  ).join('')}

  <div class="section-title">PHẦN II. TRẮC NGHIỆM ĐÚNG/SAI (2,0 điểm)</div>
  ${TRUE_FALSE_QUESTIONS.map(
    (q, idx) => `
    <div class="question">
      <div class="q-title">Câu ${idx + 1}: ${q.scenario}</div>
      <div class="options">
        ${q.items.map((item) => `<div>${item.subId}) ${item.statement}</div>`).join('')}
      </div>
    </div>
  `
  ).join('')}

  <div class="section-title">PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN (2,0 điểm)</div>
  ${SHORT_ANSWER_QUESTIONS.map(
    (q, idx) => `
    <div class="question">
      <div class="q-title">Câu ${idx + 1}: ${q.question}</div>
    </div>
  `
  ).join('')}

  <div class="section-title">PHẦN IV. TỰ LUẬN (3,0 điểm)</div>
  ${ESSAY_QUESTIONS.map(
    (q, idx) => `
    <div class="question">
      <div class="q-title">Câu ${idx + 1} (${q.totalPoints} điểm): ${q.scenario}</div>
      <div class="options">
        ${q.items.map((item) => `<div><strong>${item.subId}) (${item.points} đ):</strong> ${item.prompt}</div>`).join('')}
      </div>
    </div>
  `
  ).join('')}

  <p style="text-align: center; margin-top: 40px;"><strong>--- HẾT ---</strong><br><em>(Cán bộ coi thi không giải thích gì thêm)</em></p>
</body>
</html>`;
  };

  const generateAnswerHtml = (): string => {
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>HƯỚNG DẪN CHẤM VÀ ĐÁP ÁN - CÔNG NGHỆ 7</title>
  <style>
    body { font-family: 'Times New Roman', serif; line-height: 1.6; padding: 40px; color: #111; }
    h1, h2 { text-align: center; margin: 5px 0; }
    table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    th, td { border: 1px solid #333; padding: 6px 8px; }
    th { background-color: #f2f2f2; }
    .section-title { font-weight: bold; margin-top: 20px; font-size: 16px; border-bottom: 1px solid #333; }
  </style>
</head>
<body>
  <h2>ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM CHI TIẾT</h2>
  <p style="text-align: center;"><strong>MÔN CÔNG NGHỆ 7 - GIỮA HỌC KỲ I (NĂM HỌC 2026 - 2027)</strong></p>
  
  <div class="section-title">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (3,0 điểm)</div>
  <table>
    <tr>${MULTIPLE_CHOICE_QUESTIONS.map((_, i) => `<th style="text-align:center;">C${i + 1}</th>`).join('')}</tr>
    <tr>${MULTIPLE_CHOICE_QUESTIONS.map((q) => `<td style="text-align:center; font-weight:bold;">${q.correctAnswer}</td>`).join('')}</tr>
  </table>

  <div class="section-title">PHẦN II. TRẮC NGHIỆM ĐÚNG/SAI (2,0 điểm)</div>
  <table>
    <tr><th>Câu</th><th>Ý a</th><th>Ý b</th><th>Ý c</th><th>Ý d</th></tr>
    ${TRUE_FALSE_QUESTIONS.map(
      (q, idx) => `
      <tr>
        <td style="text-align:center; font-weight:bold;">Câu ${idx + 1}</td>
        ${q.items.map((it) => `<td style="text-align:center;">${it.correctAnswer ? 'ĐÚNG' : 'SAI'}</td>`).join('')}
      </tr>
    `
    ).join('')}
  </table>

  <div class="section-title">PHẦN III. TRẢ LỜI NGẮN (2,0 điểm)</div>
  <table>
    <tr><th>Câu</th><th>Đáp án chấp nhận</th><th>Điểm</th></tr>
    ${SHORT_ANSWER_QUESTIONS.map(
      (q, idx) => `
      <tr>
        <td style="text-align:center;">Câu ${idx + 1}</td>
        <td><strong>${q.acceptedAnswers[0]}</strong></td>
        <td style="text-align:center;">0,5 đ</td>
      </tr>
    `
    ).join('')}
  </table>

  <div class="section-title">PHẦN IV. TỰ LUẬN (3,0 điểm)</div>
  ${ESSAY_QUESTIONS.map(
    (q, idx) => `
    <div style="margin-top: 15px;">
      <strong>Câu ${idx + 1} (${q.totalPoints} điểm):</strong>
      ${q.items
        .map(
          (item) => `
        <div style="margin-left: 15px; margin-top: 8px;">
          <strong>Ý ${item.subId} (${item.points} đ):</strong>
          <p><em>Đáp án gợi ý:</em> ${item.sampleAnswer.replace(/\n/g, '<br>')}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `
  ).join('')}
</body>
</html>`;
  };

  const handleExportToDrive = async (type: 'exam' | 'answer' | 'all') => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);

      if (type === 'exam' || type === 'all') {
        const examHtml = generateExamHtml();
        await uploadFileToDrive({
          name: `[De_Kiem_Tra]_Cong_Nghe_7_Giua_Ky_1_${dateStr}.html`,
          content: examHtml,
          mimeType: 'text/html',
          description: 'Đề kiểm tra 45 phút môn Công nghệ 7',
        });
      }

      if (type === 'answer' || type === 'all') {
        const answerHtml = generateAnswerHtml();
        await uploadFileToDrive({
          name: `[Dap_An_Bieu_Diem]_Cong_Nghe_7_Giua_Ky_1_${dateStr}.html`,
          content: answerHtml,
          mimeType: 'text/html',
          description: 'Đáp án và hướng dẫn chấm chi tiết Công nghệ 7',
        });
      }

      if (type === 'all') {
        const fullJson = JSON.stringify(
          {
            generalInfo: EXAM_GENERAL_INFO,
            matrixData: MATRIX_DATA,
            specData: SPEC_DATA,
            multipleChoice: MULTIPLE_CHOICE_QUESTIONS,
            trueFalse: TRUE_FALSE_QUESTIONS,
            shortAnswer: SHORT_ANSWER_QUESTIONS,
            essay: ESSAY_QUESTIONS,
            exportedAt: now.toISOString(),
          },
          null,
          2
        );

        await uploadFileToDrive({
          name: `[Ho_So_Khao_Thi_Tron_Bo]_Cong_Nghe_7_${dateStr}.json`,
          content: fullJson,
          mimeType: 'application/json',
          description: 'Toàn bộ dữ liệu Ma trận, Bản đặc tả, Đề thi và Đáp án (JSON)',
        });
      }

      setStatusMessage({
        type: 'success',
        text: 'Đã tải thành công tài liệu lên thư mục "Hồ Sơ Khảo Thí Công Nghệ 7" trên Google Drive của bạn!',
      });
      await fetchFiles();
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Xuất tệp lên Google Drive thất bại.';
      setStatusMessage({
        type: 'error',
        text: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteFile = (file: DriveFileItem) => {
    setFileToDelete(file);
  };

  const executeDelete = async () => {
    if (!fileToDelete) return;
    setIsDeleting(true);
    try {
      const success = await deleteFileFromDrive(fileToDelete.id);
      if (success) {
        setStatusMessage({
          type: 'success',
          text: `Đã xóa tệp "${fileToDelete.name}" khỏi Google Drive thành công.`,
        });
        setFiles((prev) => prev.filter((f) => f.id !== fileToDelete.id));
      } else {
        throw new Error('Xóa tệp không thành công.');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Xóa tệp thất bại.';
      setStatusMessage({
        type: 'error',
        text: errorMsg,
      });
    } finally {
      setIsDeleting(false);
      setFileToDelete(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/30">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Đồng Bộ & Lưu Trữ Google Drive</h2>
              <p className="text-xs text-slate-400">
                Xuất đề kiểm tra, ma trận, bản đặc tả và đáp án trực tiếp vào Google Drive cá nhân
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Status Message */}
          {statusMessage && (
            <div
              className={`p-3.5 rounded-xl text-xs md:text-sm flex items-start gap-2.5 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <span className="flex-1">{statusMessage.text}</span>
            </div>
          )}

          {/* Account Authentication Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {user ? (
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      className="w-10 h-10 rounded-full border border-slate-300"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">
                        {user.displayName || 'Tài khoản Google'}
                      </span>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Đã kết nối Drive
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-500" /> Chưa kết nối tài khoản Google Drive
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Đăng nhập để tự động tạo thư mục và sao lưu đề thi, đáp án vào Google Drive của bạn.
                  </div>
                </div>
              )}

              <div>
                {user ? (
                  <button
                    onClick={handleSignOut}
                    disabled={loading}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg shadow-sm transition disabled:opacity-50"
                  >
                    Đăng xuất
                  </button>
                ) : (
                  <button
                    onClick={handleSignIn}
                    disabled={loading}
                    className="inline-flex items-center gap-2.5 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg shadow-sm font-medium text-xs md:text-sm transition disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                      />
                    </svg>
                    <span>Đăng nhập với Google</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick Export Actions */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Tác vụ xuất tài liệu sang Google Drive
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => handleExportToDrive('exam')}
                disabled={!user || loading}
                className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-md transition text-left group disabled:opacity-50 disabled:pointer-events-none"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-800">1. Xuất Đề Kiểm Tra</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Bản in HTML chuẩn 45 phút</div>
              </button>

              <button
                onClick={() => handleExportToDrive('answer')}
                disabled={!user || loading}
                className="flex flex-col items-start p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-md transition text-left group disabled:opacity-50 disabled:pointer-events-none"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:bg-blue-600 group-hover:text-white transition">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-800">2. Xuất Đáp Án & Điểm</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Thang điểm 10.0 chi tiết</div>
              </button>

              <button
                onClick={() => handleExportToDrive('all')}
                disabled={!user || loading}
                className="flex flex-col items-start p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 hover:border-emerald-500 hover:shadow-md transition text-left group disabled:opacity-50 disabled:pointer-events-none"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-2 shadow-sm">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-emerald-900">3. Xuất Trọn Bộ Hồ Sơ</div>
                <div className="text-[11px] text-emerald-700 mt-0.5">Đề + Đáp án + JSON dữ liệu</div>
              </button>
            </div>
          </div>

          {/* Files on Google Drive List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Tài liệu đã lưu trên Google Drive ({files.length})
              </h3>
              {user && (
                <button
                  onClick={fetchFiles}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-emerald-600 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  <span>Làm mới</span>
                </button>
              )}
            </div>

            {!user ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
                Vui lòng kết nối tài khoản Google để xem và quản lý các tệp đã sao lưu.
              </div>
            ) : files.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
                {refreshing
                  ? 'Đang tải danh sách tài liệu...'
                  : 'Chưa có tài liệu nào được lưu trong thư mục "Hồ Sơ Khảo Thí Công Nghệ 7". Hãy bấm các nút xuất ở trên!'}
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition text-xs"
                  >
                    <div className="flex items-center gap-2.5 truncate max-w-[70%]">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        {file.mimeType.includes('json') ? (
                          <Layers className="w-3.5 h-3.5" />
                        ) : (
                          <FileText className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div className="truncate">
                        <div className="font-semibold text-slate-800 truncate" title={file.name}>
                          {file.name}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {file.createdTime ? new Date(file.createdTime).toLocaleString('vi-VN') : ''}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                          title="Mở trong Google Drive"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => confirmDeleteFile(file)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Xóa tệp khỏi Google Drive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Thư mục Drive: <strong>Hồ Sơ Khảo Thí Công Nghệ 7</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>

      {/* Confirmation Dialog for Destructive Operations (MANDATORY per Workspace guidelines) */}
      {fileToDelete && (
        <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-center">
              <h3 className="text-base font-bold text-slate-900">Xác nhận xóa tệp trên Google Drive?</h3>
              <p className="text-xs text-slate-600 mt-2">
                Bạn có chắc chắn muốn xóa vĩnh viễn tệp <strong className="text-slate-800">"{fileToDelete.name}"</strong> khỏi Google Drive của bạn không? Hành động này không thể hoàn tác.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setFileToDelete(null)}
                disabled={isDeleting}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
              >
                Hủy bỏ
              </button>
              <button
                onClick={executeDelete}
                disabled={isDeleting}
                className="flex-1 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition disabled:opacity-50 flex items-center justify-center gap-1.5"
              >
                {isDeleting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                <span>Xác nhận xóa</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
