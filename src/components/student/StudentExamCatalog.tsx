import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  Award, 
  CheckCircle2, 
  KeyRound, 
  Lock, 
  Search, 
  Sparkles, 
  ArrowRight,
  Eye,
  FileText,
  Feather,
  AlertCircle
} from 'lucide-react';
import { Exam, ExamSubmission, UserProfile } from '../../types/vsat';
import { StudentPasscodePromptModal } from './StudentPasscodePromptModal';

interface StudentExamCatalogProps {
  exams: Exam[];
  submissions: ExamSubmission[];
  currentUser: UserProfile;
  onStartExam: (exam: Exam) => void;
  onViewResult: (submission: ExamSubmission) => void;
  onBurnPasscode: (examId: string, passcodeCode: string, studentName: string) => boolean;
}

export const StudentExamCatalog: React.FC<StudentExamCatalogProps> = ({
  exams,
  submissions,
  currentUser,
  onStartExam,
  onViewResult,
  onBurnPasscode,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedExamForPasscode, setSelectedExamForPasscode] = useState<Exam | null>(null);

  const studentSubmissions = submissions.filter(s => s.studentId === currentUser.id);

  const filteredExams = exams.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.createdBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStartExamClick = (exam: Exam) => {
    setSelectedExamForPasscode(exam);
  };

  const handleVerifyPasscode = (code: string): boolean => {
    if (!selectedExamForPasscode) return false;
    const success = onBurnPasscode(selectedExamForPasscode.id, code, currentUser.name);
    if (success) {
      const examToStart = selectedExamForPasscode;
      setSelectedExamForPasscode(null);
      onStartExam(examToStart);
      return true;
    }
    return false;
  };

  return (
    <div className="space-y-6">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
            <Feather className="w-3.5 h-3.5" /> Phòng Khảo Thí Môn Ngữ Văn
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Chào {currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Làm bài trắc nghiệm Đọc hiểu để biết điểm số, lời khen ngợi và <strong>Lý thuyết vận dụng trọng tâm ngay</strong>. Đoạn văn 200 chữ sẽ được Giáo viên chấm và gửi nhận xét sau.
          </p>
        </div>

        {/* Quick status box */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center relative z-10 shrink-0">
          <span className="text-[10px] uppercase font-bold text-blue-200 block">Bài đã hoàn thành</span>
          <div className="text-2xl font-black text-amber-300">
            {studentSubmissions.length} <span className="text-xs text-white font-normal">bài thi</span>
          </div>
        </div>

        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm đề thi Ngữ văn theo tên đề, mã đề, hoặc tên Giáo viên..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
          />
        </div>
        <div className="text-xs text-slate-500 font-bold shrink-0">
          Có <strong className="text-[#1E3A8A]">{filteredExams.length}</strong> đề thi sẵn sàng
        </div>
      </div>

      {/* Literature Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredExams.map(exam => {
          const submission = studentSubmissions.find(s => s.examId === exam.id);
          const isPendingEssay = submission?.essayGrading.status === 'PENDING_TEACHER_REVIEW';

          return (
            <div
              key={exam.id}
              className="bg-white rounded-3xl border border-slate-200/80 hover:border-blue-300 shadow-xs hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header tags */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold bg-[#1E3A8A] text-white px-2.5 py-0.5 rounded-md">
                    {exam.code}
                  </span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    {exam.readingPassage.genre || 'Ngữ văn'}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-base text-slate-900 line-clamp-2 leading-snug">
                  {exam.title}
                </h3>

                {/* Author & Source */}
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/70 space-y-1.5 text-xs">
                  <div className="text-slate-700 font-medium line-clamp-1">
                    📖 <strong>Ngữ liệu:</strong> {exam.readingPassage.title} ({exam.readingPassage.author})
                  </div>
                  <div className="text-slate-500 text-[11px] line-clamp-1">
                    👨‍🏫 <strong>Giáo viên ra đề:</strong> {exam.createdBy}
                  </div>
                </div>

                {/* Structure pills */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold px-1">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#1E3A8A]" /> 7 câu trắc nghiệm (7đ)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Feather className="w-3.5 h-3.5 text-[#EA580C]" /> 1 đoạn văn (3đ)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {exam.durationMinutes} phút
                  </span>
                </div>

                {/* Previous Submission Status if any */}
                {submission && (
                  <div className={`p-3 rounded-2xl text-xs flex items-center justify-between ${
                    isPendingEssay 
                      ? 'bg-orange-50 border border-orange-200 text-orange-950' 
                      : 'bg-emerald-50 border border-emerald-200 text-emerald-950'
                  }`}>
                    <div>
                      <span className="font-bold block">
                        {isPendingEssay ? 'Trắc nghiệm: ' + submission.scores.mcqScore.toFixed(1) + '/7.0đ' : 'Điểm tổng: ' + submission.scores.totalScore.toFixed(2) + '/10.0đ'}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {isPendingEssay ? 'Đang chờ Giáo viên chấm đoạn văn' : 'Giáo viên đã gửi nhận xét'}
                      </span>
                    </div>

                    <button
                      onClick={() => onViewResult(submission)}
                      className="px-3 py-1.5 bg-white rounded-xl font-bold text-[11px] shadow-2xs hover:bg-slate-50 text-slate-800 border border-slate-200 cursor-pointer flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#1E3A8A]" />
                      <span>Xem Kết Quả</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-semibold">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Yêu cầu mật khẩu GV cấp</span>
                </div>

                <button
                  onClick={() => handleStartExamClick(exam)}
                  className="px-5 py-2.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-2xl font-black text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-95"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{submission ? 'Làm Lại Đề Này' : 'Nhập Mật Khẩu & Vào Thi'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Passcode Modal */}
      {selectedExamForPasscode && (
        <StudentPasscodePromptModal
          exam={selectedExamForPasscode}
          isOpen={true}
          onClose={() => setSelectedExamForPasscode(null)}
          onSubmitPasscode={handleVerifyPasscode}
        />
      )}
    </div>
  );
};
