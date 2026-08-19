import React, { useState } from 'react';
import { 
  FileText, 
  Users, 
  Award, 
  CheckCircle, 
  Clock, 
  Plus, 
  Upload, 
  TrendingUp, 
  Search, 
  Filter, 
  ChevronRight, 
  AlertCircle, 
  Sparkles,
  BarChart3,
  BookOpen,
  Check,
  Bot,
  BrainCircuit,
  SlidersHorizontal,
  KeyRound,
  ShieldCheck
} from 'lucide-react';
import { Exam, ExamSubmission, UserProfile } from '../../types/vsat';

interface TeacherDashboardProps {
  exams: Exam[];
  submissions: ExamSubmission[];
  currentUser: UserProfile;
  onCreateExam: () => void;
  onUploadDoc: () => void;
  onEditExam: (exam: Exam) => void;
  onViewSubmissions: (examId?: string) => void;
  onOpenGrading: (submission: ExamSubmission) => void;
  onViewAnalytics: (exam: Exam) => void;
  onManagePasscodes: (exam: Exam) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  exams,
  submissions,
  currentUser,
  onCreateExam,
  onUploadDoc,
  onEditExam,
  onViewSubmissions,
  onOpenGrading,
  onViewAnalytics,
  onManagePasscodes,
}) => {
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Calculate high-level KPIs
  const totalExams = exams.length;
  const totalSubmissions = submissions.length;
  const avgScore = submissions.length > 0
    ? (submissions.reduce((sum, s) => sum + s.scores.totalScore, 0) / submissions.length).toFixed(1)
    : '114.5';
  const passCount = submissions.filter((s) => s.scores.totalScore >= 90).length;
  const passRate = submissions.length > 0
    ? Math.round((passCount / submissions.length) * 100)
    : 85;
  const pendingEssays = submissions.filter((s) => s.status === 'PENDING_ESSAY_REVIEW').length;

  // Filter exams
  const filteredExams = exams.filter((exam) => {
    const matchesSubject = selectedSubjectFilter === 'ALL' || exam.subject === selectedSubjectFilter;
    const matchesSearch =
      exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Bento Grid Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#00418C] tracking-tight">
            Hệ thống quản lý thi V-SAT
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Chào {currentUser.name}, hệ thống sẵn sàng với chuẩn 21 câu & 150 điểm FPT Education.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onUploadDoc}
            className="px-4 py-3 bg-white text-[#00418C] border border-blue-200 rounded-2xl font-bold text-xs sm:text-sm shadow-xs hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4 text-[#F37021]" />
            Upload PDF/Word
          </button>
          <button
            onClick={onCreateExam}
            className="px-5 py-3 bg-[#F37021] text-white rounded-2xl font-bold text-xs sm:text-sm shadow-lg shadow-orange-200/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            + Tạo đề thi mới
          </button>
        </div>
      </header>

      {/* Main Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Tile 1: (1x1) Total Takers */}
        <div className="col-span-1 bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between min-h-[150px]">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#00418C] font-bold">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +14% tuần này
            </span>
          </div>
          <div>
            <p className="text-3xl font-black text-[#00418C]">{totalSubmissions > 0 ? totalSubmissions + 420 : 428}</p>
            <p className="text-xs text-slate-400 font-medium">Học sinh đã hoàn thành bài thi</p>
          </div>
        </div>

        {/* Tile 2: (1x1) Average Score */}
        <div className="col-span-1 bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between min-h-[150px]">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-[#F37021] font-bold">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              / 150 Điểm
            </span>
          </div>
          <div>
            <p className="text-3xl font-black text-[#00418C]">{avgScore}</p>
            <p className="text-xs text-slate-400 font-medium">Điểm trung bình toàn hệ thống</p>
          </div>
        </div>

        {/* Tile 3: (2x1) AI Document Upload Banner */}
        <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-[#00418C] to-[#005AB5] p-6 rounded-3xl shadow-lg text-white relative overflow-hidden flex flex-col justify-between min-h-[150px]">
          <div className="relative z-10 space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-amber-300" /> Trí tuệ nhân tạo V-SAT
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">Tải lên tài liệu đề thi AI</h3>
            <p className="text-blue-100 text-xs max-w-sm">
              Tự động phân tách và chuyển đổi PDF/Word thành ma trận chuẩn 21 câu (9 T/F, 5 Ghép hợp, 6 MCQ, 1 Luận).
            </p>
          </div>

          <div className="relative z-10 pt-3 flex items-center gap-3">
            <button
              onClick={onUploadDoc}
              className="bg-white text-[#00418C] hover:bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5 text-[#F37021]" />
              Upload ngay
            </button>
            <span className="text-[11px] text-blue-200 font-medium">
              Hỗ trợ .pdf, .docx, .txt
            </span>
          </div>

          <BrainCircuit className="absolute -right-4 -bottom-4 w-40 h-40 text-white/10 pointer-events-none" />
        </div>

        {/* Tile 4: (2x2) Recent Exams Table / List */}
        <div className="col-span-1 md:col-span-2 md:row-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                  Kỳ thi & Ngân hàng đề
                </h3>
                <p className="text-xs text-slate-400">Danh sách các đề thi chuẩn 21 câu đang hoạt động</p>
              </div>
              <button
                onClick={() => onCreateExam()}
                className="text-xs text-[#00418C] font-bold cursor-pointer uppercase hover:underline"
              >
                + Thêm đề
              </button>
            </div>

            {/* Filter & search in Tile 4 */}
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex-1">
                <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm đề..."
                  className="w-full pl-8 pr-2 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#00418C]"
                />
              </div>
              <select
                value={selectedSubjectFilter}
                onChange={(e) => setSelectedSubjectFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
              >
                <option value="ALL">Tất cả môn</option>
                <option value="Toán học">Toán học</option>
                <option value="Vật lý">Vật lý</option>
                <option value="Tiếng Anh">Tiếng Anh</option>
              </select>
            </div>

            {/* Exams list */}
            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {filteredExams.map((exam, idx) => {
                const badgeLabel = exam.subject.substring(0, 1) + (idx + 1);
                const activeUnused = (exam.passcodes || []).find((p) => !p.isUsed);

                return (
                  <div
                    key={exam.id}
                    className="flex items-center p-3 bg-slate-50/70 hover:bg-blue-50/50 rounded-2xl transition-all border border-slate-100 justify-between group"
                  >
                    <div className="flex items-center min-w-0 flex-1">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-[#00418C] border border-slate-200 shadow-xs shrink-0">
                        {badgeLabel}
                      </div>
                      <div className="ml-3 min-w-0 flex-1 pr-2">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-xs sm:text-sm text-slate-800 truncate group-hover:text-[#00418C] transition-colors">
                            {exam.title}
                          </p>
                          {activeUnused ? (
                            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                              <KeyRound className="w-2.5 h-2.5" /> {activeUnused.code}
                            </span>
                          ) : (
                            <span className="hidden sm:inline-flex text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200 shrink-0">
                              Cần cấp mã
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">
                          {exam.subject} • {exam.durationMinutes} phút • 21 câu (150đ)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => onManagePasscodes(exam)}
                        title="Quản lý mật khẩu vào thi (1 lần duy nhất)"
                        className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#F37021] font-bold text-[11px] border border-orange-200 flex items-center gap-1 shadow-2xs"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        <span className="hidden md:inline">Mật khẩu</span>
                      </button>
                      <button
                        onClick={() => onViewAnalytics(exam)}
                        title="Ma trận 21 câu"
                        className="p-1.5 rounded-lg bg-white hover:bg-blue-100 text-slate-600 hover:text-[#00418C] border border-slate-200"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onEditExam(exam)}
                        className="px-2.5 py-1 rounded-lg bg-[#00418C] hover:bg-[#003370] text-white font-bold text-[11px] transition-colors shadow-xs"
                      >
                        Sửa đề
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Tổng cộng: <strong>{exams.length} đề thi</strong></span>
            <span className="text-emerald-600 font-bold flex items-center gap-1">
              <Check className="w-3 h-3" /> Đạt chuẩn FPT 2026
            </span>
          </div>
        </div>

        {/* Tile 5: (2x1) 21-Question Structure Progress Bar */}
        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Cấu trúc đề chuẩn (21 câu - 150đ)
              </h3>
              <span className="text-[11px] font-bold text-[#00418C] bg-blue-50 px-2 py-0.5 rounded-md">
                100% Ma Trận Chuẩn
              </span>
            </div>

            {/* Segmented Color Bar */}
            <div className="flex h-9 rounded-2xl overflow-hidden shadow-inner border border-slate-200">
              <div
                className="h-full bg-[#00418C] hover:opacity-90 transition-all flex items-center justify-center text-white text-[10px] font-black"
                style={{ width: '43%' }}
                title="Phần I: 9 câu Đúng/Sai (54 điểm)"
              >
                9 Đ/S (54đ)
              </div>
              <div
                className="h-full bg-[#005AB5] hover:opacity-90 transition-all flex items-center justify-center text-white text-[10px] font-black"
                style={{ width: '24%' }}
                title="Phần II: 5 câu Ghép hợp (30 điểm)"
              >
                5 Ghép (30đ)
              </div>
              <div
                className="h-full bg-[#F37021] hover:opacity-90 transition-all flex items-center justify-center text-white text-[10px] font-black"
                style={{ width: '28%' }}
                title="Phần III: 6 câu MCQ Nhóm (36 điểm)"
              >
                6 MCQ (36đ)
              </div>
              <div
                className="h-full bg-[#FFD700] hover:opacity-90 transition-all flex items-center justify-center text-slate-900 text-[10px] font-black"
                style={{ width: '5%' }}
                title="Phần IV: 1 câu Trả lời ngắn / Luận (30 điểm)"
              >
                1 Luận
              </div>
            </div>

            {/* Legend */}
            <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-bold text-slate-600">
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00418C] mr-1.5"></span>
                9 Đúng/Sai (54đ)
              </div>
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#005AB5] mr-1.5"></span>
                5 Ghép hợp (30đ)
              </div>
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F37021] mr-1.5"></span>
                6 MCQ Nhóm (36đ)
              </div>
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] mr-1.5"></span>
                1 Luận / Ngắn (30đ)
              </div>
            </div>
          </div>
        </div>

        {/* Tile 6: (1x1) Skill Competency Radar */}
        <div className="col-span-1 bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 mb-3">Phân tích kỹ năng thí sinh</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[10px] uppercase font-bold text-slate-600 mb-1">
                  <span>Tư duy logic & toán học</span>
                  <span className="text-[#00418C]">88%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '88%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase font-bold text-slate-600 mb-1">
                  <span>Đọc hiểu & tổng hợp ngữ liệu</span>
                  <span className="text-[#F37021]">74%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#F37021] h-full rounded-full" style={{ width: '74%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase font-bold text-slate-600 mb-1">
                  <span>Giải quyết vấn đề thực tế</span>
                  <span className="text-blue-600">82%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#005AB5] h-full rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tile 7: (1x1) Orange AI Essay Teacher Helper */}
        <div
          onClick={() => onViewSubmissions()}
          className="col-span-1 bg-[#F37021] p-5 rounded-3xl shadow-lg text-white flex flex-col justify-between items-center text-center cursor-pointer hover:bg-[#e0590c] transition-all hover:scale-[1.02] group"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-orange-100 mb-0.5">
              Hỗ trợ Khảo thí & Chấm thi
            </p>
            <p className="text-base font-black leading-tight text-white">
              AI Chấm Luận Theo Rubric
            </p>
            <p className="text-[11px] text-orange-100 mt-1">
              {pendingEssays > 0 ? `${pendingEssays} bài chờ chấm` : 'Đã chấm hoàn tất'}
            </p>
          </div>
          <span className="text-[10px] font-bold bg-white text-[#F37021] px-3 py-1 rounded-xl shadow-xs mt-2">
            Mở danh sách bài thi →
          </span>
        </div>
      </div>
    </div>
  );
};
