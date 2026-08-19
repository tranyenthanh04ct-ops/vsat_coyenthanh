import React, { useState } from 'react';
import { 
  FileCheck, 
  Search, 
  Filter, 
  Award, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Feather, 
  Eye, 
  BookOpen,
  User,
  GraduationCap
} from 'lucide-react';
import { ExamSubmission, Exam } from '../../types/vsat';

interface TeacherSubmissionsViewProps {
  submissions: ExamSubmission[];
  exams: Exam[];
  onOpenGrading: (submission: ExamSubmission) => void;
  onViewSubmissionDetail: (submission: ExamSubmission) => void;
}

export const TeacherSubmissionsView: React.FC<TeacherSubmissionsViewProps> = ({
  submissions,
  exams,
  onOpenGrading,
  onViewSubmissionDetail,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'GRADED'>('ALL');
  const [examFilter, setExamFilter] = useState<string>('ALL');

  const filteredSubmissions = submissions.filter(sub => {
    const matchesSearch = 
      sub.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.className.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'ALL' ||
      (statusFilter === 'PENDING' && sub.essayGrading.status === 'PENDING_TEACHER_REVIEW') ||
      (statusFilter === 'GRADED' && sub.essayGrading.status === 'GRADED');

    const matchesExam = examFilter === 'ALL' || sub.examId === examFilter;

    return matchesSearch && matchesStatus && matchesExam;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Danh Sách Bài Nộp Môn Ngữ Văn
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#1E3A8A] text-xs font-bold font-mono">
              {submissions.length} bài
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Phần trắc nghiệm Đọc hiểu đã được chấm điểm tự động; Giáo viên trực tiếp chấm phần viết đoạn văn và gửi phản hồi.
          </p>
        </div>

        {/* Quick Filter Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'ALL'
                ? 'bg-[#1E3A8A] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả ({submissions.length})
          </button>
          <button
            onClick={() => setStatusFilter('PENDING')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'PENDING'
                ? 'bg-[#EA580C] text-white shadow-xs'
                : 'bg-orange-50 text-[#EA580C] hover:bg-orange-100 border border-orange-200'
            }`}
          >
            Chờ chấm đoạn văn ({submissions.filter(s => s.essayGrading.status === 'PENDING_TEACHER_REVIEW').length})
          </button>
          <button
            onClick={() => setStatusFilter('GRADED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'GRADED'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            Đã chấm ({submissions.filter(s => s.essayGrading.status === 'GRADED').length})
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm theo tên học sinh, số báo danh, lớp học..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
          />
        </div>

        <select
          value={examFilter}
          onChange={(e) => setExamFilter(e.target.value)}
          className="w-full sm:w-64 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:outline-hidden"
        >
          <option value="ALL">-- Lọc theo tất cả đề thi --</option>
          {exams.map(e => (
            <option key={e.id} value={e.id}>{e.code} - {e.title}</option>
          ))}
        </select>
      </div>

      {/* Submissions List */}
      <div className="space-y-3">
        {filteredSubmissions.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
            Không tìm thấy bài nộp nào phù hợp với bộ lọc.
          </div>
        ) : (
          filteredSubmissions.map(sub => {
            const isPendingEssay = sub.essayGrading.status === 'PENDING_TEACHER_REVIEW';
            const wordCount = sub.answers.wordCount || sub.answers.essayText.trim().split(/\s+/).filter(Boolean).length;

            return (
              <div
                key={sub.id}
                className={`p-5 rounded-3xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white ${
                  isPendingEssay 
                    ? 'border-orange-200 shadow-xs hover:border-orange-300' 
                    : 'border-slate-200/80 hover:border-blue-200 shadow-2xs'
                }`}
              >
                {/* Student Info & Exam Title */}
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#1E3A8A] font-black flex items-center justify-center text-sm border border-blue-200 shrink-0">
                    {sub.studentName.charAt(0).toUpperCase()}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <strong className="font-bold text-sm text-slate-900">{sub.studentName}</strong>
                      <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                        {sub.studentCode}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {sub.className}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A]" />
                      <span className="line-clamp-1">{sub.examTitle}</span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Nộp lúc: {sub.submittedAt.substring(11, 16)} ({Math.round(sub.durationSeconds / 60)} phút làm bài)
                      </span>
                      <span>•</span>
                      <span>Đoạn văn: <strong>{wordCount} từ</strong></span>
                    </div>
                  </div>
                </div>

                {/* Score & Action Buttons */}
                <div className="flex items-center gap-4 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 justify-between md:justify-end">
                  {/* Scores breakdown */}
                  <div className="text-right">
                    <div className="text-xs text-slate-500 font-medium">
                      Trắc nghiệm: <strong className="text-[#1E3A8A]">{sub.scores.mcqScore.toFixed(1)}/7.0đ</strong>
                    </div>

                    {isPendingEssay ? (
                      <div className="inline-flex items-center gap-1 text-[11px] font-black text-[#EA580C] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200 mt-0.5">
                        <AlertCircle className="w-3 h-3" /> Chờ GV chấm đoạn văn (3.0đ)
                      </div>
                    ) : (
                      <div className="text-xs font-black text-emerald-700 flex items-center justify-end gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Tổng: {sub.scores.totalScore.toFixed(2)}/10.0đ</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {isPendingEssay ? (
                      <button
                        onClick={() => onOpenGrading(sub)}
                        className="px-4 py-2 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-95"
                      >
                        <Feather className="w-3.5 h-3.5" />
                        <span>Chấm Đoạn Văn</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onOpenGrading(sub)}
                        className="px-3 py-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#1E3A8A] rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer border border-slate-200"
                      >
                        <Feather className="w-3.5 h-3.5" />
                        <span>Sửa Điểm</span>
                      </button>
                    )}

                    <button
                      onClick={() => onViewSubmissionDetail(sub)}
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs transition-colors cursor-pointer"
                      title="Xem toàn bộ bài làm & Lời giải"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
