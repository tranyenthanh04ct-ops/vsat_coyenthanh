import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  Layers, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle, 
  FileText, 
  Maximize2, 
  Minimize2, 
  Sparkles,
  BookOpen,
  Check
} from 'lucide-react';
import { 
  Exam, 
  UserProfile, 
  StudentAnswers, 
  TrueFalseQuestion, 
  MatchingQuestion, 
  GroupedMcqQuestion, 
  ShortOrEssayQuestion,
  ExamSubmission
} from '../../types/vsat';
import { gradeExamSubmission } from '../../utils/scoring';

interface ExamTakingRoomProps {
  exam: Exam;
  currentUser: UserProfile;
  onExit: () => void;
  onSubmitExam: (submission: ExamSubmission) => void;
}

export const ExamTakingRoom: React.FC<ExamTakingRoomProps> = ({
  exam,
  currentUser,
  onExit,
  onSubmitExam,
}) => {
  // State for exam taking
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(exam.durationMinutes * 60);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);

  // Student answers structured by 4 parts
  const [answers, setAnswers] = useState<StudentAnswers>({
    part1: {},
    part2: {},
    part3: {},
    part4: {},
  });

  // Countdown timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleAutoSubmit = () => {
    handleSubmitFinal();
  };

  // Format timer
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const toggleFlag = (qId: string) => {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) {
        next.delete(qId);
      } else {
        next.add(qId);
      }
      return next;
    });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Helper to answer Part 1 (True/False)
  const handleSelectTrueFalse = (questionId: string, subItemId: string, value: boolean) => {
    setAnswers((prev) => ({
      ...prev,
      part1: {
        ...prev.part1,
        [questionId]: {
          ...(prev.part1[questionId] || {}),
          [subItemId]: value,
        },
      },
    }));
  };

  // Helper to answer Part 2 (Matching)
  const handleSelectMatching = (questionId: string, leftId: string, rightId: string) => {
    setAnswers((prev) => ({
      ...prev,
      part2: {
        ...prev.part2,
        [questionId]: {
          ...(prev.part2[questionId] || {}),
          [leftId]: rightId,
        },
      },
    }));
  };

  // Helper to answer Part 3 (Grouped MCQ)
  const handleSelectMcq = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      part3: {
        ...prev.part3,
        [questionId]: optionId,
      },
    }));
  };

  // Helper to answer Part 4 (Short answer or Essay)
  const handleSelectShortAnswer = (subItemId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      part4: {
        ...prev.part4,
        [subItemId]: value,
      },
    }));
  };

  // Check if question is answered
  const isQuestionAnswered = (qIndex: number): boolean => {
    const q = exam.questions[qIndex];
    if (!q) return false;

    if (q.type === 'TRUE_FALSE') {
      const qAns = answers.part1[q.id];
      if (!qAns) return false;
      const tfQ = q as TrueFalseQuestion;
      return Object.keys(qAns).length === tfQ.items.length;
    }
    if (q.type === 'MATCHING') {
      const qAns = answers.part2[q.id];
      if (!qAns) return false;
      const mQ = q as MatchingQuestion;
      return Object.keys(qAns).length === mQ.leftItems.length;
    }
    if (q.type === 'GROUPED_MCQ') {
      return Boolean(answers.part3[q.id]);
    }
    if (q.type === 'SHORT_ANSWER' || q.type === 'ESSAY') {
      const part4Ans = answers.part4;
      if (!part4Ans) return false;
      const sQ = q as ShortOrEssayQuestion;
      if (sQ.shortAnswerItems) {
        return sQ.shortAnswerItems.some((it) => Boolean(part4Ans[it.id]?.trim()));
      }
      return Boolean(part4Ans['e_q21_essay']?.trim());
    }
    return false;
  };

  // Count answered questions
  const answeredCount = exam.questions.filter((_, idx) => isQuestionAnswered(idx)).length;

  const currentQ = exam.questions[currentQuestionIdx];

  // Submission handler
  const handleSubmitFinal = () => {
    const durationSpent = exam.durationMinutes * 60 - timeLeftSeconds;
    const startedAt = new Date(Date.now() - durationSpent * 1000).toLocaleString('vi-VN');
    const submittedAt = new Date().toLocaleString('vi-VN');

    const submission = gradeExamSubmission(
      exam,
      answers,
      {
        studentId: currentUser.id,
        studentName: currentUser.name,
        studentCode: currentUser.code,
        className: currentUser.className || '',
        studentAvatar: currentUser.avatar,
      },
      startedAt,
      submittedAt,
      durationSpent,
      Array.from(flaggedQuestions)
    );

    onSubmitExam(submission);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col select-none font-sans text-slate-800">
      {/* Top Examination Navigation Bar */}
      <header className="bg-[#004b91] text-white px-4 sm:px-6 py-3 shadow-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-black text-white text-base">
            F
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-sm sm:text-base leading-tight truncate max-w-xs sm:max-w-md">
                {exam.title}
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500 text-white">
                {exam.subject}
              </span>
            </div>
            <p className="text-[11px] text-blue-200">
              Thí sinh: <strong className="text-white">{currentUser.name}</strong> ({currentUser.code})
            </p>
          </div>
        </div>

        {/* Center: Countdown Timer */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm sm:text-base shadow-inner transition-colors ${
              timeLeftSeconds <= 300
                ? 'bg-red-600 text-white animate-pulse'
                : 'bg-black/30 text-amber-300 border border-white/10'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="hidden sm:flex p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Toàn màn hình"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setShowSubmitConfirm(true)}
            className="px-4 py-2 rounded-xl bg-[#f27123] hover:bg-[#e0590c] text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            Nộp Bài
          </button>
        </div>
      </header>

      {/* Main Examination Arena */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left / Main: Current Question View (3 columns) */}
        <div className="lg:col-span-3 space-y-4">
          {currentQ && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm min-h-[540px] flex flex-col justify-between">
              {/* Question Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#004b91] to-[#f27123] text-white font-extrabold text-base flex items-center justify-center shadow-xs">
                      {currentQ.questionNumber}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {currentQ.questionNumber <= 9
                          ? 'Phần I: Câu hỏi Đúng / Sai'
                          : currentQ.questionNumber <= 14
                          ? 'Phần II: Ghép hợp (Matching)'
                          : currentQ.questionNumber <= 20
                          ? 'Phần III: MCQ theo Nhóm Ngữ liệu'
                          : 'Phần IV: Trả lời ngắn / Viết luận'}
                      </span>
                      <span className="text-xs font-bold text-[#004b91]">
                        Câu {currentQ.questionNumber} / 21 ({currentQ.totalPoints} Điểm)
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleFlag(currentQ.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      flaggedQuestions.has(currentQ.id)
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    <Flag
                      className={`w-3.5 h-3.5 ${
                        flaggedQuestions.has(currentQ.id) ? 'fill-amber-500 text-amber-600' : ''
                      }`}
                    />
                    {flaggedQuestions.has(currentQ.id) ? 'Đã gắn cờ xem lại' : 'Gắn cờ'}
                  </button>
                </div>

                {/* 1. PART 1: TRUE / FALSE VIEW */}
                {currentQ.type === 'TRUE_FALSE' && (
                  <div className="space-y-5 pt-1">
                    <div className="text-sm font-semibold text-slate-800 leading-relaxed bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80">
                      {currentQ.stem}
                    </div>

                    <div className="space-y-3">
                      {(currentQ as TrueFalseQuestion).items.map((item) => {
                        const selectedVal = answers.part1[currentQ.id]?.[item.id];
                        return (
                          <div
                            key={item.id}
                            className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
                          >
                            <div className="flex items-start gap-3 flex-1">
                              <span className="w-6 h-6 rounded-lg bg-blue-100 text-[#004b91] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                {item.label}
                              </span>
                              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                                {item.text}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                              <button
                                type="button"
                                onClick={() => handleSelectTrueFalse(currentQ.id, item.id, true)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                                  selectedVal === true
                                    ? 'bg-[#00a04b] text-white shadow-sm ring-2 ring-[#00a04b]/30'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                }`}
                              >
                                {selectedVal === true && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                Đúng
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectTrueFalse(currentQ.id, item.id, false)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                                  selectedVal === false
                                    ? 'bg-[#e53e3e] text-white shadow-sm ring-2 ring-red-500/30'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                }`}
                              >
                                {selectedVal === false && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                Sai
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. PART 2: MATCHING VIEW */}
                {currentQ.type === 'MATCHING' && (
                  <div className="space-y-5 pt-1">
                    <div className="text-sm font-semibold text-slate-800 leading-relaxed bg-slate-50/70 p-4 rounded-2xl border border-slate-200/80">
                      {currentQ.stem}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left items */}
                      <div className="space-y-2.5">
                        <span className="text-xs font-bold text-[#004b91] uppercase tracking-wider block">
                          Cột 1 (Khái niệm / Biểu thức):
                        </span>
                        {(currentQ as MatchingQuestion).leftItems.map((leftItem) => (
                          <div
                            key={leftItem.id}
                            className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 flex items-start gap-2.5"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#004b91] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                              {leftItem.label}
                            </span>
                            <span className="text-xs font-semibold text-slate-800 leading-relaxed">
                              {leftItem.text}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Right options */}
                      <div className="space-y-2.5">
                        <span className="text-xs font-bold text-[#f27123] uppercase tracking-wider block">
                          Cột 2 (Định nghĩa / Kết quả):
                        </span>
                        {(currentQ as MatchingQuestion).rightOptions.map((rightOpt) => (
                          <div
                            key={rightOpt.id}
                            className="p-3.5 rounded-xl border border-orange-200 bg-orange-50/40 flex items-start gap-2.5"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#f27123] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                              {rightOpt.label}
                            </span>
                            <span className="text-xs font-semibold text-slate-800 leading-relaxed">
                              {rightOpt.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Pairing Matrix */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                      <span className="text-xs font-bold text-slate-800 block">
                        Chọn cặp ghép nối tương ứng cho từng vế:
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {(currentQ as MatchingQuestion).leftItems.map((leftItem) => {
                          const currentMatch = answers.part2[currentQ.id]?.[leftItem.id] || '';
                          return (
                            <div key={leftItem.id} className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs space-y-1.5">
                              <span className="text-xs font-bold text-slate-700 block">
                                Vế [{leftItem.label}] ghép với:
                              </span>
                              <select
                                value={currentMatch}
                                onChange={(e) => handleSelectMatching(currentQ.id, leftItem.id, e.target.value)}
                                className={`w-full p-2 rounded-lg border text-xs font-bold focus:outline-hidden transition-all ${
                                  currentMatch
                                    ? 'border-orange-500 bg-orange-50 text-[#f27123]'
                                    : 'border-slate-300 bg-slate-50 text-slate-500'
                                }`}
                              >
                                <option value="">-- Chọn --</option>
                                {(currentQ as MatchingQuestion).rightOptions.map((opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    Phương án [{opt.label}]
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. PART 3: GROUPED MCQ VIEW */}
                {currentQ.type === 'GROUPED_MCQ' && (
                  <div className="space-y-5 pt-1">
                    {/* Context Box */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#00a04b]">
                        <BookOpen className="w-4 h-4" />
                        {(currentQ as GroupedMcqQuestion).groupTitle}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif bg-white p-3.5 rounded-xl border border-slate-200/80">
                        {(currentQ as GroupedMcqQuestion).groupContext}
                      </p>
                    </div>

                    {/* Question stem */}
                    <div className="text-sm font-bold text-slate-900 leading-relaxed">
                      {currentQ.stem}
                    </div>

                    {/* 4 Choices */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(currentQ as GroupedMcqQuestion).options.map((opt) => {
                        const isSelected = answers.part3[currentQ.id] === opt.id;
                        return (
                          <div
                            key={opt.id}
                            onClick={() => handleSelectMcq(currentQ.id, opt.id)}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                              isSelected
                                ? 'bg-blue-50/70 border-[#004b91] shadow-sm ring-2 ring-[#004b91]/20'
                                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-xl font-mono font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'bg-[#004b91] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {opt.label}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed pt-0.5">
                              {opt.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4. PART 4: SHORT ANSWER / ESSAY VIEW */}
                {(currentQ.type === 'SHORT_ANSWER' || currentQ.type === 'ESSAY') && (
                  <div className="space-y-5 pt-1">
                    <div className="text-sm font-semibold text-slate-800 leading-relaxed bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
                      {currentQ.stem}
                    </div>

                    {/* If short answer sub-items */}
                    {(currentQ as ShortOrEssayQuestion).shortAnswerItems ? (
                      <div className="space-y-4">
                        {(currentQ as ShortOrEssayQuestion).shortAnswerItems?.map((item) => (
                          <div
                            key={item.id}
                            className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2.5"
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                                21.{item.subNumber}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-slate-800">
                                {item.prompt}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-xs font-semibold text-slate-500">Nhập kết quả:</span>
                              <input
                                type="text"
                                value={answers.part4[item.id] || ''}
                                onChange={(e) => handleSelectShortAnswer(item.id, e.target.value)}
                                placeholder="Nhập giá trị số hoặc từ khóa chính xác..."
                                className="flex-1 max-w-sm px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-bold text-[#004b91] focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* If Essay text area */
                      <div className="space-y-2">
                        <textarea
                          rows={12}
                          value={answers.part4['e_q21_essay'] || ''}
                          onChange={(e) => handleSelectShortAnswer('e_q21_essay', e.target.value)}
                          placeholder="Viết bài luận của bạn tại đây (đáp ứng đúng cấu trúc và luận điểm yêu cầu)..."
                          className="w-full p-4 rounded-2xl bg-white border border-slate-300 text-xs sm:text-sm font-serif leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>
                            Số từ đã viết:{' '}
                            <strong className="text-purple-700">
                              {(answers.part4['e_q21_essay'] || '').split(/\s+/).filter(Boolean).length} từ
                            </strong>
                          </span>
                          <span>Độ dài tối thiểu khuyến nghị: 180 - 250 từ</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Question Controls */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-6">
                <button
                  disabled={currentQuestionIdx === 0}
                  onClick={() => setCurrentQuestionIdx((prev) => prev - 1)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-xs transition-colors flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Câu Trước
                </button>

                <span className="text-xs text-slate-500 font-semibold">
                  Đã làm: <strong className="text-[#004b91]">{answeredCount}</strong> / 21 câu
                </span>

                <button
                  disabled={currentQuestionIdx === exam.questions.length - 1}
                  onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                  className="px-5 py-2.5 rounded-xl bg-[#004b91] hover:bg-[#003d75] disabled:opacity-40 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  Câu Tiếp Theo
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Question Navigator Panel (1 column) */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#f27123]" />
                Ma Trận 21 Câu V-SAT
              </span>
              <span className="text-[11px] font-bold text-emerald-600">
                {answeredCount}/21 hoàn thành
              </span>
            </div>

            {/* Part shortcuts */}
            <div className="space-y-3">
              {/* Part 1: Q1 - Q9 */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Phần I: 9 Câu Đúng/Sai
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {exam.questions.slice(0, 9).map((q, idx) => {
                    const isAnswered = isQuestionAnswered(idx);
                    const isFlagged = flaggedQuestions.has(q.id);
                    const isCurrent = currentQuestionIdx === idx;

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIdx(idx)}
                        className={`h-9 rounded-xl font-mono text-xs font-bold transition-all relative flex items-center justify-center ${
                          isCurrent
                            ? 'ring-2 ring-[#004b91] ring-offset-2 bg-[#004b91] text-white'
                            : isFlagged
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : isAnswered
                            ? 'bg-blue-100 text-[#004b91]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        {q.questionNumber}
                        {isFlagged && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f27123]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Part 2: Q10 - Q14 */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Phần II: 5 Câu Ghép Hợp
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {exam.questions.slice(9, 14).map((q, idx) => {
                    const realIdx = 9 + idx;
                    const isAnswered = isQuestionAnswered(realIdx);
                    const isFlagged = flaggedQuestions.has(q.id);
                    const isCurrent = currentQuestionIdx === realIdx;

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIdx(realIdx)}
                        className={`h-9 rounded-xl font-mono text-xs font-bold transition-all relative flex items-center justify-center ${
                          isCurrent
                            ? 'ring-2 ring-[#f27123] ring-offset-2 bg-[#f27123] text-white'
                            : isFlagged
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : isAnswered
                            ? 'bg-orange-100 text-[#f27123]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        {q.questionNumber}
                        {isFlagged && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f27123]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Part 3: Q15 - Q20 */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Phần III: 6 Câu MCQ Nhóm
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {exam.questions.slice(14, 20).map((q, idx) => {
                    const realIdx = 14 + idx;
                    const isAnswered = isQuestionAnswered(realIdx);
                    const isFlagged = flaggedQuestions.has(q.id);
                    const isCurrent = currentQuestionIdx === realIdx;

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIdx(realIdx)}
                        className={`h-9 rounded-xl font-mono text-xs font-bold transition-all relative flex items-center justify-center ${
                          isCurrent
                            ? 'ring-2 ring-[#00a04b] ring-offset-2 bg-[#00a04b] text-white'
                            : isFlagged
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : isAnswered
                            ? 'bg-emerald-100 text-[#00a04b]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        {q.questionNumber}
                        {isFlagged && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f27123]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Part 4: Q21 */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Phần IV: Câu 21 Trả lời ngắn / Luận
                </span>
                <button
                  onClick={() => setCurrentQuestionIdx(20)}
                  className={`w-full h-9 rounded-xl font-mono text-xs font-bold transition-all relative flex items-center justify-center gap-1 ${
                    currentQuestionIdx === 20
                      ? 'ring-2 ring-purple-600 ring-offset-2 bg-purple-600 text-white'
                      : isQuestionAnswered(20)
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  Câu 21 (30 Điểm)
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[10px] text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-blue-100 border border-blue-200" />
                <span>Đã trả lời</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-amber-100 border border-amber-300" />
                <span>Đã gắn cờ xem lại</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-slate-100 border border-slate-200" />
                <span>Chưa làm</span>
              </div>
            </div>

            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="w-full py-3 rounded-2xl bg-[#f27123] hover:bg-[#e0590c] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Nộp Bài Thi Ngay
            </button>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#f27123] flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-slate-900">
                Xác Nhận Nộp Bài Thi V-SAT?
              </h3>
              <p className="text-xs text-slate-500">
                Hệ thống sẽ chấm điểm tự động và lưu lại kết quả của bạn.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Số câu đã làm:</span>
                <strong className="text-emerald-600 font-bold">{answeredCount} / 21 câu</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Số câu chưa làm:</span>
                <strong className="text-red-500 font-bold">{21 - answeredCount} câu</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Thời gian còn lại:</span>
                <strong className="font-mono text-slate-800">{formatTime(timeLeftSeconds)}</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Tiếp Tục Làm Bài
              </button>
              <button
                onClick={handleSubmitFinal}
                className="py-2.5 rounded-xl bg-[#004b91] hover:bg-[#003d75] text-white font-extrabold text-xs shadow-md transition-all"
              >
                Xác Nhận Nộp Bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
