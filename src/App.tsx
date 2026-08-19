import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { StructureGuide } from './components/StructureGuide';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { ExamEditorModal } from './components/teacher/ExamEditorModal';
import { EssayGradingModal } from './components/teacher/EssayGradingModal';
import { ExamPasscodeModal } from './components/teacher/ExamPasscodeModal';
import { QuestionMatrixAnalytics } from './components/teacher/QuestionMatrixAnalytics';
import { TeacherSubmissionsView } from './components/teacher/TeacherSubmissionsView';
import { StudentExamCatalog } from './components/student/StudentExamCatalog';
import { ExamTakingRoom } from './components/student/ExamTakingRoom';
import { ExamResultView } from './components/student/ExamResultView';
import { LoginScreen } from './components/auth/LoginScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';

import { MOCK_SUBMISSIONS } from './data/mockSubmissions';
import { INITIAL_EXAMS } from './data/mockExams';
import { Exam, ExamPasscode, ExamSubmission, UserProfile } from './types/vsat';

export default function App() {
  // Real User Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('vsat_user_session');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to load user session', e);
    }
    return null;
  });

  const [exams, setExams] = useState<Exam[]>(INITIAL_EXAMS);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>(MOCK_SUBMISSIONS);
  const [activeTab, setActiveTab] = useState<string>('teacher_dashboard');

  // Modal / Sub-view states
  const [activeExamTaking, setActiveExamTaking] = useState<Exam | null>(null);
  const [viewingResult, setViewingResult] = useState<ExamSubmission | null>(null);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [showExamEditorModal, setShowExamEditorModal] = useState<boolean>(false);
  const [gradingSubmission, setGradingSubmission] = useState<ExamSubmission | null>(null);
  const [analyticsExam, setAnalyticsExam] = useState<Exam | null>(null);
  const [passcodeExamModal, setPasscodeExamModal] = useState<Exam | null>(null);

  // Authentication Handlers
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('vsat_user_session', JSON.stringify(user));
    } catch (e) {
      console.warn('Failed to persist user session', e);
    }
    if (user.role === 'ADMIN') {
      setActiveTab('admin_dashboard');
    } else if (user.role === 'TEACHER') {
      setActiveTab('teacher_dashboard');
    } else {
      setActiveTab('student_exams');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('vsat_user_session');
    } catch (e) {
      console.warn('Failed to clear user session', e);
    }
    setActiveExamTaking(null);
    setViewingResult(null);
    setAnalyticsExam(null);
    setPasscodeExamModal(null);
    setEditingExam(null);
    setShowExamEditorModal(false);
  };

  // Admin actions
  const handleResetSystemData = () => {
    if (window.confirm('Bạn có chắc chắn muốn khôi phục lại dữ liệu mẫu gốc chuẩn 2026?')) {
      setExams(INITIAL_EXAMS);
      setSubmissions(MOCK_SUBMISSIONS);
    }
  };

  const handleExportSystemData = () => {
    const data = {
      exportTimestamp: new Date().toISOString(),
      exams,
      submissions,
      appVersion: '2.6.4-prod',
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vsat_fpt_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Teacher actions
  const handleCreateNewExam = () => {
    setEditingExam(null);
    setShowExamEditorModal(true);
  };

  const handleUploadExamDoc = () => {
    setEditingExam(null);
    setShowExamEditorModal(true);
  };

  const handleEditExam = (exam: Exam) => {
    setEditingExam(exam);
    setShowExamEditorModal(true);
  };

  const handleSaveExam = (savedExam: Exam) => {
    setExams((prev) => {
      const exists = prev.some((e) => e.id === savedExam.id);
      if (exists) {
        return prev.map((e) => (e.id === savedExam.id ? savedExam : e));
      }
      return [savedExam, ...prev];
    });
  };

  const handleOpenGrading = (sub: ExamSubmission) => {
    setGradingSubmission(sub);
  };

  const handleSaveGrading = (updatedSub: ExamSubmission) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === updatedSub.id ? updatedSub : s))
    );
  };

  const handleViewAnalytics = (exam: Exam) => {
    setAnalyticsExam(exam);
  };

  const handleUpdateExamPasscodes = (examId: string, updatedPasscodes: ExamPasscode[]) => {
    setExams((prev) =>
      prev.map((e) => (e.id === examId ? { ...e, passcodes: updatedPasscodes } : e))
    );
    if (passcodeExamModal && passcodeExamModal.id === examId) {
      setPasscodeExamModal((prev) => (prev ? { ...prev, passcodes: updatedPasscodes } : null));
    }
  };

  // Student actions
  const handleStartExam = (exam: Exam) => {
    setActiveExamTaking(exam);
  };

  const handleBurnPasscode = (examId: string, passcodeUsed: string) => {
    if (!currentUser) return;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setExams((prev) =>
      prev.map((e) => {
        if (e.id !== examId) return e;
        const currentPasscodes = e.passcodes || [];
        const updated = currentPasscodes.map((p) => {
          if (p.code.toUpperCase() === passcodeUsed.toUpperCase()) {
            return {
              ...p,
              isUsed: true,
              usedByStudentId: currentUser.id,
              usedByStudentName: `${currentUser.name} (${currentUser.code})`,
              usedAt: formattedDate,
            };
          }
          return p;
        });
        return { ...e, passcodes: updated };
      })
    );
  };

  const handleSubmitExam = (submission: ExamSubmission) => {
    setSubmissions((prev) => [submission, ...prev]);
    setActiveExamTaking(null);
    setViewingResult(submission);
  };

  // If user is not logged in, display the Login Screen first
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Active examination room (full screen mode)
  if (activeExamTaking) {
    return (
      <ExamTakingRoom
        exam={activeExamTaking}
        currentUser={currentUser}
        onExit={() => setActiveExamTaking(null)}
        onSubmitExam={handleSubmitExam}
      />
    );
  }

  // Active result view
  if (viewingResult) {
    const targetExam =
      exams.find((e) => e.id === viewingResult.examId) || exams[0] || INITIAL_EXAMS[0];

    return (
      <div className="min-h-screen bg-[#F5F7FA] flex">
        <Sidebar
          currentUser={currentUser}
          onLogout={handleLogout}
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setViewingResult(null);
            setActiveTab(tab);
          }}
          onCreateExam={handleCreateNewExam}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="lg:hidden">
            <Navbar
              currentUser={currentUser}
              onLogout={handleLogout}
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setViewingResult(null);
                setActiveTab(tab);
              }}
            />
          </div>
          <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
            <ExamResultView
              submission={viewingResult}
              exam={targetExam}
              onRetakeExam={() => {
                setViewingResult(null);
                handleStartExam(targetExam);
              }}
              onBackToCatalog={() => {
                setViewingResult(null);
                setActiveTab('student_exams');
              }}
            />
          </main>
        </div>
      </div>
    );
  }

  // Active question matrix analytics view
  if (analyticsExam) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex">
        <Sidebar
          currentUser={currentUser}
          onLogout={handleLogout}
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setAnalyticsExam(null);
            setActiveTab(tab);
          }}
          onCreateExam={handleCreateNewExam}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="lg:hidden">
            <Navbar
              currentUser={currentUser}
              onLogout={handleLogout}
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setAnalyticsExam(null);
                setActiveTab(tab);
              }}
            />
          </div>
          <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
            <QuestionMatrixAnalytics
              exam={analyticsExam}
              submissions={submissions}
              onBack={() => setAnalyticsExam(null)}
            />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans text-slate-800 flex">
      {/* Left Bento Sidebar on Desktop */}
      <Sidebar
        currentUser={currentUser}
        onLogout={handleLogout}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onCreateExam={currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN' ? handleCreateNewExam : undefined}
      />

      {/* Main Content Arena */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Navbar on Mobile / Compact */}
        <div className="lg:hidden">
          <Navbar
            currentUser={currentUser}
            onLogout={handleLogout}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />
        </div>

        {/* Bento Content View Area */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {/* Structure Guide Tab */}
          {activeTab === 'structure_guide' && <StructureGuide />}

          {/* ADMIN TABS */}
          {currentUser.role === 'ADMIN' && activeTab === 'admin_dashboard' && (
            <AdminDashboard
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onViewExams={() => setActiveTab('teacher_exams')}
              onResetSystemData={handleResetSystemData}
              onExportSystemData={handleExportSystemData}
            />
          )}

          {/* TEACHER / ADMIN EXAM & GRADING TABS */}
          {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && activeTab === 'teacher_dashboard' && currentUser.role === 'TEACHER' && (
            <TeacherDashboard
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onCreateExam={handleCreateNewExam}
              onUploadDoc={handleUploadExamDoc}
              onEditExam={handleEditExam}
              onViewSubmissions={() => setActiveTab('teacher_grading')}
              onOpenGrading={handleOpenGrading}
              onViewAnalytics={handleViewAnalytics}
              onManagePasscodes={(exam) => setPasscodeExamModal(exam)}
            />
          )}

          {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && activeTab === 'teacher_exams' && (
            <TeacherDashboard
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onCreateExam={handleCreateNewExam}
              onUploadDoc={handleUploadExamDoc}
              onEditExam={handleEditExam}
              onViewSubmissions={() => setActiveTab('teacher_grading')}
              onOpenGrading={handleOpenGrading}
              onViewAnalytics={handleViewAnalytics}
              onManagePasscodes={(exam) => setPasscodeExamModal(exam)}
            />
          )}

          {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && activeTab === 'teacher_grading' && (
            <TeacherSubmissionsView
              submissions={submissions}
              exams={exams}
              onOpenGrading={handleOpenGrading}
              onViewSubmissionDetail={(sub) => setViewingResult(sub)}
            />
          )}

          {/* STUDENT TABS */}
          {currentUser.role === 'STUDENT' && activeTab === 'student_exams' && (
            <StudentExamCatalog
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onStartExam={handleStartExam}
              onViewResult={(sub) => setViewingResult(sub)}
              onBurnPasscode={handleBurnPasscode}
            />
          )}

          {currentUser.role === 'STUDENT' && activeTab === 'student_history' && (
            <TeacherSubmissionsView
              submissions={submissions.filter((s) => s.studentId === currentUser.id)}
              exams={exams}
              onOpenGrading={handleOpenGrading}
              onViewSubmissionDetail={(sub) => setViewingResult(sub)}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/80 py-5 text-center text-xs text-slate-400 mt-auto bg-white/50">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#00418C]">V-SAT FPT Education</span>
              <span>•</span>
              <span>Bento Grid Examination System</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Cấu trúc 21 câu • 150 điểm • Đánh giá năng lực tuyển sinh 2026
            </p>
          </div>
        </footer>
      </div>

      {/* Modals */}
      {showExamEditorModal && (
        <ExamEditorModal
          initialExam={editingExam}
          onClose={() => setShowExamEditorModal(false)}
          onSave={handleSaveExam}
        />
      )}

      {gradingSubmission && (
        <EssayGradingModal
          submission={gradingSubmission}
          exam={exams.find((e) => e.id === gradingSubmission.examId)}
          onClose={() => setGradingSubmission(null)}
          onSaveGrading={handleSaveGrading}
        />
      )}

      {passcodeExamModal && (
        <ExamPasscodeModal
          exam={passcodeExamModal}
          onClose={() => setPasscodeExamModal(null)}
          onUpdateExamPasscodes={handleUpdateExamPasscodes}
        />
      )}
    </div>
  );
}

