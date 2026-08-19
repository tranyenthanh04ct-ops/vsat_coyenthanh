import React, { useState } from 'react';
import { 
  X, 
  CheckCircle, 
  Award, 
  UserCheck, 
  FileText, 
  Sliders, 
  Save, 
  Clock, 
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { ExamSubmission, Exam } from '../../types/vsat';

interface EssayGradingModalProps {
  submission: ExamSubmission;
  exam: Exam | undefined;
  onClose: () => void;
  onSaveGrading: (updatedSubmission: ExamSubmission) => void;
}

export const EssayGradingModal: React.FC<EssayGradingModalProps> = ({
  submission,
  exam,
  onClose,
  onSaveGrading,
}) => {
  // Rubric scores (Total 30 points)
  // 1. Task Achievement / Luận điểm đúng trọng tâm: 8 pts
  // 2. Coherence & Cohesion / Mạch lạc, logic: 8 pts
  // 3. Lexical Resource / Từ vựng, thuật ngữ: 7 pts
  // 4. Grammatical Accuracy / Ngữ pháp & Văn phong: 7 pts
  const [taskScore, setTaskScore] = useState<number>(7);
  const [coherenceScore, setCoherenceScore] = useState<number>(7);
  const [lexicalScore, setLexicalScore] = useState<number>(6);
  const [grammarScore, setGrammarScore] = useState<number>(6);
  const [teacherComment, setTeacherComment] = useState<string>(
    submission.teacherFeedback || 'Bài làm tốt, cấu trúc rõ ràng, lập luận chặt chẽ.'
  );

  const totalEssayScore = taskScore + coherenceScore + lexicalScore + grammarScore;

  // Student answer text
  const essayAnswer = submission.answers.part4?.e_q21_essay || Object.values(submission.answers.part4 || {}).join('\n\n') || '(Chưa có nội dung bài luận)';
  const wordCount = essayAnswer.split(/\s+/).filter(Boolean).length;

  const handleSave = () => {
    const updatedScores = {
      ...submission.scores,
      part4Score: totalEssayScore,
      totalScore: submission.scores.part1Score + submission.scores.part2Score + submission.scores.part3Score + totalEssayScore,
    };
    updatedScores.percentage = Math.round((updatedScores.totalScore / 150) * 100 * 10) / 10;

    let gradeRank = 'Trung bình';
    if (updatedScores.totalScore >= 135) gradeRank = 'Xuất sắc';
    else if (updatedScores.totalScore >= 120) gradeRank = 'Giỏi';
    else if (updatedScores.totalScore >= 90) gradeRank = 'Khá';
    else if (updatedScores.totalScore >= 75) gradeRank = 'Trung bình';
    else gradeRank = 'Chưa đạt';

    const updatedSub: ExamSubmission = {
      ...submission,
      status: 'GRADED',
      scores: updatedScores,
      teacherFeedback: teacherComment,
      essayManualScores: {
        e_q21_essay: {
          score: totalEssayScore,
          comment: teacherComment,
        },
      },
      gradeRank,
    };

    onSaveGrading(updatedSub);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  Chấm Bài Luận / Phần IV (V-SAT Rubric)
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-700">
                  Tối đa 30 Điểm
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Thí sinh: <span className="font-bold text-slate-800">{submission.studentName}</span> ({submission.studentCode}) • {submission.examTitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-50/40">
          {/* Left: Student Submission Text */}
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Nội dung Bài làm Thí sinh
                </span>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  {wordCount} từ
                </span>
              </div>

              <div className="text-xs text-slate-800 leading-relaxed font-serif whitespace-pre-wrap max-h-96 overflow-y-auto p-3 bg-slate-50 rounded-xl border border-slate-100">
                {essayAnswer}
              </div>
            </div>

            {/* Other parts score summary */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <span className="font-bold text-slate-700 block">Điểm các phần đã tự động chấm:</span>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-blue-50 p-2 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 block">Phần I (T/F)</span>
                  <span className="font-bold text-[#004b91]">{submission.scores.part1Score} / 54</span>
                </div>
                <div className="bg-orange-50 p-2 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 block">Phần II (Ghép)</span>
                  <span className="font-bold text-[#f27123]">{submission.scores.part2Score} / 30</span>
                </div>
                <div className="bg-emerald-50 p-2 rounded-lg text-center">
                  <span className="text-[10px] text-slate-500 block">Phần III (MCQ)</span>
                  <span className="font-bold text-[#00a04b]">{submission.scores.part3Score} / 36</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Rubric Sliders & Grading Form */}
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-[#f27123]" />
                  Barem Đánh Giá Chuẩn V-SAT (Rubric)
                </span>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-purple-700">{totalEssayScore}</span>
                  <span className="text-xs text-slate-400 font-bold"> / 30 điểm</span>
                </div>
              </div>

              {/* Criterion 1: Task achievement */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">1. Đáp ứng yêu cầu & Luận điểm</span>
                  <span className="font-mono font-bold text-purple-700">{taskScore} / 8đ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="0.5"
                  value={taskScore}
                  onChange={(e) => setTaskScore(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>

              {/* Criterion 2: Cohesion */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">2. Tính mạch lạc, liên kết logic</span>
                  <span className="font-mono font-bold text-purple-700">{coherenceScore} / 8đ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="0.5"
                  value={coherenceScore}
                  onChange={(e) => setCoherenceScore(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>

              {/* Criterion 3: Lexical resource */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">3. Vốn từ vựng & Thuật ngữ học thuật</span>
                  <span className="font-mono font-bold text-purple-700">{lexicalScore} / 7đ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="0.5"
                  value={lexicalScore}
                  onChange={(e) => setLexicalScore(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>

              {/* Criterion 4: Grammar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">4. Độ chính xác ngữ pháp & Cấu trúc câu</span>
                  <span className="font-mono font-bold text-purple-700">{grammarScore} / 7đ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="0.5"
                  value={grammarScore}
                  onChange={(e) => setGrammarScore(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>

              {/* Teacher Feedback Note */}
              <div className="pt-2">
                <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-[#004b91]" />
                  Nhận xét & Góp ý của Giảng viên:
                </label>
                <textarea
                  value={teacherComment}
                  onChange={(e) => setTeacherComment(e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden"
                  placeholder="Ghi chú chi tiết cho học sinh..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs">
            Tổng điểm bài thi sau khi chấm: <strong className="text-base text-[#004b91]">{submission.scores.part1Score + submission.scores.part2Score + submission.scores.part3Score + totalEssayScore} / 150</strong>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors"
            >
              Đóng
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#004b91] to-[#f27123] hover:opacity-95 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              Lưu Điểm & Hoàn Tất Chấm Thi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
