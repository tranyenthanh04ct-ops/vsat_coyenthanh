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
  Check
} from 'lucide-react';
import { ExamSubmission, Exam } from '../../types/vsat';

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
  const totalMcq = exam.questions.length;
  const correctMcq = submission.scores.correctMcqCount;
  const mcqScore = submission.scores.mcqScore;
  const essayScore = submission.scores.essayScore;
  const totalScore = submission.scores.totalScore;

  const handleShareResult = () => {
    const text = `Kết quả thi môn Ngữ văn (${exam.title}): Trắc nghiệm: ${mcqScore.toFixed(1)}/7.0đ.`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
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
          <span>{isCopied ? 'Đã sao chép!' : 'Chia sẻ kết quả'}</span>
        </button>
      </div>

      {/* Main Score & Status Showcase Card */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
            <Award className="w-3.5 h-3.5" /> Kết Quả Khảo Sát Môn Ngữ Văn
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
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-3xl text-center relative z-10 shrink-0 w-full md:w-auto min-w-[220px]">
          {isPendingEssay ? (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">
                Điểm Trắc Nghiệm (Biết Ngay)
              </span>
              <div className="text-3xl sm:text-4xl font-black text-amber-300">
                {mcqScore.toFixed(1)} <span className="text-sm font-normal text-white">/ 7.0đ</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-300 block">
                Đúng {correctMcq}/{totalMcq} câu Đọc hiểu
              </span>
            </div>
          ) : (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">
                Tổng Điểm Toàn Bài Thi
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white">
                {totalScore.toFixed(2)} <span className="text-sm font-normal text-blue-200">/ 10.0đ</span>
              </div>
              <span className="text-[11px] text-emerald-300 font-semibold block">
                Trắc nghiệm: {mcqScore.toFixed(1)}đ • Đoạn văn: {essayScore.toFixed(2)}đ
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
            <Feather className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <strong className="text-xs font-black text-orange-950 block">
              Phần Viết Đoạn Văn (3.0 Điểm): Đang Chờ Giáo Viên Chấm & Gửi Phản Hồi
            </strong>
            <p className="text-[11px] text-orange-800 leading-relaxed">
              Bạn đã hoàn thành bài viết đoạn văn ({submission.answers.wordCount || 0} từ). Giáo viên ({exam.createdBy}) sẽ trực tiếp chấm điểm theo Rubric 4 tiêu chí và gửi phản hồi chi tiết về bài làm của bạn sau.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-3xl space-y-3">
          <div className="flex items-center gap-2 text-emerald-950 font-black text-xs uppercase">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Lời Nhận Xét & Phản Hồi Từ Giáo Viên ({exam.createdBy}):</span>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-emerald-200 text-xs font-serif leading-relaxed text-slate-800 italic">
            "{submission.essayGrading.teacherFeedback || 'Bài làm đạt yêu cầu, diễn đạt mạch lạc.'}"
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('mcq_review')}
          className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'mcq_review'
              ? 'bg-[#1E3A8A] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>1. Lời Giải & Lý Thuyết Vận Dụng Trắc Nghiệm ({correctMcq}/{totalMcq} Đúng)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('essay_review')}
          className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'essay_review'
              ? 'bg-[#1E3A8A] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Feather className="w-4 h-4 text-[#EA580C]" />
          <span>2. Bài Làm Đoạn Văn 200 Chữ</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('passage')}
          className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'passage'
              ? 'bg-[#1E3A8A] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>3. Toàn Văn Ngữ Liệu Đọc Hiểu</span>
        </button>
      </div>

      {/* TAB 1: MCQ Review with Praise, Explanation & Applied Theory */}
      {activeTab === 'mcq_review' && (
        <div className="space-y-5">
          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl text-xs text-[#1E3A8A] flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              <strong>Hướng dẫn ôn tập:</strong> Mỗi câu hỏi đều đính kèm <strong>Lý thuyết vận dụng trọng tâm</strong>. Hãy đọc kĩ các lý thuyết này để củng cố nền tảng kiến thức Ngữ văn!
            </span>
          </div>

          <div className="space-y-4">
            {exam.questions.map((q, idx) => {
              const detail = submission.mcqDetails?.[q.id];
              const chosen = detail ? detail.chosenOption : submission.answers.mcqAnswers[q.id];
              const isCorrect = detail ? detail.isCorrect : chosen === q.correctOption;

              return (
                <div
                  key={q.id}
                  className={`p-6 rounded-3xl border transition-all space-y-4 bg-white ${
                    isCorrect ? 'border-emerald-200 shadow-2xs' : 'border-rose-200 shadow-2xs'
                  }`}
                >
                  {/* Question Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                        isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {idx + 1}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900 leading-snug">
                        {q.stem}
                      </h3>
                    </div>

                    {isCorrect ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-xs rounded-xl flex items-center gap-1 shrink-0 border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4" /> Chính Xác (+1.0đ)
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-rose-100 text-rose-800 font-black text-xs rounded-xl flex items-center gap-1 shrink-0 border border-rose-200">
                        <XCircle className="w-4 h-4" /> Chưa Đúng (0.0đ)
                      </span>
                    )}
                  </div>

                  {/* 4 Options Grid with Colors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map(opt => {
                      const isStudentChoice = chosen === opt.id;
                      const isCorrectChoice = q.correctOption === opt.id;

                      let style = 'bg-slate-50 border-slate-200 text-slate-700';
                      if (isCorrectChoice) {
                        style = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold';
                      } else if (isStudentChoice && !isCorrect) {
                        style = 'bg-rose-50 border-rose-300 text-rose-900 line-through';
                      }

                      return (
                        <div
                          key={opt.id}
                          className={`p-3 rounded-2xl border flex items-center gap-2.5 ${style}`}
                        >
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            isCorrectChoice ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
                          }`}>
                            {opt.id}
                          </span>
                          <span className="leading-snug">{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Feedback: Praise when correct OR Explanation when wrong */}
                  {isCorrect ? (
                    <div className="p-3.5 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Lời khen ngợi:</strong> {q.praiseMessage || 'Xuất sắc! Bạn đã nhận diện và trả lời rất chính xác câu hỏi này.'}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 bg-rose-50/70 rounded-2xl border border-rose-200 text-xs text-rose-950 flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div>
                          <strong>Giải thích đáp án:</strong> {q.explanation || `Phương án đúng là ${q.correctOption}.`}
                        </div>
                        <div className="text-slate-500 text-[11px]">
                          Phương án bạn chọn: <strong>{chosen || 'Chưa chọn'}</strong> • Đáp án chính xác: <strong className="text-emerald-700">{q.correctOption}</strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Highlighted Box: Lý Thuyết Vận Dụng Cần Nhớ (Key Theory for Improvement) */}
                  <div className="p-4 bg-gradient-to-r from-blue-50/80 to-indigo-50/60 rounded-2xl border border-blue-200/90 text-xs text-[#1E3A8A] space-y-1">
                    <div className="flex items-center gap-1.5 font-black uppercase text-[10px] text-blue-900">
                      <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A]" />
                      <span>Lý Thuyết Vận Dụng Cần Nhớ:</span>
                    </div>
                    <p className="leading-relaxed font-medium text-slate-800 text-xs">
                      {q.appliedTheory || 'Đọc hiểu sâu sắc cấu trúc ngôn ngữ và các biện pháp nghệ thuật trong văn bản.'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Essay Prompt & Submitted Text Review */}
      {activeTab === 'essay_review' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
          {/* Prompt */}
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl space-y-2">
            <span className="text-xs font-black uppercase text-orange-950 block">
              Phần II: Đề Bài Viết Đoạn Văn Nghị Luận (3.0 Điểm)
            </span>
            <p className="text-xs font-bold text-orange-900 leading-relaxed">
              {exam.essayPrompt.prompt}
            </p>
          </div>

          {/* Student's Essay Text */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Bài viết của bạn:</span>
              <span className="font-mono text-[#1E3A8A]">
                {submission.answers.wordCount || submission.answers.essayText.trim().split(/\s+/).filter(Boolean).length} từ
              </span>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-serif leading-relaxed text-slate-800 whitespace-pre-line">
              {submission.answers.essayText || (
                <span className="text-slate-400 italic">Bạn chưa nhập nội dung đoạn văn.</span>
              )}
            </div>
          </div>

          {/* Rubric Breakdown (if graded) */}
          {!isPendingEssay && submission.essayGrading.criteriaScores && (
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-black uppercase text-slate-800 block">
                Chi Tiết Điểm Đoạn Văn Theo Rubric:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {exam.essayPrompt.rubric.map(r => (
                  <div key={r.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                    <span className="font-medium text-slate-700">{r.criteriaName}</span>
                    <strong className="text-emerald-700 font-mono">
                      {(submission.essayGrading.criteriaScores[r.id] ?? r.maxScore).toFixed(2)} / {r.maxScore}đ
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Full Reading Passage */}
      {activeTab === 'passage' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3 space-y-1">
            <h2 className="text-base font-black text-slate-900">
              {exam.readingPassage.title}
            </h2>
            <div className="text-xs text-slate-500">
              Tác giả: <strong>{exam.readingPassage.author}</strong> • Thể loại: <strong className="text-amber-800">{exam.readingPassage.genre}</strong>
            </div>
          </div>

          <div className="text-xs font-serif leading-relaxed text-slate-800 whitespace-pre-line p-4 bg-slate-50 rounded-2xl border border-slate-200">
            {exam.readingPassage.content}
          </div>

          {exam.readingPassage.source && (
            <div className="text-xs text-right italic text-slate-500">
              Nguồn: {exam.readingPassage.source}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
