import React, { useState } from 'react';
import { KeyRound, X, AlertCircle, ArrowRight, ShieldCheck, Lock, Sparkles, Feather } from 'lucide-react';
import { Exam } from '../../types/vsat';

interface StudentPasscodePromptModalProps {
  exam: Exam;
  isOpen: boolean;
  onClose: () => void;
  onSubmitPasscode: (code: string) => boolean;
}

export const StudentPasscodePromptModal: React.FC<StudentPasscodePromptModalProps> = ({
  exam,
  isOpen,
  onClose,
  onSubmitPasscode,
}) => {
  const [passcode, setPasscode] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = passcode.trim().toUpperCase();
    if (!trimmed) {
      setError('Vui lòng nhập mật khẩu do Giáo viên cung cấp.');
      return;
    }

    const isValid = onSubmitPasscode(trimmed);
    if (!isValid) {
      setError('Mật khẩu không chính xác hoặc đã được sử dụng trước đó. Vui lòng liên hệ Giáo viên để nhận mã mới.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black tracking-tight">
                Xác Thực Mật Khẩu Vào Thi
              </h2>
              <p className="text-xs text-blue-100 line-clamp-1">
                {exam.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]">
              <Feather className="w-4 h-4 text-[#EA580C]" />
              <span>Đề thi môn Ngữ văn được bảo vệ</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Mỗi đề thi yêu cầu 1 mật khẩu do Giáo viên ({exam.createdBy}) cấp. Mỗi mật khẩu chỉ được sử dụng 1 lần duy nhất để truy cập.
            </p>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-black uppercase text-slate-700">
              Nhập Mật Khẩu Ca Thi <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                autoFocus
                required
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ví dụ: VAN-1234"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-mono font-bold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 focus:outline-hidden uppercase"
              />
            </div>
          </div>

          {/* Error Notice */}
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-medium flex items-start gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Quick helper note */}
          {(exam.passcodes || []).find(p => !p.isUsed) && (
            <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
              <span>Gợi ý mã có sẵn trong đề:</span>
              <button
                type="button"
                onClick={() => {
                  const available = (exam.passcodes || []).find(p => !p.isUsed);
                  if (available) setPasscode(available.code);
                }}
                className="text-[#1E3A8A] font-bold underline cursor-pointer"
              >
                {(exam.passcodes || []).find(p => !p.isUsed)?.code}
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="flex-1 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-95"
            >
              <span>Vào Phòng Thi Ngay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
