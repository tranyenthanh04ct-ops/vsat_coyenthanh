import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Award, 
  Clock, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Eye, 
  FileSpreadsheet, 
  Layers,
  Sparkles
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
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch =
      sub.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.examTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'ALL' || sub.subject === selectedSubject;
    const matchesStatus = statusFilter === 'ALL' || sub.status === statusFilter;
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;
  };

  const handleExportCSV = () => {
    const headers = 'Mã SV,Họ và tên,Lớp,Môn thi,Tiêu đề đề thi,Phần 1 (/54),Phần 2 (/30),Phần 3 (/36),Phần 4 (/30),Tổng điểm (/150),Xếp loại,Thời gian làm,Ngày nộp\n';
    const rows = filteredSubmissions
      .map(
        (s) =>
          `"${s.studentCode}","${s.studentName}","${s.className || ''}","${s.subject}","${s.examTitle}",${s.scores.part1Score},${s.scores.part2Score},${s.scores.part3Score},${s.scores.part4Score},${s.scores.totalScore},"${s.gradeRank}","${formatDuration(s.durationSeconds)}","${s.submittedAt}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Danh_sach_ket_qua_V-SAT_${Date.now()}.csv`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900">
              Danh Sách Học Sinh & Kết Quả Bài Thi V-SAT
            </h1>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-[#004b91]">
              {filteredSubmissions.length} lượt thi
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Theo dõi chi tiết điểm số 4 phần, thời gian làm bài và chấm điểm luận
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          Xuất Danh Sách Bảng Điểm (Excel/CSV)
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên học sinh, MSSV, tiêu đề đề thi..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#004b91]/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
          >
            <option value="ALL">Tất cả môn học</option>
            <option value="Toán học">Toán học</option>
            <option value="Vật lý">Vật lý</option>
            <option value="Tiếng Anh">Tiếng Anh</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
          >
            <option value="ALL">Tất cả trạng thái</option>
            <option value="AUTO_GRADED">Đã tự động chấm</option>
            <option value="PENDING_ESSAY_REVIEW">Chờ chấm luận</option>
            <option value="GRADED">Đã hoàn tất chấm</option>
          </select>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Học Sinh / MSSV</th>
                <th className="px-4 py-3.5">Môn & Đề Thi</th>
                <th className="px-4 py-3.5 text-center">Phần 1 (T/F)</th>
                <th className="px-4 py-3.5 text-center">Phần 2 (Ghép)</th>
                <th className="px-4 py-3.5 text-center">Phần 3 (MCQ)</th>
                <th className="px-4 py-3.5 text-center">Phần 4 (Ngắn/Luận)</th>
                <th className="px-4 py-3.5 text-center">Tổng Điểm</th>
                <th className="px-4 py-3.5 text-center">Xếp Loại</th>
                <th className="px-4 py-3.5">Thời Gian</th>
                <th className="px-5 py-3.5 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center text-slate-400">
                    Không tìm thấy bài thi nào phù hợp với bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={sub.studentAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                          alt={sub.studentName}
                          className="w-9 h-9 rounded-xl object-cover ring-2 ring-slate-100"
                        />
                        <div>
                          <div className="font-bold text-slate-900 text-xs">{sub.studentName}</div>
                          <div className="text-[11px] font-mono text-slate-500">{sub.studentCode}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 max-w-xs">
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#004b91] mb-1">
                        {sub.subject}
                      </span>
                      <div className="font-semibold text-slate-800 truncate" title={sub.examTitle}>
                        {sub.examTitle}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-center font-mono text-slate-700">
                      <span className="font-bold text-[#004b91]">{sub.scores.part1Score}</span>
                      <span className="text-[10px] text-slate-400">/54</span>
                    </td>

                    <td className="px-4 py-4 text-center font-mono text-slate-700">
                      <span className="font-bold text-[#f27123]">{sub.scores.part2Score}</span>
                      <span className="text-[10px] text-slate-400">/30</span>
                    </td>

                    <td className="px-4 py-4 text-center font-mono text-slate-700">
                      <span className="font-bold text-[#00a04b]">{sub.scores.part3Score}</span>
                      <span className="text-[10px] text-slate-400">/36</span>
                    </td>

                    <td className="px-4 py-4 text-center font-mono text-slate-700">
                      <span className="font-bold text-purple-700">{sub.scores.part4Score}</span>
                      <span className="text-[10px] text-slate-400">/30</span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <div className="font-extrabold text-sm text-[#004b91]">
                        {sub.scores.totalScore}
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold">/ 150</span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          sub.gradeRank === 'Xuất sắc'
                            ? 'bg-blue-100 text-[#004b91]'
                            : sub.gradeRank === 'Giỏi'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sub.gradeRank === 'Khá'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {sub.gradeRank}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="text-[11px] text-slate-700 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {formatDuration(sub.durationSeconds)}
                      </div>
                      <div className="text-[10px] text-slate-400">{sub.submittedAt.split(' ')[0]}</div>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {sub.status === 'PENDING_ESSAY_REVIEW' ? (
                          <button
                            onClick={() => onOpenGrading(sub)}
                            className="px-3 py-1.5 rounded-xl bg-[#f27123] hover:bg-[#e0590c] text-white font-bold text-xs transition-colors flex items-center gap-1 shadow-xs"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Chấm Luận
                          </button>
                        ) : (
                          <button
                            onClick={() => onViewSubmissionDetail(sub)}
                            className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#004b91] font-bold text-xs transition-colors flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Xem Chi Tiết
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
