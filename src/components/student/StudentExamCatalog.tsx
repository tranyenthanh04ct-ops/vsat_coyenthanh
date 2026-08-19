import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  Award, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  Search, 
  Filter, 
  Play, 
  Layers, 
  CheckCircle,
  FileText,
  Target,
  Zap,
  TrendingUp,
  Lock,
  KeyRound
} from 'lucide-react';
import { Exam, ExamSubmission, UserProfile, Subject } from '../../types/vsat';
import { StudentPasscodePromptModal } from './StudentPasscodePromptModal';

interface StudentExamCatalogProps {
  exams: Exam[];
  submissions: ExamSubmission[];
  currentUser: UserProfile;
  onStartExam: (exam: Exam) => void;
  onViewResult: (submission: ExamSubmission) => void;
  onBurnPasscode: (examId: string, passcodeUsed: string) => void;
}

export const StudentExamCatalog: React.FC<StudentExamCatalogProps> = ({
  exams,
  submissions,
  currentUser,
  onStartExam,
  onViewResult,
  onBurnPasscode,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [promptingPasscodeExam, setPromptingPasscodeExam] = useState<Exam | null>(null);

  // Find user's submissions
  const userSubmissions = submissions.filter((s) => s.studentId === currentUser.id);

  const publishedExams = exams.filter((exam) => exam.isPublished);

  const filteredExams = publishedExams.filter((exam) => {
    const matchesSubject = selectedSubject === 'ALL' || exam.subject === selectedSubject;
    const matchesSearch =
      exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const bestScore = userSubmissions.length > 0
    ? Math.max(...userSubmissions.map((s) => s.scores.totalScore))
    : 0;

  const handleRequestStartExam = (exam: Exam) => {
    setPromptingPasscodeExam(exam);
  };

  const handlePasscodeSuccess = (codeUsed: string) => {
    if (!promptingPasscodeExam) return;
    const examToStart = promptingPasscodeExam;
    onBurnPasscode(examToStart.id, codeUsed);
    setPromptingPasscodeExam(null);
    onStartExam(examToStart);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Bento Grid Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#00418C] tracking-tight">
            Phòng Thi & Khảo Thí V-SAT
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Thí sinh <strong className="text-slate-800">{currentUser.name}</strong> ({currentUser.code}) • Tuyển sinh FPT Education 2026
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-[#F37021]/10 text-[#F37021] font-extrabold text-xs border border-[#F37021]/20 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Yêu cầu Mật khẩu 1 lần (GV cấp)
          </span>
        </div>
      </header>

      {/* Bento Stats Grid for Student */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Tile 1: Exams Completed */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#00418C] flex items-center justify-center font-bold shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-[#00418C]">{userSubmissions.length} Đề</p>
            <p className="text-xs text-slate-400 font-medium">Đã hoàn thành bài thi</p>
          </div>
        </div>

        {/* Tile 2: Highest Score */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F37021] flex items-center justify-center font-bold shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-black text-[#00418C]">
              {bestScore} <span className="text-xs text-slate-400 font-normal">/ 150</span>
            </p>
            <p className="text-xs text-slate-400 font-medium">Điểm cao nhất đạt được</p>
          </div>
        </div>

        {/* Tile 3: Admission Target Target */}
        <div className="bg-gradient-to-br from-[#00418C] to-[#005AB5] p-5 rounded-3xl shadow-sm text-white flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 text-amber-300 flex items-center justify-center font-bold shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-base font-extrabold text-white">Chuẩn Đạt: ≥ 90đ</p>
            <p className="text-xs text-blue-100">Đủ điều kiện xét tuyển FPT</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {['ALL', 'Toán học', 'Vật lý', 'Tiếng Anh'].map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedSubject === sub
                  ? 'bg-[#00418C] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {sub === 'ALL' ? 'Tất Cả Môn' : sub}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm đề thi..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-[#00418C]/20"
          />
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => {
          // Check if student has taken this exam
          const pastAttempt = userSubmissions.find((s) => s.examId === exam.id);

          return (
            <div
              key={exam.id}
              className="bg-white rounded-3xl border border-slate-100 hover:border-blue-300 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6 space-y-4">
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-blue-50 text-[#00418C] border border-blue-100">
                    {exam.subject}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{exam.code}</span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 group-hover:text-[#00418C] transition-colors line-clamp-2">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {exam.description}
                  </p>
                </div>

                {/* 21 Question Specs Box */}
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-700">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#F37021]" />
                      Thời gian: <strong>{exam.durationMinutes} phút</strong>
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Layers className="w-3.5 h-3.5 text-[#00418C]" />
                      Quy mô: <strong>21 Câu (150đ)</strong>
                    </span>
                  </div>

                  <div className="flex text-[10px] text-slate-400 gap-2 pt-1 border-t border-slate-200/60 font-semibold">
                    <span>9 Đ/S</span> • <span>5 Ghép</span> • <span>6 MCQ</span> • <span>1 Luận</span>
                  </div>
                </div>

                {/* Past score badge if already taken */}
                {pastAttempt && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200/80 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-emerald-800 block">
                        Kết quả gần nhất:
                      </span>
                      <span className="text-xs text-emerald-900 font-extrabold">
                        {pastAttempt.scores.totalScore} / 150 ({pastAttempt.gradeRank})
                      </span>
                    </div>
                    <button
                      onClick={() => onViewResult(pastAttempt)}
                      className="text-[11px] font-bold text-[#00418C] hover:underline"
                    >
                      Xem lại bài
                    </button>
                  </div>
                )}
              </div>

              {/* Card Footer Button */}
              <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  Mật khẩu 1 lần
                </span>

                <button
                  onClick={() => handleRequestStartExam(exam)}
                  className="px-5 py-2.5 rounded-2xl bg-[#00418C] hover:bg-[#003370] text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2 group-hover:bg-[#F37021] active:scale-95 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  {pastAttempt ? 'Làm Lại Đề' : 'Vào Thi Ngay'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Passcode Verification Modal */}
      {promptingPasscodeExam && (
        <StudentPasscodePromptModal
          exam={promptingPasscodeExam}
          currentUser={currentUser}
          onClose={() => setPromptingPasscodeExam(null)}
          onSuccess={handlePasscodeSuccess}
        />
      )}
    </div>
  );
};

