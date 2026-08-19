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
  ShieldAlert,
  ListChecks,
  Shuffle,
  Table,
  Check,
  X,
  FileEdit,
  Info
} from 'lucide-react';
import { 
  Exam, 
  ExamSubmission, 
  UserProfile, 
  LiteratureQuestion 
} from '../../types/vsat';
import { calculateVsatExamScores, getVsatGradeRank } from '../../utils/vsatScoring';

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
  // Timer state (seconds)
  const [remainingSeconds, setRemainingSeconds] = useState<number>(exam.durationMinutes * 60);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);

  // Student Answers State
  // Dạng 1: True/False answers -> { "qId_a": true, "qId_b": false, ... }
  const [trueFalseAnswers, setTrueFalseAnswers] = useState<Record<string, boolean>>({});
  // Dạng 2: Matching answers -> { "qId": { "1": "B", "2": "A", ... } }
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, Record<string, string>>>({});
  // Dạng 3: MCQ single choice -> { "qId": "B" }
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  // Dạng 4: Essay text
  const [essayText, setEssayText] = useState<string>('');
  
  // Flagged for review
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});

  // Visual controls
  const [passageFontSize, setPassageFontSize] = useState<'text-xs' | 'text-sm' | 'text-base'>('text-sm');
  const [activeTab, setActiveTab] = useState<'reading' | 'questions' | 'essay'>('questions');

  // Live word counter
  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).filter(Boolean).length : 0;

  // Countdown timer
  useEffect(() => {
    if (remainingSeconds <= 0) {
      handleDirectSubmit();
      return;
    }

    const timer = setInterval(() => {
      setRemainingSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingSeconds]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Handlers for Answers
  const handleSelectTrueFalse = (questionId: string, subId: string, value: boolean) => {
    const key = `${questionId}_${subId}`;
    setTrueFalseAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleSelectMatching = (questionId: string, leftId: string, rightId: string) => {
    setMatchingAnswers(prev => {
      const currentQMatches = prev[questionId] || {};
      if (rightId === '') {
        const copy = { ...currentQMatches };
        delete copy[leftId];
        return { ...prev, [questionId]: copy };
      }
      return {
        ...prev,
        [questionId]: {
          ...currentQMatches,
          [leftId]: rightId
        }
      };
    });
  };

  const handleSelectMCQ = (questionId: string, optionId: string) => {
    setMcqAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleToggleFlag = (questionId: string) => {
    setFlaggedQuestions(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  // Check if a question is answered
  const isQuestionAnswered = (q: LiteratureQuestion) => {
    if (q.type === 'TRUE_FALSE') {
      const items = q.trueFalseItems || [];
      return items.some(item => trueFalseAnswers[`${q.id}_${item.id}`] !== undefined);
    }
    if (q.type === 'MATCHING') {
      const qMatches = matchingAnswers[q.id] || {};
      return Object.keys(qMatches).length > 0;
    }
    return !!mcqAnswers[q.id];
  };

  const countAnsweredQuestions = () => {
    return exam.questions.filter(isQuestionAnswered).length;
  };

  // Submission handler
  const handleDirectSubmit = () => {
    const durationTaken = exam.durationMinutes * 60 - remainingSeconds;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const studentAnswers = {
      trueFalseAnswers,
      matchingAnswers,
      mcqAnswers,
      essayText,
      wordCount
    };

    // Calculate official V-SAT scoring across all formats
    const computed = calculateVsatExamScores(exam, studentAnswers);
    const initialGradeRank = 'Đang Chờ GV Chấm Đoạn Văn';

    const newSubmission: ExamSubmission = {
      id: `sub_${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      examCode: exam.code,
      subject: exam.subject,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentCode: currentUser.code || 'HS-VAN-2026',
      className: currentUser.className || '12A1',
      startedAt: formattedDate,
      submittedAt: formattedDate,
      durationSeconds: Math.max(durationTaken, 30),
      flaggedQuestions: Object.keys(flaggedQuestions).filter(k => flaggedQuestions[k]),
      gradeRank: initialGradeRank,
      status: 'AUTO_GRADED_PENDING_ESSAY',

      answers: studentAnswers,

      scores: {
        trueFalseScore: computed.trueFalseScore,
        matchingScore: computed.matchingScore,
        groupMcqScore: computed.groupMcqScore,
        autoGradedScore: computed.autoGradedScore,
        essayScore: 0,
        totalScore: computed.autoGradedScore,
        maxAutoGradedScore: computed.maxAutoGradedScore,
        maxEssayScore: exam.essayPoints || 30.0,
        maxTotalScore: computed.maxTotalScore,
        percentage: Number(((computed.autoGradedScore / computed.maxTotalScore) * 100).toFixed(1)),
        mcqScore: computed.autoGradedScore,
        correctMcqCount: computed.correctMcqCount,
        totalMcqQuestions: computed.totalMcqQuestions
      },

      questionDetails: computed.questionDetails,
      mcqDetails: computed.questionDetails,

      essayGrading: {
        status: 'PENDING_TEACHER_REVIEW'
      }
    };

    onFinishExam(newSubmission);
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-12">
      {/* Top Floating Action Bar: Timer, Progress & Submit */}
      <div className="sticky top-2 z-30 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-4">
        {/* Left: Exam title & Progress */}
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-[#1E3A8A] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
            V
          </div>
          <div className="truncate">
            <h1 className="text-xs sm:text-sm font-black text-slate-900 truncate">
              {exam.title}
            </h1>
            <p className="text-[11px] text-slate-500 flex items-center gap-2">
              <span>Đã làm: <strong>{countAnsweredQuestions()}/{exam.questions.length}</strong> câu trắc nghiệm</span>
              <span>• Đoạn văn: <strong>{wordCount}</strong> từ</span>
            </p>
          </div>
        </div>

        {/* Right: Timer & Submit Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-colors ${
            remainingSeconds <= 300 
              ? 'bg-rose-50 border-rose-300 text-rose-600 animate-pulse' 
              : 'bg-blue-50 border-blue-200 text-[#1E3A8A]'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatTime(remainingSeconds)}</span>
          </div>

          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-[#EA580C] to-[#C2410C] hover:from-[#C2410C] hover:to-[#9A3412] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Nộp Bài Thi</span>
          </button>
        </div>
      </div>

      {/* Main Split Layout: Left Reading Passage, Right Questions & Essay */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (lg:col-span-5): NGỮ LIỆU ĐỌC HIỂU (STICKY) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
              <h2 className="text-sm font-black text-slate-900">Ngữ Liệu Đọc Hiểu</h2>
            </div>

            {/* Font Size controls */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setPassageFontSize('text-xs')}
                className={`p-1 rounded-lg text-xs font-bold transition-all ${
                  passageFontSize === 'text-xs' ? 'bg-white shadow-2xs text-[#1E3A8A]' : 'text-slate-500'
                }`}
                title="Chữ nhỏ"
              >
                A-
              </button>
              <button
                onClick={() => setPassageFontSize('text-sm')}
                className={`p-1 rounded-lg text-xs font-bold transition-all ${
                  passageFontSize === 'text-sm' ? 'bg-white shadow-2xs text-[#1E3A8A]' : 'text-slate-500'
                }`}
                title="Chữ chuẩn"
              >
                A
              </button>
              <button
                onClick={() => setPassageFontSize('text-base')}
                className={`p-1 rounded-lg text-xs font-bold transition-all ${
                  passageFontSize === 'text-base' ? 'bg-white shadow-2xs text-[#1E3A8A]' : 'text-slate-500'
                }`}
                title="Chữ to"
              >
                A+
              </button>
            </div>
          </div>

          {/* Passage Meta info */}
          <div className="p-3 bg-blue-50/60 rounded-2xl border border-blue-100/80 space-y-1">
            <h3 className="text-xs font-black text-[#1E3A8A]">
              {exam.readingPassage.title || 'Văn bản Đọc hiểu'}
            </h3>
            <p className="text-[11px] text-slate-600">
              {exam.readingPassage.author && <span>Tác giả: <strong>{exam.readingPassage.author}</strong> • </span>}
              {exam.readingPassage.genre && <span>Thể loại: <strong>{exam.readingPassage.genre}</strong></span>}
              {exam.readingPassage.source && <span> • Nguồn: {exam.readingPassage.source}</span>}
            </p>
          </div>

          {/* Passage Full Content */}
          <div className={`p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-slate-800 leading-relaxed font-serif whitespace-pre-line ${passageFontSize}`}>
            {exam.readingPassage.content}
          </div>

          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>Đọc kỹ ngữ liệu để hoàn thành 4 dạng câu hỏi: <strong>Đúng/Sai (54đ)</strong>, <strong>Ghép hợp (30đ)</strong>, <strong>MCQs nhóm (36đ)</strong> và <strong>Viết luận (30đ)</strong>.</span>
          </div>
        </div>

        {/* RIGHT COLUMN (lg:col-span-7): CÁC DẠNG CÂU HỎI & VIẾT LUẬN */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section Indicator */}
          <div className="p-4 bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] rounded-3xl text-white shadow-sm flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Cấu Trúc Khảo Thí V-SAT Môn Ngữ Văn
              </span>
              <h2 className="text-sm font-black">
                Bài Thi 4 Dạng Câu Hỏi • Thang Điểm 150 Điểm
              </h2>
            </div>
            <div className="text-right">
              <span className="text-lg font-black text-amber-300">150đ</span>
              <span className="block text-[10px] text-blue-200">Chuẩn hóa</span>
            </div>
          </div>

          {/* LIST OF TRẮC NGHIỆM QUESTIONS (DẠNG 1, 2, 3) */}
          <div className="space-y-6">
            {exam.questions.map((q, idx) => {
              const isFlagged = !!flaggedQuestions[q.id];

              return (
                <div
                  key={q.id}
                  id={`question-${q.id}`}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4 transition-all hover:border-slate-300"
                >
                  {/* Question Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-8 h-8 rounded-xl bg-blue-100 text-[#1E3A8A] font-black text-xs flex items-center justify-center">
                        C{idx + 1}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                        {q.type === 'TRUE_FALSE' && 'Dạng 1: Trắc Nghiệm Đúng / Sai (6.0đ)'}
                        {q.type === 'MATCHING' && 'Dạng 2: Trắc Nghiệm Ghép Hợp (6.0đ)'}
                        {q.type === 'MCQ_GROUP' && 'Dạng 3: Trắc Nghiệm 4 Lựa Chọn (6.0đ)'}
                      </span>
                    </div>

                    <button
                      onClick={() => handleToggleFlag(q.id)}
                      className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        isFlagged
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                      title="Đánh dấu xem lại"
                    >
                      <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600 text-amber-600' : ''}`} />
                      <span className="hidden sm:inline">{isFlagged ? 'Đã ghim' : 'Ghim'}</span>
                    </button>
                  </div>

                  {/* Question Stem */}
                  {q.groupContext && (
                    <div className="p-3 bg-blue-50/50 rounded-2xl border border-blue-100 text-xs text-blue-900 font-medium">
                      📌 {q.groupContext}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                    {q.stem}
                  </p>

                  {/* ========================================================= */}
                  {/* RENDER DẠNG 1: TRẮC NGHIỆM ĐÚNG / SAI (3 CỘT TIỂU MỤC) */}
                  {/* ========================================================= */}
                  {q.type === 'TRUE_FALSE' && q.trueFalseItems && (
                    <div className="space-y-3 pt-2">
                      <div className="overflow-x-auto rounded-2xl border border-slate-200">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                              <th className="p-3 w-12 text-center">Ý</th>
                              <th className="p-3">Mệnh Đề Nhận Định</th>
                              <th className="p-3 w-20 text-center text-emerald-700 bg-emerald-50/50">Đúng</th>
                              <th className="p-3 w-20 text-center text-rose-700 bg-rose-50/50">Sai</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {q.trueFalseItems.map((item) => {
                              const ansKey = `${q.id}_${item.id}`;
                              const selectedVal = trueFalseAnswers[ansKey];

                              return (
                                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                                  <td className="p-3 text-center font-bold text-[#1E3A8A] font-mono">
                                    {item.id})
                                  </td>
                                  <td className="p-3 text-slate-800 leading-relaxed font-medium">
                                    {item.statement}
                                  </td>
                                  {/* Cột Đúng */}
                                  <td className="p-3 text-center bg-emerald-50/20">
                                    <button
                                      type="button"
                                      onClick={() => handleSelectTrueFalse(q.id, item.id, true)}
                                      className={`w-8 h-8 rounded-xl font-bold transition-all inline-flex items-center justify-center cursor-pointer ${
                                        selectedVal === true
                                          ? 'bg-emerald-600 text-white shadow-xs scale-105'
                                          : 'bg-white border border-slate-300 text-slate-400 hover:border-emerald-500 hover:text-emerald-600'
                                      }`}
                                    >
                                      {selectedVal === true ? <Check className="w-4 h-4 stroke-[3]" /> : 'Đ'}
                                    </button>
                                  </td>
                                  {/* Cột Sai */}
                                  <td className="p-3 text-center bg-rose-50/20">
                                    <button
                                      type="button"
                                      onClick={() => handleSelectTrueFalse(q.id, item.id, false)}
                                      className={`w-8 h-8 rounded-xl font-bold transition-all inline-flex items-center justify-center cursor-pointer ${
                                        selectedVal === false
                                          ? 'bg-rose-600 text-white shadow-xs scale-105'
                                          : 'bg-white border border-slate-300 text-slate-400 hover:border-rose-500 hover:text-rose-600'
                                      }`}
                                    >
                                      {selectedVal === false ? <X className="w-4 h-4 stroke-[3]" /> : 'S'}
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[11px] text-slate-500 italic">
                        💡 Quy định chấm: Đúng 1/4 ý = 1đ; Đúng 2/4 ý = 2đ; Đúng 3/4 ý = 3đ; Đúng 4/4 ý = 6.0 điểm tối đa.
                      </p>
                    </div>
                  )}

                  {/* ========================================================= */}
                  {/* RENDER DẠNG 2: TRẮC NGHIỆM GHÉP HỢP (2 CỘT ĐỐI CHIẾU) */}
                  {/* ========================================================= */}
                  {q.type === 'MATCHING' && q.leftColumn && q.rightColumn && (
                    <div className="space-y-4 pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                        {/* Cột I */}
                        <div className="space-y-2">
                          <h4 className="font-black text-[#1E3A8A] uppercase tracking-wider text-[11px]">
                            Cột I: Nội Dung / Ý Hỏi
                          </h4>
                          <div className="space-y-2">
                            {q.leftColumn.map(left => (
                              <div key={left.id} className="p-2.5 bg-white rounded-xl border border-slate-200 font-medium text-slate-800">
                                <strong className="text-[#1E3A8A] mr-1.5">[{left.id}]</strong> {left.text}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Cột II */}
                        <div className="space-y-2">
                          <h4 className="font-black text-[#EA580C] uppercase tracking-wider text-[11px]">
                            Cột II: Phương Án Trả Lời
                          </h4>
                          <div className="space-y-2">
                            {q.rightColumn.map(right => (
                              <div key={right.id} className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-700">
                                <strong className="text-[#EA580C] mr-1.5">[{right.id}]</strong> {right.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Matching Selectors */}
                      <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-200/80 space-y-3">
                        <h4 className="font-bold text-xs text-[#1E3A8A] flex items-center gap-1.5">
                          <Shuffle className="w-4 h-4" /> Bảng Ghép Cặp (Chọn phương án tương ứng cho từng mục Cột I):
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.leftColumn.map(left => {
                            const currentMatch = matchingAnswers[q.id]?.[left.id] || '';

                            return (
                              <div key={left.id} className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-blue-200">
                                <span className="text-xs font-bold text-slate-800">
                                  Mục <strong>[{left.id}]</strong> ghép với:
                                </span>
                                <select
                                  value={currentMatch}
                                  onChange={(e) => handleSelectMatching(q.id, left.id, e.target.value)}
                                  className="px-3 py-1.5 bg-blue-50 border border-blue-300 rounded-lg text-xs font-black text-[#1E3A8A] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                                >
                                  <option value="">-- Chọn --</option>
                                  {q.rightColumn?.map(right => (
                                    <option key={right.id} value={right.id}>
                                      {right.id} ({right.text.slice(0, 30)}...)
                                    </option>
                                  ))}
                                </select>
                              </div>
                            );
                          })}
                        </div>
                        <p className="text-[11px] text-slate-500 italic">
                          💡 Quy định chấm: Mỗi tiểu mục ghép đúng được 1.5 điểm (Tổng 4 mục = 6.0 điểm).
                        </p>
                      </div>
                    </div>
                  )}

                  {/* ========================================================= */}
                  {/* RENDER DẠNG 3: TRẮC NGHIỆM 4 LỰA CHỌN (MCQ) */}
                  {/* ========================================================= */}
                  {q.type === 'MCQ_GROUP' && q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {q.options.map(opt => {
                        const isSelected = mcqAnswers[q.id] === opt.id;

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectMCQ(q.id, opt.id)}
                            className={`p-3.5 rounded-2xl border text-left text-xs font-medium transition-all flex items-start gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50/80 border-[#1E3A8A] text-[#1E3A8A] shadow-xs ring-2 ring-[#1E3A8A]/20'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50/80'
                            }`}
                          >
                            <span className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#1E3A8A] text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {opt.id}
                            </span>
                            <span className="mt-1 leading-relaxed">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ========================================================= */}
          {/* DẠNG 4: VIẾT LUẬN MÔN NGỮ VĂN (30 ĐIỂM / 150 ĐIỂM) */}
          {/* ========================================================= */}
          <div className="bg-white rounded-3xl p-6 border-2 border-orange-200 shadow-sm space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-orange-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#EA580C] font-black text-xs flex items-center justify-center">
                  IV
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Dạng 4: Viết Luận Môn Ngữ Văn
                  </h3>
                  <span className="text-[11px] text-orange-600 font-bold">
                    Thang điểm 30.0 Điểm • Giáo viên chấm theo Rubric chuẩn
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold">
                <span className={`px-3 py-1 rounded-full border ${
                  wordCount < (exam.essayPrompt.minWords || 180)
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : wordCount > (exam.essayPrompt.maxWords || 350)
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}>
                  Đếm từ: <strong>{wordCount}</strong> từ
                </span>
              </div>
            </div>

            {/* Prompt */}
            <div className="p-4 bg-orange-50/60 rounded-2xl border border-orange-200 space-y-2">
              <span className="text-[11px] uppercase font-bold text-[#EA580C] tracking-wider block">
                Đề bài viết luận:
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                {exam.essayPrompt.prompt}
              </p>
            </div>

            {/* Live Textarea */}
            <div className="space-y-2">
              <label htmlFor="essay-input-area" className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Bài làm của thí sinh (Gõ trực tiếp vào khung dưới đây):</span>
                <span className="text-[11px] text-slate-400 font-normal">
                  Khuyến nghị: {exam.essayPrompt.minWords || 200} – {exam.essayPrompt.maxWords || 350} từ
                </span>
              </label>
              <textarea
                id="essay-input-area"
                rows={12}
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                placeholder="Gõ bài viết luận phân tích hoặc đoạn văn nghị luận tại đây..."
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-300 text-xs sm:text-sm text-slate-900 leading-relaxed font-sans focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all"
              />
            </div>

            {/* Rubric Reference Guide */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <span className="font-black text-slate-800 block">
                📋 Khung Rubric Chấm Điểm Bài Viết Luận (30.0 Điểm):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                <div className="p-2 bg-white rounded-xl border border-slate-200">
                  <strong>1. Cấu trúc bài/đoạn văn:</strong> 5.0 điểm
                </div>
                <div className="p-2 bg-white rounded-xl border border-slate-200">
                  <strong>2. Đúng vấn đề nghị luận:</strong> 5.0 điểm
                </div>
                <div className="p-2 bg-white rounded-xl border border-slate-200">
                  <strong>3. Luận điểm & Dẫn chứng:</strong> 12.5 điểm
                </div>
                <div className="p-2 bg-white rounded-xl border border-slate-200">
                  <strong>4. Chính tả & Sáng tạo:</strong> 7.5 điểm
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Submit Banner */}
          <div className="p-6 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-sm font-black text-white">Hoàn thành bài thi V-SAT Môn Ngữ Văn?</h4>
              <p className="text-xs text-slate-300">
                Sau khi nộp bài, điểm phần Trắc nghiệm (Dạng 1, 2, 3) sẽ được công bố ngay lập tức kèm giải thích chi tiết.
              </p>
            </div>

            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-6 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-2xl font-black text-xs shadow-md transition-all shrink-0 cursor-pointer active:scale-95 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Xác Nhận Nộp Bài Thi</span>
            </button>
          </div>
        </div>
      </div>

      {/* SUBMISSION CONFIRMATION MODAL */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 border border-slate-200 animate-in fade-in zoom-in duration-150">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#EA580C] flex items-center justify-center mx-auto shadow-sm">
              <Send className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-slate-900">Xác Nhận Nộp Bài Thi V-SAT</h3>
              <p className="text-xs text-slate-500">
                Hãy kiểm tra kỹ các câu hỏi trước khi chính thức nộp bài.
              </p>
            </div>

            {/* Checklist summary */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span>Câu trắc nghiệm đã làm:</span>
                <strong className="text-[#1E3A8A]">{countAnsweredQuestions()}/{exam.questions.length} câu</strong>
              </div>
              <div className="flex justify-between">
                <span>Dung lượng bài viết luận:</span>
                <strong className={wordCount < 150 ? 'text-amber-600' : 'text-emerald-600'}>
                  {wordCount} từ
                </strong>
              </div>
              <div className="flex justify-between">
                <span>Thời gian còn lại:</span>
                <strong className="font-mono text-slate-900">{formatTime(remainingSeconds)}</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Làm Tiếp
              </button>

              <button
                type="button"
                onClick={handleDirectSubmit}
                className="w-full py-2.5 px-4 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                Nộp Bài Ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
