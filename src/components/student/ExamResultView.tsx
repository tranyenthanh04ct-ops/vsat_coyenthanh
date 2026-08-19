import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ArrowLeft, 
  RotateCcw, 
  HelpCircle, 
  Sparkles, 
  Layers, 
  FileText, 
  Printer, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { ExamSubmission, Exam, TrueFalseQuestion, MatchingQuestion, GroupedMcqQuestion, ShortOrEssayQuestion } from '../../types/vsat';

interface ExamResultViewProps {
  submission: ExamSubmission;
  exam: Exam;
  onRetakeExam: () => void;
  onBackToCatalog: () => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  submission,
  exam,
  onRetakeExam,
  onBackToCatalog,
}) => {
  const [filterMode, setFilterMode] = useState<'ALL' | 'CORRECT' | 'INCORRECT'>('ALL');

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;
  };

  const isPassed = submission.scores.totalScore >= 90;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Top Banner / Summary Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#004b91] via-[#0f52ba] to-[#f27123] p-8 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Kết Quả Đánh Giá Năng Lực V-SAT FPT
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">{submission.examTitle}</h1>
            <p className="text-blue-100 text-xs sm:text-sm">
              Thí sinh: <strong className="text-white">{submission.studentName}</strong> ({submission.studentCode}) • Ngày thi: {submission.submittedAt}
            </p>
          </div>

          {/* Big Score Box */}
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex flex-col items-center justify-center min-w-[200px] shadow-lg">
            <span className="text-xs uppercase font-bold text-blue-200 tracking-wider">Tổng Điểm V-SAT</span>
            <div className="text-4xl sm:text-5xl font-black text-amber-300 tracking-tight my-1">
              {submission.scores.totalScore}
            </div>
            <span className="text-xs text-blue-100 font-bold">/ 150 Điểm</span>
            <div className="mt-3 inline-block px-3 py-1 rounded-full bg-white text-[#004b91] font-extrabold text-xs shadow-xs">
              Xếp loại: {submission.gradeRank}
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 4 Part Scores Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Part 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Phần I (Đúng/Sai)</span>
            <span className="w-2 h-2 rounded-full bg-[#004b91]" />
          </div>
          <div className="text-2xl font-black text-[#004b91]">
            {submission.scores.part1Score}{' '}
            <span className="text-xs font-semibold text-slate-400">/ 54</span>
          </div>
          <p className="text-[11px] text-slate-400">9 câu • Barem 1-2-3-6</p>
        </div>

        {/* Part 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Phần II (Ghép Hợp)</span>
            <span className="w-2 h-2 rounded-full bg-[#f27123]" />
          </div>
          <div className="text-2xl font-black text-[#f27123]">
            {submission.scores.part2Score}{' '}
            <span className="text-xs font-semibold text-slate-400">/ 30</span>
          </div>
          <p className="text-[11px] text-slate-400">5 câu • 1.5đ / cặp ghép</p>
        </div>

        {/* Part 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Phần III (MCQ Nhóm)</span>
            <span className="w-2 h-2 rounded-full bg-[#00a04b]" />
          </div>
          <div className="text-2xl font-black text-[#00a04b]">
            {submission.scores.part3Score}{' '}
            <span className="text-xs font-semibold text-slate-400">/ 36</span>
          </div>
          <p className="text-[11px] text-slate-400">6 câu • 6đ / câu</p>
        </div>

        {/* Part 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Phần IV (Ngắn/Luận)</span>
            <span className="w-2 h-2 rounded-full bg-purple-600" />
          </div>
          <div className="text-2xl font-black text-purple-700">
            {submission.scores.part4Score}{' '}
            <span className="text-xs font-semibold text-slate-400">/ 30</span>
          </div>
          <p className="text-[11px] text-slate-400">Câu 21 • 30đ tối đa</p>
        </div>
      </div>

      {/* Meta Bar & Actions */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-slate-400" />
            Thời gian làm: <strong>{formatDuration(submission.durationSeconds)}</strong>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Award className="w-4 h-4 text-amber-500" />
            Chuẩn Đạt V-SAT FPT (≥90đ):{' '}
            <strong className={isPassed ? 'text-emerald-600' : 'text-red-500'}>
              {isPassed ? 'ĐẠT CHUẨN' : 'CHƯA ĐẠT'}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onBackToCatalog}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Ngân Hàng Đề
          </button>
          <button
            onClick={onRetakeExam}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#f27123] hover:bg-[#e0590c] text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm Lại Đề Này
          </button>
        </div>
      </div>

      {/* Teacher Feedback Note if available */}
      {submission.teacherFeedback && (
        <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl space-y-1.5">
          <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
            👨‍🏫 Nhận xét của Giảng viên khảo thí:
          </span>
          <p className="text-xs text-amber-800 leading-relaxed italic">
            "{submission.teacherFeedback}"
          </p>
        </div>
      )}

      {/* Detailed Per-Question Solutions */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#004b91]" />
              Chi Tiết Lời Giải & Đáp Án 21 Câu
            </h2>
            <p className="text-xs text-slate-500">Đối chiếu bài làm của thí sinh và đáp án chính thức</p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs font-bold">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1 rounded-lg transition-all ${
                filterMode === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Tất cả (21 câu)
            </button>
          </div>
        </div>

        {/* 21 Question Solutions */}
        <div className="space-y-6">
          {exam.questions.map((q) => {
            const detail = submission.details?.[q.id];

            return (
              <div
                key={q.id}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#004b91] text-white font-bold text-xs flex items-center justify-center">
                      {q.questionNumber}
                    </span>
                    <span className="font-bold text-xs text-slate-800">
                      Câu {q.questionNumber} ({q.type})
                    </span>
                  </div>
                  {detail && (
                    <span className="text-xs font-bold text-[#004b91] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                      Đạt {detail.earnedPoints} / {detail.maxPoints} Điểm
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200/80">
                  {q.stem}
                </div>

                {/* 1. Part 1 solutions */}
                {q.type === 'TRUE_FALSE' && (
                  <div className="space-y-2">
                    {(q as TrueFalseQuestion).items.map((it) => {
                      const studentVal = submission.answers.part1?.[q.id]?.[it.id];
                      const isCorrect = studentVal === it.correctAnswer;

                      return (
                        <div
                          key={it.id}
                          className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-start gap-2 flex-1">
                            <span className="font-mono font-bold text-[#004b91]">({it.label})</span>
                            <span className="text-slate-700">{it.text}</span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-slate-500">
                              Bạn chọn:{' '}
                              <strong className={isCorrect ? 'text-emerald-600' : 'text-red-500'}>
                                {studentVal === true ? 'Đúng' : studentVal === false ? 'Sai' : '(Chưa chọn)'}
                              </strong>
                            </span>
                            <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                              Đáp án: {it.correctAnswer ? 'Đúng' : 'Sai'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 2. Part 2 matching solutions */}
                {q.type === 'MATCHING' && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                    <span className="font-bold text-slate-800 block">Cặp ghép nối chuẩn:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(q as MatchingQuestion).leftItems.map((lItem) => {
                        const correctRId = (q as MatchingQuestion).correctMatches[lItem.id];
                        const rOpt = (q as MatchingQuestion).rightOptions.find((r) => r.id === correctRId);
                        const studentRId = submission.answers.part2?.[q.id]?.[lItem.id];
                        const studentOpt = (q as MatchingQuestion).rightOptions.find((r) => r.id === studentRId);
                        const isMatchCorrect = studentRId === correctRId;

                        return (
                          <div key={lItem.id} className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <div className="font-bold text-slate-700">Vế [{lItem.label}]</div>
                            <div className="text-[11px] text-slate-500">
                              Bạn ghép:{' '}
                              <strong className={isMatchCorrect ? 'text-emerald-600' : 'text-red-500'}>
                                {studentOpt?.label || '(Trống)'}
                              </strong>
                            </div>
                            <div className="text-[11px] font-bold text-[#004b91]">
                              Đáp án: [{rOpt?.label}]
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Part 3 MCQ solutions */}
                {q.type === 'GROUPED_MCQ' && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span>
                        Bạn chọn:{' '}
                        <strong
                          className={
                            submission.answers.part3?.[q.id] === (q as GroupedMcqQuestion).correctOptionId
                              ? 'text-emerald-600'
                              : 'text-red-500'
                          }
                        >
                          Phương án {submission.answers.part3?.[q.id] || '(Chưa chọn)'}
                        </strong>
                      </span>
                      <span className="font-bold text-[#004b91] bg-blue-50 px-2 py-0.5 rounded-md">
                        Đáp án đúng: Phương án {(q as GroupedMcqQuestion).correctOptionId}
                      </span>
                    </div>
                  </div>
                )}

                {/* 4. Part 4 solutions */}
                {(q.type === 'SHORT_ANSWER' || q.type === 'ESSAY') && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                    {(q as ShortOrEssayQuestion).shortAnswerItems ? (
                      <div className="space-y-1.5">
                        {(q as ShortOrEssayQuestion).shortAnswerItems?.map((it) => (
                          <div key={it.id} className="flex items-center justify-between border-b border-slate-100 pb-1">
                            <span className="text-slate-700">21.{it.subNumber}:</span>
                            <div className="flex items-center gap-3">
                              <span className="text-slate-600">
                                Bạn điền: <strong>{submission.answers.part4?.[it.id] || '(Trống)'}</strong>
                              </span>
                              <span className="font-bold text-purple-700">
                                Đáp án mẫu: {it.sampleAnswer}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div>
                        <span className="font-bold text-slate-700 block mb-1">Bài luận của bạn:</span>
                        <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-lg">
                          {submission.answers.part4?.['e_q21_essay'] || '(Chưa làm bài luận)'}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
