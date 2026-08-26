/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MatrixView } from './components/MatrixView';
import { SpecificationView } from './components/SpecificationView';
import { ExamPaperView } from './components/ExamPaperView';
import { InteractiveTest } from './components/InteractiveTest';
import { AnswerGuideView } from './components/AnswerGuideView';
import { StudyCardsView } from './components/StudyCardsView';
import { GoogleDriveModal } from './components/GoogleDriveModal';
import { ShareModal } from './components/ShareModal';
import {
  GraduationCap,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards'
  >(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (
        tabParam &&
        ['matrix', 'spec', 'exam', 'test', 'answer', 'flashcards'].includes(tabParam)
      ) {
        return tabParam as 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards';
      }
    }
    return 'matrix';
  });

  const [isDriveOpen, setIsDriveOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (
        tabParam &&
        ['matrix', 'spec', 'exam', 'test', 'answer', 'flashcards'].includes(tabParam)
      ) {
        setActiveTab(tabParam as 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (
    newTab: 'matrix' | 'spec' | 'exam' | 'test' | 'answer' | 'flashcards'
  ) => {
    setActiveTab(newTab);
    if (typeof window !== 'undefined' && window.history?.pushState) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', newTab);
      window.history.pushState({}, '', url.toString());
    }
  };

  const handlePrint = () => {
    handleTabChange('exam');
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans antialiased">
      {/* Header with Navigation, Share & Google Drive */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onPrint={handlePrint}
        onOpenDrive={() => setIsDriveOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {activeTab === 'matrix' && <MatrixView />}
        {activeTab === 'spec' && <SpecificationView />}
        {activeTab === 'exam' && <ExamPaperView />}
        {activeTab === 'test' && <InteractiveTest />}
        {activeTab === 'answer' && <AnswerGuideView />}
        {activeTab === 'flashcards' && <StudyCardsView />}
      </main>

      {/* Google Drive Integration Modal */}
      <GoogleDriveModal isOpen={isDriveOpen} onClose={() => setIsDriveOpen(false)} />

      {/* Share & Custom Link Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        currentTab={activeTab}
      />

      {/* Footer & Educational Attribution */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-600" />
            <span>
              <strong>Hồ sơ khảo thí Công nghệ 7</strong> • Biên soạn theo chuẩn CT GDPT 2018 (SGK Kết nối tri thức với cuộc sống)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <span>Thông tư 22/2021/TT-BGDĐT</span>
            <span>•</span>
            <span>Công văn 7991/BGDĐT-GDTrH</span>
            <span>•</span>
            <span>Quyết định 764/QĐ-BGDĐT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
