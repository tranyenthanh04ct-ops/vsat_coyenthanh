import React, { useState } from 'react';
import { 
  PlusCircle, 
  UploadCloud, 
  BookOpen, 
  FileCheck, 
  Users, 
  Key, 
  BarChart3, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Feather,
  Edit,
  Eye,
  AlertCircle,
  Award,
  Trash2
} from 'lucide-react';
import { Exam, ExamSubmission, UserProfile } from '../../types/vsat';

interface TeacherDashboardProps {
  exams: Exam[];
  submissions: ExamSubmission[];
  currentUser: UserProfile;
  onCreateExam: () => void;
  onUploadDoc: () => void;
  onEditExam: (exam: Exam) => void;
  onDeleteExam: (examId: string) => void;
  onViewSubmissions: () => void;
  onOpenGrading: (submission: ExamSubmission) => void;
  onManagePasscodes: (exam: Exam) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  exams,
  submissions,
  currentUser,
  onCreateExam,
  onUploadDoc,
  onEditExam,
  onDeleteExam,
  onViewSubmissions,
  onOpenGrading,
  onManagePasscodes,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [examToDelete, setExamToDelete] = useState<Exam | null>(null);

  const filteredExams = exams.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingEssaySubmissions = submissions.filter(
    s => s.essayGrading.status === 'PENDING_TEACHER_REVIEW'
  );

  const totalCompletedSubmissions = submissions.filter(
    s => s.status === 'GRADED'
  );

