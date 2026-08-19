import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { StructureGuide } from './components/StructureGuide';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { ExamEditorModal } from './components/teacher/ExamEditorModal';
import { DocUploadModal } from './components/teacher/DocUploadModal';
import { EssayGradingModal } from './components/teacher/EssayGradingModal';
import { ExamPasscodeModal } from './components/teacher/ExamPasscodeModal';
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
      const stored = localStorage.getItem('van_user_session');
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

  // Modals & Navigation States
  const [activeExamTaking, setActiveExamTaking] = useState<Exam | null>(null);
  const [viewingResult, setViewingResult] = useState<ExamSubmission | null>(null);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [showExamEditorModal, setShowExamEditorModal] = useState<boolean>(false);
  const [showDocUploadModal, setShowDocUploadModal] = useState<boolean>(false);
  const [gradingSubmission, setGradingSubmission] = useState<ExamSubmission | null>(null);
  const [passcodeExamModal, setPasscodeExamModal] = useState<Exam | null>(null);

  // Authentication Handlers
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('van_user_session', JSON.stringify(user));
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
      localStorage.removeItem('van_user_session');
    } catch (e) {
      console.warn('Failed to clear user session', e);
    }
    setActiveExamTaking(null);
    setViewingResult(null);
    setPasscodeExamModal(null);
    setEditingExam(null);
    setShowExamEditorModal(false);
    setShowDocUploadModal(false);
    setGradingSubmission(null);
  };

  // Admin Actions
  const handleResetSystemData = () => {
    if (window.confirm('Bạn có chắc chắn muốn khôi phục lại toàn bộ dữ liệu mẫu môn Ngữ văn gốc?')) {
      setExams(INITIAL_EXAMS);
      setSubmissions(MOCK_SUBMISSIONS);
    }
  };

  const handleExportSystemData = () => {
    const data = {
      exportTimestamp: new Date().toISOString(),
      exams,
      submissions,
      app: 'He-Thong-Khao-Thi-Ngu-Van-2026',
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ngu_van_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Teacher Actions
  const handleCreateNewExam = () => {
    setEditingExam(null);
    setShowExamEditorModal(true);
  };

  const handleUploadDoc = () => {
    setShowDocUploadModal(true);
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

  const handleDeleteExam = (examId: string) => {
    setExams((prev) => prev.filter((e) => e.id !== examId));
  };

  const handleOpenGrading = (sub: ExamSubmission) => {
    setGradingSubmission(sub);
  };

  const handleSaveGrading = (
    submissionId: string,
    essayScore: number,
    teacherFeedback: string,
    criteriaScores: Record<string, number>
  ) => {
    setSubmissions((prev) =>
      prev.map((s) => {
        if (s.id !== submissionId) return s;
        const newTotal = Number((s.scores.mcqScore + essayScore).toFixed(2));
        return {
          ...s,
          status: 'GRADED',
          scores: {
            ...s.scores,
            essayScore: essayScore,
            totalScore: newTotal,
          },
          essayGrading: {
            status: 'GRADED',
            criteriaScores: criteriaScores,
            teacherFeedback: teacherFeedback,
            gradedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
            gradedBy: currentUser?.name || 'Giáo viên',
          },
        };
      })
    );
  };

  const handleUpdateExamPasscodes = (examId: string, updatedPasscodes: ExamPasscode[]) => {
    setExams((prev) =>
      prev.map((e) => (e.id === examId ? { ...e, passcodes: updatedPasscodes } : e))
    );
    if (passcodeExamModal && passcodeExamModal.id === examId) {
      setPasscodeExamModal((prev) => (prev ? { ...prev, passcodes: updatedPasscodes } : null));
    }
  };

  // Student Actions
  const handleStartExam = (exam: Exam) => {
    setActiveExamTaking(exam);
  };

  const handleBurnPasscode = (examId: string, passcodeCode: string, studentName: string): boolean => {
    let isValid = false;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setExams((prev) =>
      prev.map((e) => {
        if (e.id !== examId) return e;
        const currentPasscodes = e.passcodes || [];
        const found = currentPasscodes.find((p) => p.code.toUpperCase() === passcodeCode.toUpperCase() && !p.isUsed);
        
        if (found) {
          isValid = true;
          const updated = currentPasscodes.map((p) => {
            if (p.id === found.id || p.code.toUpperCase() === passcodeCode.toUpperCase()) {
              return {
                ...p,
                isUsed: true,
                usedByStudentName: `${studentName} (${currentUser?.code || 'HS-VAN'})`,
                usedAt: formattedDate,
              };
            }
            return p;
          });
          return { ...e, passcodes: updated };
        }
        return e;
      })
    );

    return isValid;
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
        onCancel={() => setActiveExamTaking(null)}
        onFinishExam={handleSubmitExam}
      />
    );
  }

  // Active result view
  if (viewingResult) {
    const targetExam =
      exams.find((e) => e.id === viewingResult.examId) || exams[0] || INITIAL_EXAMS[0];

    return (
      <div className="min-h-screen bg-[#F8FAFC] flex">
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
              onBackToCatalog={() => {
                setViewingResult(null);
                if (currentUser.role === 'STUDENT') {
                  setActiveTab('student_exams');
                } else {
                  setActiveTab('teacher_grading');
                }
              }}
            />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex">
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
              onCreateExam={handleCreateNewExam}
              onEditExam={handleEditExam}
              onDeleteExam={handleDeleteExam}
              onResetSystemData={handleResetSystemData}
              onExportSystemData={handleExportSystemData}
            />
          )}

          {/* TEACHER / ADMIN EXAM & GRADING TABS */}
          {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && activeTab === 'teacher_dashboard' && (
            <TeacherDashboard
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onCreateExam={handleCreateNewExam}
              onUploadDoc={handleUploadDoc}
              onEditExam={handleEditExam}
              onDeleteExam={handleDeleteExam}
              onViewSubmissions={() => setActiveTab('teacher_grading')}
              onOpenGrading={handleOpenGrading}
              onManagePasscodes={(exam) => setPasscodeExamModal(exam)}
            />
          )}

          {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && activeTab === 'teacher_exams' && (
            <TeacherDashboard
              exams={exams}
              submissions={submissions}
              currentUser={currentUser}
              onCreateExam={handleCreateNewExam}
              onUploadDoc={handleUploadDoc}
              onEditExam={handleEditExam}
              onDeleteExam={handleDeleteExam}
              onViewSubmissions={() => setActiveTab('teacher_grading')}
              onOpenGrading={handleOpenGrading}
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
              <span className="font-bold text-[#1E3A8A]">Hệ Thống Khảo Thí & Luyện Thi Môn Ngữ Văn</span>
              <span>•</span>
              <span>Đọc Hiểu & Viết Đoạn Văn</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Biết điểm & Lý thuyết vận dụng trắc nghiệm ngay • Giáo viên chấm và nhận xét đoạn văn
            </p>
          </div>
        </footer>
      </div>

      {/* Modals */}
      {showExamEditorModal && (
        <ExamEditorModal
          isOpen={showExamEditorModal}
          initialExam={editingExam}
          currentTeacherName={currentUser.name}
          onClose={() => setShowExamEditorModal(false)}
          onSave={handleSaveExam}
          onDelete={handleDeleteExam}
        />
      )}

      {showDocUploadModal && (
        <DocUploadModal
          isOpen={showDocUploadModal}
          currentTeacherName={currentUser.name}
          onClose={() => setShowDocUploadModal(false)}
          onSaveExam={handleSaveExam}
        />
      )}

      {gradingSubmission && (
        <EssayGradingModal
          isOpen={!!gradingSubmission}
          submission={gradingSubmission}
          exam={exams.find((e) => e.id === gradingSubmission.examId) || exams[0]}
          currentTeacherName={currentUser.name}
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
