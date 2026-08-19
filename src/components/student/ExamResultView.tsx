import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Award, 
  BookOpen, 
  Sparkles, 
  ArrowLeft, 
  Feather, 
  FileText, 
  MessageSquare, 
  Clock, 
  Lightbulb, 
  AlertCircle,
  Share2,
  Check,
  X,
  Shuffle,
  Table,
  HelpCircle,
  Calculator
} from 'lucide-react';
import { ExamSubmission, Exam, QuestionGradingDetail } from '../../types/vsat';

interface ExamResultViewProps {
  submission: ExamSubmission;
  exam: Exam;
  onBackToCatalog: () => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  submission,
  exam,
  onBackToCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<'mcq_review' | 'essay_review' | 'passage'>('mcq_review');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const isPendingEssay = submission.essayGrading.status === 'PENDING_TEACHER_REVIEW';
  const autoScore = submission.scores.autoGradedScore ?? submission.scores.mcqScore ?? 0;
  const essayScore = submission.scores.essayScore ?? 0;
  const totalScore = submission.scores.totalScore ?? (autoScore + essayScore);
  const maxTotalScore = submission.scores.maxTotalScore ?? 150.0;
  const maxAutoScore = submission.scores.maxAutoGradedScore ?? 120.0;
  const maxEssayScore = submission.scores.maxEssayScore ?? 30.0;

