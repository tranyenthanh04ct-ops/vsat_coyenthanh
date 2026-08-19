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
  Send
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
  const [customPrefix, setCustomPrefix] = useState<string>('');

  const passcodes = exam.passcodes || [];
  const activeUnusedPasscode = passcodes.find((p) => !p.isUsed);

  // Generate a random high-entropy passcode
  const generateNewPasscode = () => {
    const prefix = customPrefix.trim() 
      ? customPrefix.trim().toUpperCase() 
      : exam.subject === 'Toán học' 
        ? 'TOAN' 
        : exam.subject === 'Vật lý' 
          ? 'VATLY' 
          : exam.subject === 'Tiếng Anh' 
            ? 'ENG' 
            : 'VSAT';
    
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newCode = `${prefix}-${randomNum}`;
    
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newPasscodeObj: ExamPasscode = {
      code: newCode,
      createdAt: formattedDate,
      isUsed: false,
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
        <div className="p-6 bg-gradient-to-r from-[#00418C] to-[#005AB5] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">
                Mật Khẩu Ca Thi (1 Lần Duy Nhất)
              </h2>
              <p className="text-xs text-blue-100">
                {exam.title} ({exam.code})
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Active Passcode Showcase */}
          <div className="bg-gradient-to-b from-blue-50/50 to-orange-50/30 p-5 rounded-3xl border border-blue-100/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-[#00418C] flex items-center gap-1.5">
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
                  <div className="font-mono text-2xl sm:text-3xl font-black text-[#00418C] tracking-widest">
                    {activeUnusedPasscode.code}
                  </div>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Tạo lúc: {activeUnusedPasscode.createdAt}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleCopy(activeUnusedPasscode.code)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 bg-[#00418C] hover:bg-[#003370] text-white rounded-xl font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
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
              <div className="text-center py-5 bg-white rounded-2xl border border-dashed border-slate-300 space-y-2">
                <Lock className="w-8 h-8 mx-auto text-slate-300" />
                <p className="text-xs font-semibold text-slate-600">
                  Chưa có mật khẩu khả dụng. Tất cả các mã trước đó đã được học sinh sử dụng hoặc hết hạn.
                </p>
                <button
                  onClick={generateNewPasscode}
                  className="px-4 py-2 bg-[#F37021] hover:bg-[#e0590c] text-white rounded-xl font-bold text-xs shadow-xs transition-all inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Tạo mã ngay cho học sinh
                </button>
              </div>
            )}

            {/* Quick Generator Row */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={generateNewPasscode}
                className="w-full sm:w-auto px-4 py-2.5 bg-[#F37021] hover:bg-[#e0590c] text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Tạo mật khẩu mới
              </button>
              <p className="text-[11px] text-slate-500 text-center sm:text-left">
                Khi tạo mã mới, GV gửi mã này cho HS. Mã cũ chưa dùng sẽ được lưu trong lịch sử.
              </p>
            </div>
          </div>

          {/* Passcode History & Usage Audit */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                <History className="w-4 h-4 text-slate-500" /> Lịch sử mật khẩu & Thí sinh đã sử dụng
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {passcodes.length} lượt cấp mã
              </span>
            </div>

            {passcodes.length === 0 ? (
              <div className="text-center py-6 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-400">
                Chưa có lịch sử cấp mật khẩu cho đề này.
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {passcodes.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        item.isUsed ? 'bg-slate-200 text-slate-600' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {item.isUsed ? <Lock className="w-4 h-4" /> : <KeyRound className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-800 text-sm">{item.code}</span>
                          {item.isUsed ? (
                            <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold">
                              Đã dùng (1 lần)
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              Sẵn sàng
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Tạo: {item.createdAt}
                          {item.usedAt && ` • Đã nhập: ${item.usedAt}`}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      {item.isUsed ? (
                        <div className="text-[11px] text-slate-600 font-medium flex items-center gap-1 justify-end">
                          <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                          <span className="truncate max-w-[140px] font-semibold">{item.usedByStudentName || 'Thí sinh'}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleCopy(item.code)}
                          className="text-[11px] font-bold text-[#00418C] hover:underline"
                        >
                          Sao chép
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
            <AlertCircle className="w-5 h-5 text-[#F37021] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Quy tắc bảo mật phòng thi V-SAT FPT:</p>
              <p className="text-amber-800/90 leading-relaxed">
                Mỗi mật khẩu chỉ được chấp nhận cho đúng <strong>01 lượt vào phòng thi</strong>. Sau khi thí sinh bấm &quot;Bắt đầu làm bài&quot;, mật khẩu sẽ tự động bị tiêu hủy (khóa lại) để tránh chia sẻ mã. Lần thi kế tiếp hoặc thí sinh khác bắt buộc phải được GV cấp mật khẩu mới.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#00418C] hover:bg-[#003370] text-white rounded-xl font-bold text-xs shadow-xs transition-all"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
