import React, { useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Award, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2,
  School,
  IdCard,
  Building,
  SlidersHorizontal,
  Code2
} from 'lucide-react';
import { UserProfile, Role } from '../../types/vsat';

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [role, setRole] = useState<Role>('TEACHER');
  const [fullName, setFullName] = useState<string>('');
  const [userCode, setUserCode] = useState<string>('');
  const [departmentOrSchool, setDepartmentOrSchool] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Quick preset loader
  const handleQuickPreset = (presetRole: Role, presetName: string, presetCode: string, presetDept: string) => {
    setRole(presetRole);
    setFullName(presetName);
    setUserCode(presetCode);
    setDepartmentOrSchool(presetDept);
    setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setErrorMessage('Vui lòng nhập Họ và Tên của bạn để tiếp tục.');
      return;
    }

    let defaultCode = '';
    if (role === 'ADMIN') defaultCode = `ADMIN-${Math.floor(100 + Math.random() * 900)}`;
    else if (role === 'TEACHER') defaultCode = `GV-${Math.floor(1000 + Math.random() * 9000)}`;
    else defaultCode = `HS-${Math.floor(100000 + Math.random() * 900000)}`;

    const finalCode = userCode.trim() ? userCode.trim().toUpperCase() : defaultCode;

    let defaultDept = '';
    if (role === 'ADMIN') defaultDept = 'Ban Phát Triển Hệ Thống & Quản Trị V-SAT Core';
    else if (role === 'TEACHER') defaultDept = 'Ban Khảo Thí & Đảm Bảo Chất Lượng FPT';
    else defaultDept = 'Thí sinh tự do';

    const userProfile: UserProfile = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: trimmedName,
      role: role,
      code: finalCode,
      email: `${trimmedName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'user'}@fpt.edu.vn`,
      department: departmentOrSchool.trim() || defaultDept,
      campus: role === 'ADMIN' ? 'FPT Head Office - AI R&D' : 'FPT Education Portal',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(trimmedName)}`,
    };

    onLogin(userProfile);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4 sm:p-6 font-sans text-slate-800">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Visual Column (Bento Gradient Branding) */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#00418C] via-[#005AB5] to-[#F37021] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            {/* Logo Badge */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center font-black text-2xl text-[#00418C] shadow-md">
                F
              </div>
              <div>
                <span className="block font-black text-xl tracking-tight">V-SAT FPT</span>
                <span className="text-[11px] text-blue-200 uppercase tracking-widest font-bold">
                  Education 2026
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5" /> Hệ Thống Khảo Thí 3 Phân Hệ
              </div>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight text-white">
                Khảo Thí Đánh Giá Năng Lực Trực Tuyến
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Hệ thống hỗ trợ 3 vai trò chuyên biệt: Quản trị viên điều phối toàn diện, Giảng viên tạo & chấm đề 21 câu, và Thí sinh thi với mật khẩu bảo mật 1 lần.
              </p>
            </div>

            {/* Quick role highlight pills */}
            <div className="space-y-2 pt-2">
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Người tạo web / Admin</strong>
                  <span className="text-blue-100 text-[11px]">Quản lý người dùng, cấu hình tham số, giám sát audit</span>
                </div>
              </div>

              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-amber-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Giáo viên / Giảng viên</strong>
                  <span className="text-blue-100 text-[11px]">Soạn đề 21 câu, AI quét Word/PDF, tạo mã thi & chấm điểm</span>
                </div>
              </div>

              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <Award className="w-4 h-4 text-orange-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Học sinh / Thí sinh</strong>
                  <span className="text-blue-100 text-[11px]">Nhập mã thi 1 lần, làm bài 4 phần chuẩn 150 điểm, tra cứu điểm</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/20 text-[11px] text-blue-200 flex items-center justify-between">
            <span>Chuẩn FPT 21 câu • 150 điểm</span>
            <span className="font-mono font-bold text-amber-300">V-SAT v2.6 Core</span>
          </div>

          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-5">
            <h1 className="text-2xl font-black text-[#00418C] tracking-tight">
              Đăng Nhập Hệ Thống V-SAT
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Chọn vai trò và nhập họ tên của bạn để đăng nhập với đầy đủ phân quyền.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 3-Way Role Selector */}
            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-2">
                1. Chọn vai trò đăng nhập <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {/* Admin Button */}
                <button
                  type="button"
                  onClick={() => {
                    setRole('ADMIN');
                    setErrorMessage(null);
                  }}
                  className={`p-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
                    role === 'ADMIN'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm ring-2 ring-indigo-200'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <ShieldCheck className={`w-5 h-5 ${role === 'ADMIN' ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="text-[11px] sm:text-xs">Người tạo web (Admin)</span>
                </button>

                {/* Teacher Button */}
                <button
                  type="button"
                  onClick={() => {
                    setRole('TEACHER');
                    setErrorMessage(null);
                  }}
                  className={`p-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
                    role === 'TEACHER'
                      ? 'border-[#00418C] bg-blue-50/80 text-[#00418C] shadow-sm ring-2 ring-blue-200'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <GraduationCap className={`w-5 h-5 ${role === 'TEACHER' ? 'text-[#00418C]' : 'text-slate-400'}`} />
                  <span className="text-[11px] sm:text-xs">Giáo Viên / Giảng Viên</span>
                </button>

                {/* Student Button */}
                <button
                  type="button"
                  onClick={() => {
                    setRole('STUDENT');
                    setErrorMessage(null);
                  }}
                  className={`p-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
                    role === 'STUDENT'
                      ? 'border-[#F37021] bg-orange-50/80 text-[#F37021] shadow-sm ring-2 ring-orange-200'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <Award className={`w-5 h-5 ${role === 'STUDENT' ? 'text-[#F37021]' : 'text-slate-400'}`} />
                  <span className="text-[11px] sm:text-xs">Học Sinh / Thí Sinh</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Fill Presets */}
            <div className="flex items-center gap-2 pt-1 flex-wrap text-[11px] text-slate-500">
              <span className="font-semibold text-slate-400">Gợi ý mẫu:</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('ADMIN', 'Trần Yến Thanh (Creator)', 'SYS-ARCHITECT-01', 'Ban Công Nghệ Khảo Thí FPT')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-750 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                🛠️ Admin / Creator
              </button>
              <button
                type="button"
                onClick={() => handleQuickPreset('TEACHER', 'ThS. Nguyễn Văn Khoa', 'GV-TOAN-042', 'Khoa Toán - Đại học FPT')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-blue-100 hover:text-blue-750 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                👨‍🏫 Thầy Khoa (GV)
              </button>
              <button
                type="button"
                onClick={() => handleQuickPreset('STUDENT', 'Trần Quốc Tuấn', 'HS2026-SE180234', 'THPT Chuyên - Thí sinh tự do')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-orange-100 hover:text-orange-750 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                🎓 Quốc Tuấn (HS)
              </button>
            </div>

            {/* Full Name Input */}
            <div className="space-y-1">
              <label className="block text-xs font-black uppercase text-slate-700">
                2. Họ và Tên <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder={
                    role === 'ADMIN' 
                      ? 'Ví dụ: Kỹ sư Trần Yến Thanh' 
                      : role === 'TEACHER' 
                        ? 'Ví dụ: ThS. Nguyễn Văn Khoa' 
                        : 'Ví dụ: Trần Quốc Tuấn'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#00418C] focus:ring-2 focus:ring-[#00418C]/20 focus:outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Code / SBD Input */}
            <div className="space-y-1">
              <label className="block text-xs font-black uppercase text-slate-700">
                3. {role === 'ADMIN' ? 'Mã Quản Trị Viên' : role === 'TEACHER' ? 'Mã Số Giảng Viên / Cán Bộ' : 'Mã Học Sinh / Số Báo Danh (SBD)'}
              </label>
              <div className="relative">
                <IdCard className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  placeholder={
                    role === 'ADMIN' 
                      ? 'Ví dụ: ADMIN-CORE-01' 
                      : role === 'TEACHER' 
                        ? 'Ví dụ: GV-FPT-042' 
                        : 'Ví dụ: HS2026-SE180421'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#00418C] focus:ring-2 focus:ring-[#00418C]/20 focus:outline-hidden transition-all uppercase"
                />
              </div>
            </div>

            {/* School / Department Input */}
            <div className="space-y-1">
              <label className="block text-xs font-black uppercase text-slate-700">
                4. {role === 'ADMIN' ? 'Bộ Phận / Ban Quản Trị' : role === 'TEACHER' ? 'Bộ Môn / Khoa Giảng Dạy' : 'Trường THPT / Đơn Vị Dự Thi'}
              </label>
              <div className="relative">
                <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={departmentOrSchool}
                  onChange={(e) => setDepartmentOrSchool(e.target.value)}
                  placeholder={
                    role === 'ADMIN'
                      ? 'Ví dụ: Ban Phát Triển & Kiến Trúc Hệ Thống V-SAT'
                      : role === 'TEACHER'
                        ? 'Ví dụ: Khoa Toán - Khảo thí FPT'
                        : 'Ví dụ: THPT FPT Cần Thơ / Lớp 12A1'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#00418C] focus:ring-2 focus:ring-[#00418C]/20 focus:outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-medium animate-in fade-in">
                {errorMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full py-3.5 text-white rounded-2xl font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 cursor-pointer mt-3 ${
                role === 'ADMIN'
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200/60'
                  : role === 'TEACHER'
                    ? 'bg-[#00418C] hover:bg-[#003370] shadow-blue-200/60'
                    : 'bg-[#F37021] hover:bg-[#e0590c] shadow-orange-200/60'
              }`}
            >
              <span>
                {role === 'ADMIN' 
                  ? 'Vào Dashboard Quản Trị Hệ Thống' 
                  : role === 'TEACHER' 
                    ? 'Vào Không Gian Khảo Thí Giáo Viên' 
                    : 'Vào Phòng Thi V-SAT Thí Sinh'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
