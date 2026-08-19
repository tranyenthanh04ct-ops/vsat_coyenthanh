import React, { useState } from 'react';
import { 
  KeyRound, 
  X, 
  Copy, 
  Check, 
  RefreshCw, 
  ShieldCheck, 
  AlertCircle, 
  Clock, 
  UserCheck, 
  Sparkles,
  Lock,
  History,
  Send,
  Feather
} from 'lucide-react';
import { Exam, ExamPasscode } from '../../types/vsat';

interface ExamPasscodeModalProps {
  exam: Exam;
  onClose: () => void;
  onUpdateExamPasscodes: (examId: string, updatedPasscodes: ExamPasscode[]) => void;
}

export const ExamPasscodeModal: React.FC<ExamPasscodeModalProps> = ({
  exam,
  onClose,
  onUpdateExamPasscodes,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [customPrefix, setCustomPrefix] = useState<string>('VAN');

  const passcodes = exam.passcodes || [];
  const activeUnusedPasscode = passcodes.find((p) => !p.isUsed);

  // Generate a random 1-time passcode for literature exam
  const generateNewPasscode = () => {
    const prefix = customPrefix.trim() ? customPrefix.trim().toUpperCase() : 'VAN';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newCode = `${prefix}-${randomNum}`;
    
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newPasscodeObj: ExamPasscode = {
      id: `pc_${Date.now()}`,
      code: newCode,
      createdAt: formattedDate,
      isUsed: false,
      note: 'Mật khẩu ca thi Ngữ văn mới'
    };

    // Prepend new passcode
    const updated = [newPasscodeObj, ...passcodes];
    onUpdateExamPasscodes(exam.id, updated);
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">
                Mật Khẩu Phòng Thi Môn Ngữ Văn (1 Lần Duy Nhất)
              </h2>
              <p className="text-xs text-blue-100">
                {exam.title} ({exam.code})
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Active Passcode Showcase */}
          <div className="bg-gradient-to-b from-blue-50/50 to-orange-50/30 p-5 rounded-3xl border border-blue-100/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-[#1E3A8A] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Mật khẩu đang hoạt động (Chờ Học Sinh Nhập)
              </span>
              <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                Sử dụng 1 lần
              </span>
            </div>

            {activeUnusedPasscode ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-blue-200 shadow-xs">
                <div className="space-y-0.5 text-center sm:text-left">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Mã vào thi:</span>
                  <div className="font-mono text-2xl sm:text-3xl font-black text-[#1E3A8A] tracking-widest">
                    {activeUnusedPasscode.code}
                  </div>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Tạo lúc: {activeUnusedPasscode.createdAt}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleCopy(activeUnusedPasscode.code)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-xl font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                  >
                    {copiedCode === activeUnusedPasscode.code ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-300" /> Đã sao chép!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" /> Sao chép mã
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-center space-y-2">
                <p className="text-xs font-bold text-amber-800">
                  Hiện chưa có mật khẩu khả dụng. Hãy bấm nút tạo mã mới bên dưới để cấp cho học sinh.
                </p>
              </div>
            )}

            {/* Generator Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <input
                type="text"
                value={customPrefix}
                onChange={(e) => setCustomPrefix(e.target.value.toUpperCase())}
                placeholder="Tiền tố (VD: VAN, LOP12)"
                className="w-full sm:w-40 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 uppercase focus:outline-hidden"
              />

              <button
                onClick={generateNewPasscode}
                className="w-full sm:flex-1 py-2.5 px-4 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl font-black text-xs shadow-xs transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Tạo Mật Khẩu Mới Ngay</span>
              </button>
            </div>
          </div>

          {/* Passcode Usage History */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
              <History className="w-4 h-4 text-slate-400" />
              Lịch Sử Mật Khẩu Đã Cấp ({passcodes.length} mã)
            </h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {passcodes.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-4">Chưa có mã nào được tạo.</p>
              ) : (
                passcodes.map((pc, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                      pc.isUsed 
                        ? 'bg-slate-50 border-slate-200 opacity-80' 
                        : 'bg-emerald-50/60 border-emerald-200'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-slate-800">{pc.code}</span>
                        {pc.isUsed ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-700">
                            ĐÃ TIÊU HỦY
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800">
                            CÒN HIỆU LỰC
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400">Tạo: {pc.createdAt}</p>
                    </div>

                    {pc.isUsed && pc.usedByStudentName && (
                      <div className="text-right text-[10px] text-slate-500">
                        <span>Sử dụng bởi: <strong className="text-slate-700">{pc.usedByStudentName}</strong></span>
                        <p className="text-slate-400">{pc.usedAt}</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
