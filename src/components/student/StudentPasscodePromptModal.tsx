import React, { useState } from 'react';
import { 
  Lock, 
  KeyRound, 
  X, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Layers, 
  ShieldAlert,
  Sparkles,
  Info
} from 'lucide-react';
import { Exam, UserProfile } from '../../types/vsat';

interface StudentPasscodePromptModalProps {
  exam: Exam;
  currentUser: UserProfile;
  onClose: () => void;
  onSuccess: (codeUsed: string) => void;
}

export const StudentPasscodePromptModal: React.FC<StudentPasscodePromptModalProps> = ({
  exam,
  currentUser,
  onClose,
  onSuccess,
}) => {
  const [passcode, setPasscode] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const passcodes = exam.passcodes || [];
  const activeUnusedPasscode = passcodes.find((p) => !p.isUsed);

  const handleVerify = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    const cleanInput = passcode.trim().toUpperCase();
    if (!cleanInput) {
      setErrorMessage('Vui lòng nhập mật khẩu do Giáo viên cung cấp.');
      return;
    }

    setIsSubmitting(true);

    // Check if passcode exists in exam's passcodes
    const matchedPasscode = passcodes.find(
      (p) => p.code.toUpperCase() === cleanInput
    );

    if (!matchedPasscode) {
      setIsSubmitting(false);
      setErrorMessage('Mật khẩu không chính xác hoặc không tồn tại. Vui lòng kiểm tra lại ký tự hoặc liên hệ Giáo viên!');
      return;
    }

    if (matchedPasscode.isUsed) {
      setIsSubmitting(false);
      setErrorMessage(
        `Mật khẩu "${matchedPasscode.code}" này đã được sử dụng 1 lần duy nhất${
          matchedPasscode.usedByStudentName ? ` bởi ${matchedPasscode.usedByStudentName}` : ''
        }. Vui lòng yêu cầu Giáo viên cấp mật khẩu mới để vào thi!`
      );
      return;
    }

    // Passcode is valid and unused!
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess(matchedPasscode.code);
    }, 400);
  };

  const handleUseQuickDemo = (code: string) => {
    setPasscode(code);
    setErrorMessage(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#00418C] via-[#005AB5] to-[#F37021] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300 shadow-inner">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">
                Xác Thực Mật Khẩu Vào Thi
              </h2>
              <p className="text-xs text-blue-100">
                Kỳ thi Đánh giá Năng lực V-SAT FPT 2026
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleVerify} className="p-6 space-y-5">
          {/* Exam Summary Badge */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-blue-100 text-[#00418C]">
                {exam.subject}
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">
                {exam.code}
              </span>
            </div>
            <h3 className="font-extrabold text-sm text-slate-800 line-clamp-1">
              {exam.title}
            </h3>
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#F37021]" /> {exam.durationMinutes} phút
              </span>
              <span className="flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#00418C]" /> 21 câu (150 điểm)
              </span>
            </div>
          </div>

          {/* Passcode Input Section */}
          <div className="space-y-2">
            <label className="block text-xs font-black uppercase text-slate-700">
              Nhập mật khẩu do Giáo viên cung cấp:
            </label>
            <div className="relative">
              <KeyRound className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Ví dụ: TOAN-8899"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl text-base font-mono font-black text-[#00418C] tracking-wider placeholder:tracking-normal placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:border-[#00418C] focus:outline-hidden transition-all shadow-inner uppercase"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-800 animate-in fade-in">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-medium">{errorMessage}</p>
              </div>
            )}
          </div>

          {/* Quick Demo Helper */}
          {activeUnusedPasscode && (
            <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F37021] shrink-0" />
                <span className="text-slate-600">
                  Mật khẩu khả dụng do GV cấp: <strong className="font-mono text-[#00418C] font-black">{activeUnusedPasscode.code}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleUseQuickDemo(activeUnusedPasscode.code)}
                className="px-2.5 py-1 bg-[#00418C] hover:bg-[#003370] text-white rounded-lg font-bold text-[11px] transition-all shadow-xs"
              >
                Nhập nhanh
              </button>
            </div>
          )}

          {/* Single Use Rule Notice */}
          <div className="flex items-start gap-2 text-[11px] text-slate-500 bg-amber-50/80 p-3 rounded-2xl border border-amber-200/60">
            <Info className="w-4 h-4 text-[#F37021] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Lưu ý bảo mật:</strong> Mật khẩu này chỉ có giá trị truy cập <strong>1 lần duy nhất</strong>. Khi bạn bấm &quot;Vào phòng thi&quot;, mật khẩu sẽ tự động bị khóa lại. Lần thi sau cần xin Giáo viên mã mới.
            </p>
          </div>

          {/* Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs transition-colors"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !passcode.trim()}
              className="px-6 py-2.5 bg-[#F37021] hover:bg-[#e0590c] disabled:opacity-50 text-white rounded-xl font-black text-xs shadow-lg shadow-orange-200/50 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
            >
              {isSubmitting ? (
                <>Đang kiểm tra...</>
              ) : (
                <>
                  Vào Phòng Thi <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
