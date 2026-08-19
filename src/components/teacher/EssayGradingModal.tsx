import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Sparkles, 
  Award, 
  MessageSquare, 
  FileText, 
  BookOpen, 
  User, 
  Sliders, 
  CheckCircle2, 
  AlertCircle,
  Feather
} from 'lucide-react';
import { ExamSubmission, Exam } from '../../types/vsat';

interface EssayGradingModalProps {
  submission: ExamSubmission | null;
  exam: Exam | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveGrading: (submissionId: string, essayScore: number, teacherFeedback: string, criteriaScores: Record<string, number>) => void;
  currentTeacherName: string;
}

export const EssayGradingModal: React.FC<EssayGradingModalProps> = ({
  submission,
  exam,
  isOpen,
  onClose,
  onSaveGrading,
  currentTeacherName,
}) => {
  if (!isOpen || !submission || !exam) return null;

  const maxEssayScore = exam.essayPrompt?.maxScore || 30.0;
  const rubric = exam.essayPrompt?.rubric || [
    { id: 'c1', criteriaName: 'Cấu trúc bài/đoạn văn nghị luận', maxScore: 5.0, description: 'Bố cục rõ ràng, mở/thân/kết mạch lạc' },
    { id: 'c2', criteriaName: 'Xác định đúng vấn đề nghị luận', maxScore: 5.0, description: 'Đúng trọng tâm yêu cầu đề bài' },
    { id: 'c3', criteriaName: 'Luận điểm, lí lẽ & Dẫn chứng', maxScore: 12.5, description: 'Lập luận sắc bén, dẫn chứng sinh động' },
    { id: 'c4', criteriaName: 'Chính tả, ngữ pháp & Sáng tạo', maxScore: 7.5, description: 'Diễn đạt lưu loát, giàu hình ảnh và sáng tạo' }
  ];

  // Initialize state with existing or recommended scores
  const [criteriaScores, setCriteriaScores] = useState<Record<string, number>>(() => {
    if (submission.essayGrading.criteriaScores) {
      return submission.essayGrading.criteriaScores;
    }
    const initial: Record<string, number> = {};
    rubric.forEach(r => {
      initial[r.id] = r.maxScore;
    });
    return initial;
  });

  const [feedbackText, setFeedbackText] = useState<string>(
    submission.essayGrading.teacherFeedback ||
    'Bài viết của em lập luận rất chặt chẽ, vốn từ phong phú và bám sát trọng tâm yêu cầu của đề bài. Dẫn chứng xác thực và có liên hệ sâu sắc. Cần tiếp tục phát huy năng lực nghị luận tốt này!'
  );

  const currentEssayTotal: number = (Object.values(criteriaScores) as number[]).reduce(
    (sum: number, val: number) => sum + (Number(val) || 0),
    0
  );

  const autoScore = submission.scores.autoGradedScore ?? submission.scores.mcqScore ?? 0;
  const calculatedTotalScore: number = Number((autoScore + currentEssayTotal).toFixed(1));

  const handleScoreChange = (critId: string, val: number, max: number) => {
    const clamped = Math.max(0, Math.min(max, val));
    setCriteriaScores(prev => ({ ...prev, [critId]: clamped }));
  };

  const handleAddQuickRemark = (text: string) => {
    setFeedbackText(prev => prev ? `${prev} ${text}` : text);
  };

  const handleSave = () => {
    onSaveGrading(submission.id, Number(currentEssayTotal.toFixed(1)), feedbackText.trim(), criteriaScores);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-5xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Feather className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight text-white">
                  Chấm Bài Viết Luận Môn Ngữ Văn (Thang 30 Điểm)
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-amber-300">
                  {submission.studentName} ({submission.studentCode})
                </span>
              </div>
              <p className="text-xs text-blue-100 line-clamp-1">
                {exam.title} • {submission.className}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout: 2 Columns */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Student Essay & Passage Reference */}
          <div className="lg:col-span-7 space-y-4">
            {/* Essay Prompt Card */}
            <div className="p-3.5 bg-orange-50/80 border border-orange-200 rounded-2xl space-y-1">
              <span className="text-[10px] font-black uppercase text-orange-950 tracking-wider">
                Yêu cầu đề bài viết luận (Dạng 4 - 30.0 Điểm):
              </span>
              <p className="text-xs font-bold text-orange-900 leading-relaxed">
                {exam.essayPrompt.prompt}
              </p>
            </div>

            {/* Student's Actual Submitted Paragraph */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-slate-800 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#1E3A8A]" /> Bài làm của thí sinh:
                </span>
                <span className="text-xs font-mono font-bold text-[#1E3A8A] bg-blue-100/60 px-2 py-0.5 rounded-md">
                  {submission.answers.wordCount || submission.answers.essayText.trim().split(/\s+/).filter(Boolean).length} từ
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs font-serif leading-relaxed text-slate-800 whitespace-pre-line max-h-72 overflow-y-auto">
                {submission.answers.essayText || (
                  <span className="text-slate-400 italic">Thí sinh không nhập nội dung bài viết luận.</span>
                )}
              </div>
            </div>

            {/* Reading Context Passage */}
            <details className="p-3.5 bg-blue-50/50 border border-blue-200 rounded-2xl text-xs space-y-2 group">
              <summary className="font-bold text-[#1E3A8A] cursor-pointer flex items-center justify-between select-none">
                <span>📖 Xem lại Ngữ liệu Đọc hiểu ({exam.readingPassage.title})</span>
                <span className="text-[10px] text-blue-600 font-normal">Nhấn để mở / đóng</span>
              </summary>
              <div className="pt-2 text-[11px] font-serif text-slate-700 whitespace-pre-line leading-relaxed border-t border-blue-200/60">
                {exam.readingPassage.content}
              </div>
            </details>
          </div>

          {/* Right Column: Rubric Grading & Teacher Feedback */}
          <div className="lg:col-span-5 space-y-4">
            {/* Live Score Counter Card */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-orange-50 border border-blue-200 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-slate-500">Điểm Viết Luận:</span>
                <div className="text-2xl font-black text-[#EA580C]">
                  {currentEssayTotal.toFixed(1)} <span className="text-xs text-slate-400">/ 30.0đ</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase text-slate-500">Tổng điểm V-SAT:</span>
                <div className="text-xl font-black text-[#1E3A8A]">
                  {calculatedTotalScore.toFixed(1)} <span className="text-xs text-slate-400">/ 150.0đ</span>
                </div>
              </div>
            </div>

            {/* Rubric Criteria Inputs */}
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase text-slate-700 block">
                Biểu điểm Rubric chấm bài viết luận:
              </span>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {rubric.map((crit, idx) => {
                  const score = criteriaScores[crit.id] ?? crit.maxScore;
                  return (
                    <div key={crit.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                        <span>{idx + 1}. {crit.criteriaName}</span>
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            max={crit.maxScore}
                            value={score}
                            onChange={(e) => handleScoreChange(crit.id, parseFloat(e.target.value) || 0, crit.maxScore)}
                            className="w-16 p-1 bg-white border border-slate-300 rounded-md text-xs font-bold text-center text-[#1E3A8A] focus:outline-hidden"
                          />
                          <span className="text-[10px] text-slate-400">/{crit.maxScore}đ</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-tight">{crit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Teacher Feedback */}
            <div className="space-y-2">
              <label className="block text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#1E3A8A]" /> Lời nhận xét & phản hồi của Giáo viên:
              </label>
              
              <textarea
                rows={3}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Nhập lời nhận xét chi tiết, chỉ ra ưu điểm và góp ý nâng cao kỹ năng viết cho học sinh..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
              />

              {/* Quick comments chips */}
              <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
                <span className="text-slate-400 font-bold">Chèn nhanh:</span>
                <button
                  type="button"
                  onClick={() => handleAddQuickRemark('Hành văn mạch lạc, lập luận sắc sảo.')}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-blue-100 text-slate-700 rounded-md cursor-pointer"
                >
                  + Lập luận sắc sảo
                </button>
                <button
                  type="button"
                  onClick={() => handleAddQuickRemark('Dẫn chứng thực tế sâu sắc.')}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-blue-100 text-slate-700 rounded-md cursor-pointer"
                >
                  + Dẫn chứng hay
                </button>
                <button
                  type="button"
                  onClick={() => handleAddQuickRemark('Cần chú ý dung lượng chuẩn.')}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-orange-100 text-slate-700 rounded-md cursor-pointer"
                >
                  + Lưu ý dung lượng
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>Lưu & Công Bố Điểm Viết Luận ({currentEssayTotal.toFixed(1)}/30.0đ)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
