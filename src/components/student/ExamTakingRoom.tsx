import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Flag, 
  Send, 
  BookOpen, 
  Feather, 
  ZoomIn, 
  ZoomOut, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { Exam, ExamSubmission, UserProfile, QuestionGradingDetail } from '../../types/vsat';

interface ExamTakingRoomProps {
  exam: Exam;
  currentUser: UserProfile;
  onFinishExam: (submission: ExamSubmission) => void;
  onCancel: () => void;
}

export const ExamTakingRoom: React.FC<ExamTakingRoomProps> = ({
  exam,
  currentUser,
  onFinishExam,
  onCancel,
}) => {
  // Timer state
  const [remainingSeconds, setRemainingSeconds] = useState<number>(exam.durationMinutes * 60);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);

  // Student Answers state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [essayText, setEssayText] = useState<string>('');
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});

  // Reading passage visual controls
  const [passageFontSize, setPassageFontSize] = useState<'text-xs' | 'text-sm' | 'text-base'>('text-sm');
  const [activeSection, setActiveSection] = useState<'mcq' | 'essay'>('mcq');

  // Word count calculator
  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).filter(Boolean).length : 0;

  // Countdown timer effect
  useEffect(() => {
    if (remainingSeconds <= 0) {
      handleSubmitExam();
      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingSeconds]);

  // Format time mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setMcqAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleToggleFlag = (questionId: string) => {
    setFlaggedQuestions(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleSubmitExam = () => {
    const durationTaken = exam.durationMinutes * 60 - remainingSeconds;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    // Instant MCQ Grading
    let correctCount = 0;
    let earnedMcqPoints = 0;
    const mcqDetails: Record<string, QuestionGradingDetail> = {};

    exam.questions.forEach(q => {
      const studentChosen = mcqAnswers[q.id] || '';
      const isCorrect = studentChosen === q.correctOption;
      const pts = isCorrect ? (q.points || 1.0) : 0;

      if (isCorrect) {
        correctCount += 1;
        earnedMcqPoints += pts;
      }

      mcqDetails[q.id] = {
        questionId: q.id,
        chosenOption: studentChosen,
        correctOption: q.correctOption,
        isCorrect: isCorrect,
        pointsEarned: pts,
        explanation: q.explanation,
        appliedTheory: q.appliedTheory,
        praiseMessage: q.praiseMessage
      };
    });

    const newSubmission: ExamSubmission = {
      id: `sub_${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      examCode: exam.code,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentCode: currentUser.code || 'HS-VAN',
      className: currentUser.className || '12A1',
      startedAt: formattedDate,
      submittedAt: formattedDate,
      durationSeconds: durationTaken,
      status: 'SUBMITTED',

      answers: {
        mcqAnswers: mcqAnswers,
        essayText: essayText.trim(),
        wordCount: wordCount
      },

      scores: {
        mcqScore: earnedMcqPoints,
        essayScore: 0,
        totalScore: earnedMcqPoints, // will be updated when teacher grades essay
        correctMcqCount: correctCount,
        totalMcqQuestions: exam.questions.length
      },

      mcqDetails: mcqDetails,

      essayGrading: {
        status: 'PENDING_TEACHER_REVIEW',
        criteriaScores: {},
        teacherFeedback: ''
      }
    };

    onFinishExam(newSubmission);
  };

  const answeredCount = Object.keys(mcqAnswers).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col -m-4 sm:-m-8">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#1E3A8A] text-white shadow-lg border-b border-blue-900/40 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0">
            <Feather className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold bg-amber-400 text-slate-900 px-2 py-0.5 rounded-md">
                {exam.code}
              </span>
              <h1 className="text-sm sm:text-base font-black tracking-tight line-clamp-1">
                {exam.title}
              </h1>
            </div>
            <p className="text-xs text-blue-200">
              Thí sinh: <strong>{currentUser.name}</strong> ({currentUser.code || 'HS-VAN'}) • Môn Ngữ văn
            </p>
          </div>
        </div>

        {/* Center & Right: Timer & Submit Button */}
        <div className="flex items-center gap-3">
          {/* Countdown Clock */}
          <div className={`px-4 py-2 rounded-2xl flex items-center gap-2 border font-mono font-black text-sm sm:text-base shadow-inner ${
            remainingSeconds < 300 
              ? 'bg-rose-600 border-rose-400 text-white animate-pulse' 
              : 'bg-white/10 border-white/20 text-amber-300'
          }`}>
            <Clock className="w-4 h-4 text-amber-300 shrink-0" />
            <span>{formatTime(remainingSeconds)}</span>
          </div>

          {/* Submit Action */}
          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="px-5 py-2.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-2xl font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Nộp Bài Thi</span>
          </button>
        </div>
      </header>

      {/* Main Dual-Column Content */}
      <main className="flex-1 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        {/* Left Column: Ngữ Liệu Đọc Hiểu (Fixed / Scrollable Reader) */}
        <div className="lg:col-span-5 flex flex-col bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-[calc(100vh-140px)] sticky top-20">
          {/* Passage Toolbar */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-black text-xs uppercase">
              <BookOpen className="w-4 h-4 text-[#1E3A8A]" />
              <span>Ngữ Liệu Đọc Hiểu</span>
            </div>

            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setPassageFontSize('text-xs')}
                className={`p-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${passageFontSize === 'text-xs' ? 'bg-[#1E3A8A] text-white' : 'text-slate-500'}`}
                title="Cỡ chữ nhỏ"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setPassageFontSize('text-sm')}
                className={`p-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${passageFontSize === 'text-sm' ? 'bg-[#1E3A8A] text-white' : 'text-slate-500'}`}
                title="Cỡ chữ vừa"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setPassageFontSize('text-base')}
                className={`p-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${passageFontSize === 'text-base' ? 'bg-[#1E3A8A] text-white' : 'text-slate-500'}`}
                title="Cỡ chữ lớn"
              >
                A+
              </button>
            </div>
          </div>

          {/* Passage Metadata & Text Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4 font-serif">
            <div className="border-b border-slate-100 pb-3 space-y-1">
              <h2 className="font-bold text-base text-slate-900">
                {exam.readingPassage.title}
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
                {exam.readingPassage.author && <span>Tác giả: <strong>{exam.readingPassage.author}</strong></span>}
                {exam.readingPassage.genre && <span>• Thể loại: <strong className="text-amber-800">{exam.readingPassage.genre}</strong></span>}
              </div>
            </div>

            {/* Passage Text */}
            <div className={`text-slate-800 leading-relaxed whitespace-pre-line ${passageFontSize}`}>
              {exam.readingPassage.content}
            </div>

            {exam.readingPassage.source && (
              <div className="text-right text-xs italic text-slate-500 font-sans pt-2 border-t border-slate-100">
                (Nguồn: {exam.readingPassage.source})
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interaction Work Area (MCQs & Essay) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          {/* Section Selector Tabs */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-2">
            <button
              onClick={() => setActiveSection('mcq')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeSection === 'mcq'
                  ? 'bg-[#1E3A8A] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Phần I: Trắc Nghiệm Đọc Hiểu ({answeredCount}/{exam.questions.length} câu - 7.0đ)</span>
            </button>

            <button
              onClick={() => setActiveSection('essay')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeSection === 'essay'
                  ? 'bg-[#EA580C] text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Feather className="w-4 h-4" />
              <span>Phần II: Viết Đoạn Văn ({wordCount} từ - 3.0đ)</span>
            </button>
          </div>

          {/* SECTION 1: Multiple Choice Questions */}
          {activeSection === 'mcq' && (
            <div className="space-y-4">
              {/* Question Navigator Pill Bar */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-2 overflow-x-auto">
                <span className="text-[11px] font-bold text-slate-400 uppercase shrink-0">Câu hỏi:</span>
                {exam.questions.map((q, idx) => {
                  const isAnswered = !!mcqAnswers[q.id];
                  const isFlagged = !!flaggedQuestions[q.id];

                  return (
                    <a
                      key={q.id}
                      href={`#question_${q.id}`}
                      className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                        isFlagged 
                          ? 'bg-amber-400 text-slate-900 ring-2 ring-amber-500'
                          : isAnswered
                            ? 'bg-[#1E3A8A] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </a>
                  );
                })}
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {exam.questions.map((q, qIdx) => {
                  const selectedOpt = mcqAnswers[q.id];
                  const isFlagged = flaggedQuestions[q.id];

                  return (
                    <div
                      key={q.id}
                      id={`question_${q.id}`}
                      className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3"
                    >
                      {/* Question Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#1E3A8A] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {qIdx + 1}
                          </span>
                          <h3 className="font-bold text-sm text-slate-900 leading-snug">
                            {q.stem}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleFlag(q.id)}
                          className={`p-2 rounded-xl text-xs transition-colors cursor-pointer shrink-0 ${
                            isFlagged ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                          }`}
                          title="Đánh dấu câu hỏi cần xem lại"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                      </div>

                      {/* 4 Interactive Option Choices */}
                      <div className="grid grid-cols-1 gap-2 pt-1">
                        {q.options.map(opt => {
                          const isSelected = selectedOpt === opt.id;

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectOption(q.id, opt.id)}
                              className={`p-3 rounded-2xl text-left transition-all border flex items-center gap-3 cursor-pointer ${
                                isSelected
                                  ? 'bg-blue-50 border-[#1E3A8A] text-[#1E3A8A] shadow-xs font-bold'
                                  : 'bg-slate-50/70 hover:bg-slate-100/70 border-slate-200 text-slate-700'
                              }`}
                            >
                              <span className={`w-6 h-6 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                                isSelected ? 'bg-[#1E3A8A] text-white' : 'bg-white text-slate-600 border border-slate-200'
                              }`}>
                                {opt.id}
                              </span>
                              <span className="text-xs leading-relaxed">{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 2: Essay Prompt & Writing Area */}
          {activeSection === 'essay' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              {/* Prompt Card */}
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-orange-950 flex items-center gap-1.5">
                    <Feather className="w-4 h-4 text-[#EA580C]" /> Phần II: Viết Đoạn Văn Nghị Luận (3.0 Điểm)
                  </span>
                  <span className="text-[11px] font-bold text-[#EA580C] bg-white px-2.5 py-0.5 rounded-full border border-orange-200">
                    Dung lượng: ~200 chữ
                  </span>
                </div>

                <p className="text-xs font-bold text-orange-900 leading-relaxed">
                  {exam.essayPrompt.prompt}
                </p>
              </div>

              {/* Live Word Count Bar */}
              <div className="flex items-center justify-between text-xs px-1">
                <span className="text-slate-500 font-semibold">Nhập bài viết đoạn văn của bạn:</span>
                <div className="flex items-center gap-2">
                  <span className={`font-mono font-bold px-2.5 py-0.5 rounded-lg border ${
                    wordCount >= 150 && wordCount <= 250
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : wordCount > 250
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}>
                    Số từ: <strong>{wordCount}</strong> / ~200 chữ
                  </span>
                </div>
              </div>

              {/* Rich Writing Textarea */}
              <textarea
                rows={12}
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                placeholder="Bắt đầu viết đoạn văn nghị luận 200 chữ tại đây... (Đảm bảo có mở đoạn, thân đoạn và kết đoạn trong cùng một khối thống nhất)"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-serif leading-relaxed text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
              />

              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200 text-[11px] text-[#1E3A8A] flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0 text-amber-500" />
                <span>
                  Lưu ý: Sau khi nộp bài, điểm trắc nghiệm sẽ hiện ngay; phần đoạn văn này sẽ được Giáo viên chấm và phản hồi điểm chi tiết sau.
                </span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Confirmation Submit Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">Xác Nhận Nộp Bài Thi Môn Ngữ Văn</h3>
                <p className="text-xs text-slate-500">Kiểm tra lại số lượng câu hỏi trước khi nộp.</p>
              </div>
            </div>

            {/* Checklist */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Trắc nghiệm Đọc hiểu đã làm:</span>
                <strong className={`font-mono ${answeredCount === exam.questions.length ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {answeredCount} / {exam.questions.length} câu
                </strong>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-600">Dung lượng đoạn văn:</span>
                <strong className="font-mono text-[#1E3A8A]">
                  {wordCount} từ
                </strong>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-600">Thời gian còn lại:</span>
                <strong className="font-mono text-slate-800">
                  {formatTime(remainingSeconds)}
                </strong>
              </div>
            </div>

            {answeredCount < exam.questions.length && (
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>Bạn còn {exam.questions.length - answeredCount} câu trắc nghiệm chưa chọn đáp án.</span>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Tiếp Tục Làm Bài
              </button>

              <button
                type="button"
                onClick={handleSubmitExam}
                className="flex-1 py-2.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Đồng Ý Nộp Bài</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
