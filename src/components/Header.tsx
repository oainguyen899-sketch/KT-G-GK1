import React, { useState, useEffect } from 'react';
import {
  FileText,
  TableProperties,
  ListChecks,
  PlayCircle,
  Award,
  Sparkles,
  Printer,
  BookOpen,
  Cloud,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { auth } from '../services/googleDriveService';
import { onAuthStateChanged, User } from 'firebase/auth';

interface HeaderProps {
  activeTab: 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards';
  setActiveTab: (tab: 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards') => void;
  onPrint: () => void;
  onOpenDrive: () => void;
  onOpenShare: () => void;
}

interface TabItem {
  id: 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  highlight?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onPrint,
  onOpenDrive,
  onOpenShare,
}) => {
  const [currentUser, setCurrentUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setCurrentUser(u));
    return () => unsub();
  }, []);

  const tabs: TabItem[] = [
    { id: 'matrix', label: '1. Ma trận đề', icon: TableProperties, badge: '40-30-30' },
    { id: 'spec', label: '2. Bản đặc tả', icon: ListChecks, badge: 'YCCĐ' },
    { id: 'exam', label: '3. Đề kiểm tra', icon: FileText, badge: '45 phút' },
    { id: 'test', label: 'Thi trực tuyến', icon: PlayCircle, badge: 'Tương tác', highlight: true },
    { id: 'answer', label: '4. Đáp án & Biểu điểm', icon: Award, badge: '10.0 đ' },
    { id: 'flashcards', label: 'Ôn tập 4 bài', icon: BookOpen, badge: 'Ghi nhớ' },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-900/30 text-white">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2 py-0.5 rounded-full font-medium">
                  GDPT 2018 • TT 22/2021
                </span>
                <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs px-2 py-0.5 rounded-full font-medium">
                  QĐ 764/QĐ-BGDĐT
                </span>
              </div>
              <h1 className="text-lg md:text-xl font-bold tracking-tight text-white mt-0.5">
                Hồ Sơ Kiểm Tra Giữa Kỳ 1 • Công Nghệ 7
              </h1>
              <p className="text-xs text-slate-400">
                Sách Kết Nối Tri Thức Với Cuộc Sống (Bài 1 – Bài 4) • Thời lượng 45 phút • Thang điểm 10.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            {/* Share / Link Button */}
            <button
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs md:text-sm font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-900/30 transition"
              title="Chia sẻ link làm bài thi & Đổi link"
            >
              <Share2 className="w-4 h-4" />
              <span>Chia sẻ link</span>
            </button>

            {/* Google Drive Button */}
            <button
              onClick={onOpenDrive}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs md:text-sm font-medium rounded-lg border transition ${
                currentUser
                  ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/50'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="Sao lưu và đồng bộ Google Drive"
            >
              <Cloud className={`w-4 h-4 ${currentUser ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>Google Drive</span>
              {currentUser && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>

            <button
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs md:text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              title="In bản in chuẩn đề thi / đáp án"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>In ấn đề thi</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 overflow-x-auto no-scrollbar pb-2 pt-1 border-t border-slate-800/80">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
                  isActive
                    ? tab.highlight
                      ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md shadow-emerald-500/20'
                      : 'bg-slate-800 text-emerald-400 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive && tab.highlight ? 'text-slate-950' : ''}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive
                      ? tab.highlight
                        ? 'bg-emerald-950/20 text-slate-950 font-bold'
                        : 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