  const handleShareResult = () => {
    const text = `Kết quả thi V-SAT Môn Ngữ văn (${exam.title}): Trắc nghiệm: ${autoScore.toFixed(1)}/120đ, Tổng: ${totalScore.toFixed(1)}/150đ.`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToCatalog}
          className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 shadow-2xs transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-[#1E3A8A]" />
          <span>Về Danh Sách Đề Thi</span>
        </button>

        <button
          onClick={handleShareResult}
          className="px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-2xl text-xs font-bold text-[#1E3A8A] transition-all flex items-center gap-1.5 cursor-pointer"
        >
          {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          <span>{isCopied ? 'Đã sao chép kết quả!' : 'Chia sẻ kết quả'}</span>
        </button>
      </div>

      {/* Main Score & Status Card */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
            <Award className="w-3.5 h-3.5" /> Kết Quả Khảo Thí V-SAT Môn Ngữ Văn (Thang 150 Điểm)
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white line-clamp-1">
            {exam.title}
          </h1>
          <p className="text-xs text-blue-100 flex items-center gap-3 flex-wrap">
            <span>Thí sinh: <strong>{submission.studentName}</strong> ({submission.studentCode})</span>
            <span>• Lớp: {submission.className}</span>
            <span>• Nộp lúc: {submission.submittedAt}</span>
          </p>
        </div>

        {/* Score Display Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl text-center relative z-10 shrink-0 w-full md:w-auto min-w-[240px]">
          {isPendingEssay ? (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">
                Điểm Trắc Nghiệm (Biết Ngay)
              </span>
              <div className="text-3xl sm:text-4xl font-black text-amber-300">
                {autoScore.toFixed(1)} <span className="text-sm font-normal text-white">/ {maxAutoScore}đ</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-300 block">
                Đúng {submission.scores.correctMcqCount || 0}/{submission.scores.totalMcqQuestions || exam.questions.length} câu trắc nghiệm
              </span>
            </div>
          ) : (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">
                Tổng Điểm Thô Toàn Bài Thi
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white">
                {totalScore.toFixed(1)} <span className="text-sm font-normal text-blue-200">/ {maxTotalScore}đ</span>
              </div>
              <span className="text-[11px] text-emerald-300 font-semibold block">
                Trắc nghiệm: {autoScore.toFixed(1)}đ • Viết luận: {essayScore.toFixed(1)}đ
              </span>
            </div>
          )}
        </div>

        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Essay Status Notice Banner */}
      {isPendingEssay ? (
        <div className="p-4 bg-orange-50 border border-orange-200 rounded-3xl flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#EA580C] text-white flex items-center justify-center shrink-0 shadow-sm">
            <Clock className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-xs text-orange-950">
            <h4 className="font-black text-sm text-[#EA580C]">
              Bài Viết Luận (Dạng 4 - 30.0đ) Đang Chờ Giáo Viên Chấm Điểm
            </h4>
            <p className="text-slate-600">
              Phần trắc nghiệm (Đúng/Sai, Ghép hợp, MCQs nhóm) đã được hệ thống tự động chấm điểm và công bố ngay. Giáo viên môn Ngữ văn sẽ trực tiếp chấm bài viết luận theo Rubric 4 tiêu chuẩn và gửi nhận xét sớm nhất.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-3xl flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-xs text-emerald-950">
            <h4 className="font-black text-sm text-emerald-800">
              Giáo Viên Đã Hoàn Tất Chấm Bài Viết Luận ({essayScore.toFixed(1)} / {maxEssayScore} Điểm)
            </h4>
            <p className="text-slate-600">
              {submission.essayGrading.teacherFeedback || 'Đã gửi phản hồi sư phạm chi tiết.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 gap-2">
        <button
          onClick={() => setActiveTab('mcq_review')}
          className={`pb-3 px-4 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'mcq_review'
              ? 'border-[#1E3A8A] text-[#1E3A8A]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Chi Tiết Câu Trắc Nghiệm & Phản Hồi Sư Phạm</span>
        </button>

        <button
          onClick={() => setActiveTab('essay_review')}
          className={`pb-3 px-4 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'essay_review'
              ? 'border-[#EA580C] text-[#EA580C]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Feather className="w-4 h-4" />
          <span>Bài Viết Luận (Dạng 4: 30đ)</span>
        </button>

        <button
          onClick={() => setActiveTab('passage')}
          className={`pb-3 px-4 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
            activeTab === 'passage'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Ngữ Liệu Đọc Hiểu Gốc</span>
        </button>
      </div>

      {/* TAB 1: MCQ REVIEW WITH PEDAGOGICAL FEEDBACK */}
      {activeTab === 'mcq_review' && (
        <div className="space-y-6">
          {exam.questions.map((q, idx) => {
            const detail: QuestionGradingDetail | undefined = 
              submission.questionDetails?.[q.id] || submission.mcqDetails?.[q.id];

            const isCorrect = detail?.isCorrect ?? false;
            const pointsEarned = detail?.pointsEarned ?? 0;
            const maxPoints = detail?.maxPoints ?? (q.points || 6.0);

            return (
              <div
                key={q.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4"
              >
                {/* Header with Score */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-blue-100 text-[#1E3A8A] font-black text-xs flex items-center justify-center">
                      C{idx + 1}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {q.type === 'TRUE_FALSE' && 'Dạng 1: Đúng / Sai'}
                      {q.type === 'MATCHING' && 'Dạng 2: Ghép Hợp'}
                      {q.type === 'MCQ_GROUP' && 'Dạng 3: 4 Lựa Chọn (MCQ)'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black font-mono border ${
                      pointsEarned === maxPoints
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : pointsEarned > 0
                        ? 'bg-amber-50 text-amber-700 border-amber-300'
                        : 'bg-rose-50 text-rose-700 border-rose-300'
                    }`}>
                      + {pointsEarned.toFixed(1)} / {maxPoints.toFixed(1)} Điểm
                    </span>
                  </div>
                </div>

                {/* Question Stem */}
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                  {q.stem}
                </p>

                {/* DẠNG 1: HIỂN THỊ ĐỐI CHIẾU ĐÚNG / SAI */}
                {q.type === 'TRUE_FALSE' && detail?.trueFalseResults && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <th className="p-3 w-12 text-center">Ý</th>
                          <th className="p-3">Mệnh Đề Nhận Định</th>
                          <th className="p-3 text-center">Bạn Chọn</th>
                          <th className="p-3 text-center">Đáp Án</th>
                          <th className="p-3 text-center w-20">Kết Quả</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {detail.trueFalseResults.map(item => (
                          <tr key={item.subId} className={item.isCorrect ? 'bg-emerald-50/30' : 'bg-rose-50/30'}>
                            <td className="p-3 font-bold text-[#1E3A8A] text-center font-mono">
                              {item.subId})
                            </td>
                            <td className="p-3 text-slate-800 font-medium">{item.statement}</td>
                            <td className="p-3 text-center font-bold">
                              {item.studentAnswer === undefined ? (
                                <span className="text-slate-400">Chưa chọn</span>
                              ) : item.studentAnswer ? (
                                <span className="text-emerald-700">Đúng</span>
                              ) : (
                                <span className="text-rose-700">Sai</span>
                              )}
                            </td>
                            <td className="p-3 text-center font-bold text-[#1E3A8A]">
                              {item.correctValue ? 'Đúng' : 'Sai'}
                            </td>
                            <td className="p-3 text-center">
                              {item.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-600 inline" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* DẠNG 2: HIỂN THỊ ĐỐI CHIẾU GHÉP HỢP */}
                {q.type === 'MATCHING' && detail?.matchingResults && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <th className="p-3">Mục Cột I</th>
                          <th className="p-3 text-center">Bạn Ghép Với</th>
                          <th className="p-3 text-center">Đáp Án Đúng</th>
                          <th className="p-3 text-center w-20">Kết Quả</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {detail.matchingResults.map(match => (
                          <tr key={match.leftId} className={match.isCorrect ? 'bg-emerald-50/30' : 'bg-rose-50/30'}>
                            <td className="p-3 font-medium text-slate-800">
                              <strong className="text-[#1E3A8A]">[{match.leftId}]</strong> {match.leftText}
                            </td>
                            <td className="p-3 text-center font-bold">
                              {match.studentRightId || <span className="text-slate-400">Chưa ghép</span>}
                            </td>
                            <td className="p-3 text-center font-bold text-[#1E3A8A]">
                              {match.correctRightId}
                            </td>
                            <td className="p-3 text-center">
                              {match.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-600 inline" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* DẠNG 3: HIỂN THỊ 4 LỰA CHỌN */}
                {q.type === 'MCQ_GROUP' && q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map(opt => {
                      const isStudent = detail?.chosenOption === opt.id;
                      const isAnswer = q.correctOption === opt.id;

                      let style = 'bg-white border-slate-200 text-slate-700';
                      if (isAnswer) {
                        style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold ring-1 ring-emerald-400';
                      } else if (isStudent && !isAnswer) {
                        style = 'bg-rose-50 border-rose-300 text-rose-950 font-bold ring-1 ring-rose-400';
                      }

                      return (
                        <div key={opt.id} className={`p-3 rounded-2xl border flex items-start gap-2.5 ${style}`}>
                          <span className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center font-bold shrink-0">
                            {opt.id}
                          </span>
                          <span className="mt-0.5">{opt.text}</span>
                          {isAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />}
                          {isStudent && !isAnswer && <XCircle className="w-4 h-4 text-rose-600 ml-auto shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ========================================================= */}
                {/* PEDAGOGICAL FEEDBACK: PRAISE, EXPLANATION & APPLIED THEORY */}
                {/* ========================================================= */}
                <div className="space-y-2 pt-2">
                  {/* Praise Message */}
                  {detail?.praiseMessage && isCorrect && (
                    <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs font-bold text-emerald-900 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{detail.praiseMessage}</span>
                    </div>
                  )}

                  {/* Explanation */}
                  {q.explanation && (
                    <div className="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200/80 text-xs text-slate-800 space-y-1">
                      <strong className="text-[#1E3A8A] flex items-center gap-1.5 font-bold">
                        <Lightbulb className="w-4 h-4" /> Lời giải thích chi tiết:
                      </strong>
                      <p className="leading-relaxed pl-5">{q.explanation}</p>
                    </div>
                  )}

                  {/* Applied Theory */}
                  {q.appliedTheory && (
                    <div className="p-3.5 bg-amber-50/70 rounded-2xl border border-amber-200/80 text-xs text-amber-950 space-y-1">
                      <strong className="text-amber-800 flex items-center gap-1.5 font-bold">
                        <BookOpen className="w-4 h-4" /> Lý thuyết vận dụng / Kiến thức trọng tâm:
                      </strong>
                      <p className="leading-relaxed pl-5">{q.appliedTheory}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: ESSAY REVIEW */}
      {activeTab === 'essay_review' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Feather className="w-5 h-5 text-[#EA580C]" />
                <h3 className="text-sm font-black text-slate-900">
                  Dạng 4: Viết Luận Môn Ngữ Văn (30.0 Điểm)
                </h3>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-black font-mono border ${
                isPendingEssay
                  ? 'bg-amber-50 text-amber-700 border-amber-300'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-300'
              }`}>
                {isPendingEssay ? 'Chờ Giáo Viên Chấm' : `${essayScore.toFixed(1)} / 30.0 Điểm`}
              </span>
            </div>

            {/* Prompt */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Đề bài:</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                {exam.essayPrompt.prompt}
              </p>
            </div>

            {/* Student's Essay Text */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600 font-bold">
                <span>Bài làm của bạn:</span>
                <span>Dung lượng: {submission.answers.wordCount || 0} từ</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed font-serif whitespace-pre-line">
                {submission.answers.essayText || '(Chưa có nội dung bài làm)'}
              </div>
            </div>

            {/* Teacher Feedback if Graded */}
            {!isPendingEssay && submission.essayGrading.teacherFeedback && (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                <h4 className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-emerald-700" />
                  Nhận Xét Sư Phạm & Điểm Chi Tiết Từ Giáo Viên ({submission.essayGrading.gradedBy || 'Giáo viên'}):
                </h4>
                <p className="text-xs text-slate-800 leading-relaxed pl-5 font-medium">
                  "{submission.essayGrading.teacherFeedback}"
                </p>

                {submission.essayGrading.criteriaScores && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-emerald-200/80 text-xs">
                    <div className="p-2 bg-white rounded-xl border border-emerald-200 flex justify-between">
                      <span>1. Cấu trúc bài văn (5đ):</span>
                      <strong className="text-emerald-700">{submission.essayGrading.criteriaScores.c1 ?? 5.0}đ</strong>
                    </div>
                    <div className="p-2 bg-white rounded-xl border border-emerald-200 flex justify-between">
                      <span>2. Xác định vấn đề (5đ):</span>
                      <strong className="text-emerald-700">{submission.essayGrading.criteriaScores.c2 ?? 5.0}đ</strong>
                    </div>
                    <div className="p-2 bg-white rounded-xl border border-emerald-200 flex justify-between">
                      <span>3. Luận điểm & Dẫn chứng (12.5đ):</span>
                      <strong className="text-emerald-700">{submission.essayGrading.criteriaScores.c3 ?? 11.5}đ</strong>
                    </div>
                    <div className="p-2 bg-white rounded-xl border border-emerald-200 flex justify-between">
                      <span>4. Chính tả & Sáng tạo (7.5đ):</span>
                      <strong className="text-emerald-700">{submission.essayGrading.criteriaScores.c4 ?? 7.0}đ</strong>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: READING PASSAGE */}
      {activeTab === 'passage' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
            <h3 className="text-sm font-black text-slate-900">
              {exam.readingPassage.title || 'Văn bản Đọc hiểu'}
            </h3>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed font-serif whitespace-pre-line">
            {exam.readingPassage.content}
          </div>
        </div>
      )}
    </div>
  );
};
