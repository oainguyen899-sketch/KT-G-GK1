import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  Share2,
  Copy,
  Check,
  QrCode,
  Download,
  ExternalLink,
  Edit3,
  RotateCcw,
  Sparkles,
  PlayCircle,
  FileText,
  BookOpen,
  Info,
  X,
  Send,
  Globe,
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, currentTab }) => {
  // Base URL state with local storage persistence
  const [baseUrl, setBaseUrl] = useState<string>(() => {
    const saved = localStorage.getItem('custom_share_base_url');
    if (saved) return saved;
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return '';
  });

  const [isEditingBaseUrl, setIsEditingBaseUrl] = useState(false);
  const [customInputUrl, setCustomInputUrl] = useState(baseUrl);
  const [selectedTarget, setSelectedTarget] = useState<'current' | 'test' | 'exam' | 'flashcards' | 'all'>('test');
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrSize, setQrSize] = useState<number>(240);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute actual active share link based on target
  const getFullShareLink = (): string => {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    if (selectedTarget === 'test') {
      return `${cleanBase}?tab=test`;
    }
    if (selectedTarget === 'exam') {
      return `${cleanBase}?tab=exam`;
    }
    if (selectedTarget === 'flashcards') {
      return `${cleanBase}?tab=flashcards`;
    }
    if (selectedTarget === 'current') {
      return `${cleanBase}?tab=${currentTab}`;
    }
    return cleanBase;
  };

  const currentFullLink = getFullShareLink();

  // Generate QR Code whenever link changes
  useEffect(() => {
    if (!currentFullLink) return;
    QRCode.toDataURL(
      currentFullLink,
      {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      },
      (err, url) => {
        if (!err && url) {
          setQrDataUrl(url);
        }
      }
    );
  }, [currentFullLink]);

  const handleSaveCustomUrl = () => {
    let formatted = customInputUrl.trim();
    if (!formatted) {
      formatted = `${window.location.origin}${window.location.pathname}`;
    }
    if (!/^https?:\/\//i.test(formatted)) {
      formatted = `https://${formatted}`;
    }
    setBaseUrl(formatted);
    localStorage.setItem('custom_share_base_url', formatted);
    setIsEditingBaseUrl(false);
  };

  const handleResetDefaultUrl = () => {
    const defaultUrl = `${window.location.origin}${window.location.pathname}`;
    setBaseUrl(defaultUrl);
    setCustomInputUrl(defaultUrl);
    localStorage.removeItem('custom_share_base_url');
    setIsEditingBaseUrl(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentFullLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `QR_ChiaSe_CongNghe7_${selectedTarget}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/30">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Chia Sẻ & Đổi Link Ứng Dụng</h2>
              <p className="text-xs text-slate-400">
                Tạo link gửi học sinh làm bài thi trực tuyến hoặc quét mã QR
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Section 1: Base Link & Edit option */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                Địa chỉ liên kết gốc (Base URL)
              </span>
              {!isEditingBaseUrl ? (
                <button
                  onClick={() => {
                    setCustomInputUrl(baseUrl);
                    setIsEditingBaseUrl(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Thay đổi link</span>
                </button>
              ) : (
                <button
                  onClick={handleResetDefaultUrl}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700 hover:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Đặt lại mặc định</span>
                </button>
              )}
            </div>

            {isEditingBaseUrl ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={customInputUrl}
                    onChange={(e) => setCustomInputUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2 text-xs md:text-sm bg-white border border-emerald-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveCustomUrl}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
                  >
                    Lưu link
                  </button>
                  <button
                    onClick={() => setIsEditingBaseUrl(false)}
                    className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-medium rounded-lg transition"
                  >
                    Hủy
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Bạn có thể dán link chia sẻ từ Google AI Studio (link <code className="bg-slate-200 px-1 rounded">https://ais-pre-...</code>), link rút gọn Bitly hoặc domain riêng của nhà trường.
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-slate-200">
                <span className="text-xs font-mono text-slate-700 truncate select-all">
                  {baseUrl}
                </span>
                {localStorage.getItem('custom_share_base_url') && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded-full ml-2 flex-shrink-0">
                    Đã tùy chỉnh
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Section 2: Choose Destination Tab / Mode */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
              Chọn nội dung chia sẻ cho học sinh & đồng nghiệp:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setSelectedTarget('test')}
                className={`p-3 rounded-xl border text-left transition flex flex-col items-start gap-1.5 ${
                  selectedTarget === 'test'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    selectedTarget === 'test' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <PlayCircle className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Làm bài thi</div>
                <div className="text-[10px] text-slate-500 leading-tight">Mở ngay 45 phút</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTarget('exam')}
                className={`p-3 rounded-xl border text-left transition flex flex-col items-start gap-1.5 ${
                  selectedTarget === 'exam'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    selectedTarget === 'exam' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Xem Đề thi</div>
                <div className="text-[10px] text-slate-500 leading-tight">Bản in chuẩn</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTarget('flashcards')}
                className={`p-3 rounded-xl border text-left transition flex flex-col items-start gap-1.5 ${
                  selectedTarget === 'flashcards'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    selectedTarget === 'flashcards' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Ôn Flashcards</div>
                <div className="text-[10px] text-slate-500 leading-tight">4 bài học</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTarget('all')}
                className={`p-3 rounded-xl border text-left transition flex flex-col items-start gap-1.5 ${
                  selectedTarget === 'all'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    selectedTarget === 'all' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs">Trang chủ</div>
                <div className="text-[10px] text-slate-500 leading-tight">Đầy đủ hồ sơ</div>
              </button>
            </div>
          </div>

          {/* Section 3: Generated Link & QR Code Display */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-900 text-white p-5 rounded-2xl">
            {/* QR Code */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center p-3 bg-white rounded-xl shadow-md">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code chia sẻ bài thi"
                  className="w-40 h-40 object-contain rounded-lg"
                />
              ) : (
                <div className="w-40 h-40 flex items-center justify-center bg-slate-100 text-slate-400 rounded-lg text-xs">
                  Đang tạo mã QR...
                </div>
              )}
              <button
                onClick={handleDownloadQr}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải ảnh QR (PNG)</span>
              </button>
            </div>

            {/* Link Copy Box */}
            <div className="sm:col-span-7 space-y-3">
              <div>
                <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
                  Liên kết chia sẻ trực tiếp:
                </span>
                <div className="mt-1 p-2.5 bg-slate-800 rounded-xl border border-slate-700 font-mono text-xs text-slate-200 break-all select-all">
                  {currentFullLink}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleCopyLink}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition shadow-lg ${
                    copied
                      ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/30'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/40'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Đã sao chép link thành công!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao chép liên kết</span>
                    </>
                  )}
                </button>

                <a
                  href={currentFullLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 text-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Mở thử nghiệm tab mới</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Sharing Options */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5">
              Gửi nhanh qua các nền tảng lớp học:
            </span>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={`https://zalo.me/share?url=${encodeURIComponent(currentFullLink)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 p-2.5 border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 rounded-xl text-xs font-semibold text-slate-700 transition"
              >
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white font-bold text-[10px] flex items-center justify-center">
                  Z
                </span>
                <span>Zalo</span>
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentFullLink)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 p-2.5 border border-slate-200 hover:border-blue-600 hover:bg-blue-50/40 rounded-xl text-xs font-semibold text-slate-700 transition"
              >
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">
                  f
                </span>
                <span>Facebook</span>
              </a>

              <a
                href={`mailto:?subject=${encodeURIComponent(
                  'Hồ sơ đề kiểm tra và bài thi trực tuyến môn Công nghệ 7'
                )}&body=${encodeURIComponent(
                  `Xin chào,\n\nĐây là liên kết làm bài thi / xem đề thi Công nghệ 7 (KNTT):\n${currentFullLink}`
                )}`}
                className="flex items-center justify-center gap-2 p-2.5 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 rounded-xl text-xs font-semibold text-slate-700 transition"
              >
                <Send className="w-4 h-4 text-emerald-600" />
                <span>Gửi Email</span>
              </a>
            </div>
          </div>

          {/* AI Studio Info Helper */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold">Lưu ý về quyền truy cập link:</span>
              <p className="text-[11px] leading-relaxed text-amber-800">
                Để người ngoài (học sinh, phụ huynh, đồng nghiệp) có thể mở được liên kết trực tiếp, bạn hãy nhấn nút <strong>Share</strong> ở thanh công cụ góc trên của Google AI Studio và bật chế độ chia sẻ công khai.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );
};