  const averageScore = totalCompletedSubmissions.length > 0
    ? (totalCompletedSubmissions.reduce((sum, s) => sum + s.scores.totalScore, 0) / totalCompletedSubmissions.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
            <Feather className="w-3.5 h-3.5" /> Phân Hệ Giáo Viên Khảo Thí Ngữ Văn
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Chào mừng {currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Hệ thống quản lý đề thi môn Ngữ văn: Thêm đề mới, chỉnh sửa, xóa đề, tải lên đề Word/PDF tự động, cấp mật khẩu một lần cho học sinh và chấm bài viết đoạn văn nghị luận 200 chữ.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto relative z-10 shrink-0">
          <button
            onClick={onUploadDoc}
            className="px-5 py-3 bg-white hover:bg-blue-50 text-[#1E3A8A] rounded-2xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
          >
            <UploadCloud className="w-4 h-4 text-[#EA580C]" />
            <span>Tải File Word/PDF (AI Setup Đề)</span>
          </button>

          <button
            onClick={onCreateExam}
            className="px-5 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-2xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Soạn Đề Thủ Công</span>
          </button>
        </div>

        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 4 Bento Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Exams */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Đề Ngữ Văn Đã Tạo</span>
            <div className="text-2xl font-black text-slate-800">{exams.length} <span className="text-xs text-slate-400 font-normal">đề thi</span></div>
          </div>
        </div>

        {/* Stat 2: Total Submissions */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Lượt Bài Nộp</span>
            <div className="text-2xl font-black text-slate-800">{submissions.length} <span className="text-xs text-slate-400 font-normal">bài làm</span></div>
          </div>
        </div>

        {/* Stat 3: Pending Essay Reviews */}
        <div 
          onClick={onViewSubmissions}
          className="p-5 bg-orange-50/70 border border-orange-200 rounded-3xl shadow-xs flex items-center gap-4 cursor-pointer hover:bg-orange-100/70 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#EA580C] text-white flex items-center justify-center shrink-0 shadow-sm">
            <Feather className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-black text-orange-950 uppercase">Chờ Chấm Đoạn Văn</span>
            <div className="text-2xl font-black text-[#EA580C]">
              {pendingEssaySubmissions.length} <span className="text-xs text-orange-800 font-bold">bài cần chấm</span>
            </div>
          </div>
        </div>

        {/* Stat 4: Average Total Score */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Điểm TB Hệ Thống</span>
            <div className="text-2xl font-black text-slate-800">{averageScore} <span className="text-xs text-slate-400 font-normal">/ 10.0đ</span></div>
          </div>
        </div>
      </div>

      {/* Pending Essay Reviews Quick Bar if any */}
      {pendingEssaySubmissions.length > 0 && (
        <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#EA580C] shrink-0" />
            <div>
              <strong className="text-xs font-black text-orange-950 block">
                Có {pendingEssaySubmissions.length} bài thi học sinh đang chờ chấm điểm đoạn văn!
              </strong>
              <span className="text-[11px] text-orange-800">
                Học sinh đã biết điểm phần trắc nghiệm Đọc hiểu ngay khi nộp bài và đang chờ nhận xét đoạn văn của bạn.
              </span>
            </div>
          </div>

          <button
            onClick={() => onOpenGrading(pendingEssaySubmissions[0])}
            className="px-4 py-2 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-black shrink-0 transition-all cursor-pointer shadow-xs"
          >
            Chấm Bài Ngay ({pendingEssaySubmissions[0].studentName})
          </button>
        </div>
      )}

      {/* Main Literature Exams List Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
          <div>
            <h2 className="text-base font-black text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
              Ngân Hàng Đề Thi Môn Ngữ Văn ({exams.length} đề do Giáo viên biên soạn)
            </h2>
            <p className="text-xs text-slate-500">
              Mỗi đề gồm Ngữ liệu Đọc hiểu, 7 câu trắc nghiệm (biết điểm + lý thuyết vận dụng ngay) và 1 đoạn văn 200 chữ (GV chấm sau).
            </p>
          </div>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm theo tên đề hoặc mã đề..."
            className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden w-full sm:w-64"
          />
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExams.map(exam => {
            const examSubmissions = submissions.filter(s => s.examId === exam.id);
            const activePasscodes = (exam.passcodes || []).filter(p => !p.isUsed).length;

            return (
              <div 
                key={exam.id}
                className="p-5 bg-slate-50/70 hover:bg-white border border-slate-200/90 hover:border-blue-300 rounded-3xl transition-all shadow-2xs hover:shadow-md space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold bg-[#1E3A8A] text-white px-2 py-0.5 rounded-md">
                      {exam.code}
                    </span>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      {exam.readingPassage.genre || 'Ngữ văn'}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-800 line-clamp-2 leading-snug">
                    {exam.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2">
                    {exam.description}
                  </p>

                  <div className="p-3 bg-white rounded-2xl border border-slate-200/80 text-[11px] space-y-1">
                    <div className="text-slate-600">
                      <strong>Ngữ liệu:</strong> {exam.readingPassage.title} ({exam.readingPassage.author || 'Tác giả'})
                    </div>
                    <div className="flex items-center justify-between text-slate-500 pt-1 border-t border-slate-100">
                      <span>{exam.questions.length} câu trắc nghiệm (7đ)</span>
                      <span>1 Đoạn văn 200 chữ (3đ)</span>
                      <span>{exam.durationMinutes} phút</span>
                    </div>
                  </div>
                </div>

                {/* Exam Footer & Action Toolbar */}
                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-semibold text-slate-500">
                      Đã nộp: <strong className="text-[#1E3A8A]">{examSubmissions.length}</strong>
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-slate-500">
                      Mã còn: <strong className="text-emerald-600">{activePasscodes}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Passcode Button */}
                    <button
                      onClick={() => onManagePasscodes(exam)}
                      title="Cấp mật khẩu phòng thi 1 lần"
                      className="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Key className="w-3.5 h-3.5 text-amber-600" />
                      <span>Mật khẩu</span>
                    </button>

                    {/* Edit Exam Button */}
                    <button
                      onClick={() => onEditExam(exam)}
                      title="Chỉnh sửa toàn bộ đề thi"
                      className="p-1.5 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-[#1E3A8A] rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete Exam Button */}
                    <button
                      onClick={() => setExamToDelete(exam)}
                      title="Xóa đề thi này"
                      className="p-1.5 bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-600 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delete Exam Confirmation Modal */}
      {examToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-slate-900">Xác Nhận Xóa Đề Thi</h3>
              <p className="text-xs text-slate-500">
                Bạn có chắc chắn muốn xóa đề thi: <br />
                <strong className="text-slate-800 font-bold">"{examToDelete.title}"</strong> ({examToDelete.code})?
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-800">
              ⚠️ Đề thi và toàn bộ dữ liệu câu hỏi, bài viết của học sinh liên quan sẽ được xóa khỏi hệ thống.
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setExamToDelete(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs cursor-pointer transition-colors"
              >
                Hủy Bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteExam(examToDelete.id);
                  setExamToDelete(null);
                }}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md transition-colors"
              >
                Xóa Vĩnh Viễn
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
