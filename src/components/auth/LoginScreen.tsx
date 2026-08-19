import React, { useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Award, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  School, 
  IdCard, 
  Building,
  Feather,
  FileText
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

  // Quick presets for Literature platform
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
    if (role === 'ADMIN') defaultCode = `ADMIN-VAN-${Math.floor(100 + Math.random() * 900)}`;
    else if (role === 'TEACHER') defaultCode = `GV-VAN-${Math.floor(100 + Math.random() * 900)}`;
    else defaultCode = `HS-VAN-${Math.floor(10000 + Math.random() * 90000)}`;

    const finalCode = userCode.trim() ? userCode.trim().toUpperCase() : defaultCode;

    let defaultDept = '';
    if (role === 'ADMIN') defaultDept = 'Ban Khảo Thí & Đảm Bảo Chất Lượng Môn Ngữ Văn';
    else if (role === 'TEACHER') defaultDept = 'Tổ Bộ Môn Ngữ Văn - Trường THPT Chuyên';
    else defaultDept = 'Học sinh Lớp 12 - Ôn thi Đánh giá Năng lực';

    const userProfile: UserProfile = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: trimmedName,
      role: role,
      code: finalCode,
      email: `${trimmedName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'user'}@nguvan.edu.vn`,
      department: departmentOrSchool.trim() || defaultDept,
      campus: role === 'ADMIN' ? 'Hệ Thống Quản Trị Khảo Thí Ngữ Văn' : 'Cổng Khảo Thí Ngữ Văn Trực Tuyến',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(trimmedName)}`,
    };

    onLogin(userProfile);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4 sm:p-6 font-sans text-slate-800">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Visual Column (Branded Literature Theme) */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            {/* Logo Badge */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center font-black text-2xl text-[#1E3A8A] shadow-md">
                <Feather className="w-6 h-6 text-[#1E3A8A]" />
              </div>
              <div>
                <span className="block font-black text-xl tracking-tight">VĂN HỌC 2026</span>
                <span className="text-[11px] text-blue-200 uppercase tracking-widest font-bold">
                  Khảo Thí Môn Ngữ Văn
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5" /> Chuyên Biệt Môn Ngữ Văn
              </div>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight text-white">
                Hệ Thống Khảo Thí & Luyện Thi Ngữ Văn
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Đề thi chuẩn hóa 100% do Giáo viên biên soạn hoặc tải file tự động. Học sinh làm trắc nghiệm biết điểm và lý thuyết vận dụng ngay; bài viết đoạn văn do Giáo viên trực tiếp chấm & phản hồi chi tiết.
              </p>
            </div>

            {/* Quick feature pills */}
            <div className="space-y-2 pt-2">
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-amber-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Đề Giáo Viên Upload</strong>
                  <span className="text-blue-100 text-[11px]">Soạn đề thủ công hoặc tải file Word/PDF tự động nhận diện</span>
                </div>
              </div>

              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Trắc Nghiệm Biết Điểm Ngay</strong>
                  <span className="text-blue-100 text-[11px]">Phản hồi lời khen khi đúng, giải thích khi sai và nêu Lý thuyết vận dụng</span>
                </div>
              </div>

              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/10 text-xs flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-orange-300 shrink-0" />
                <div>
                  <strong className="block text-white font-bold">Đoạn Văn GV Chấm Sau</strong>
                  <span className="text-blue-100 text-[11px]">Giáo viên đọc bài, chấm Rubric và gửi nhận xét tỉ mỉ</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/20 text-[11px] text-blue-200 flex items-center justify-between">
            <span>Cấu trúc: Đọc hiểu (7đ) + Viết đoạn văn (3đ)</span>
            <span className="font-mono font-bold text-amber-300">VĂN-CORE 2026</span>
          </div>

          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-5">
            <h1 className="text-2xl font-black text-[#1E3A8A] tracking-tight">
              Đăng Nhập Cổng Khảo Thí Ngữ Văn
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Chọn vai trò và nhập họ tên để truy cập đúng phân hệ của bạn.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 3-Way Role Selector */}
            <div>
              <label className="block text-xs font-black uppercase text-slate-700 mb-2">
                1. Bạn tham gia với vai trò nào? <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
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
                  <span className="text-[11px] sm:text-xs">Quản Trị Hệ Thống</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRole('TEACHER');
                    setErrorMessage(null);
                  }}
                  className={`p-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
                    role === 'TEACHER'
                      ? 'border-[#1E3A8A] bg-blue-50/80 text-[#1E3A8A] shadow-sm ring-2 ring-blue-200'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <GraduationCap className={`w-5 h-5 ${role === 'TEACHER' ? 'text-[#1E3A8A]' : 'text-slate-400'}`} />
                  <span className="text-[11px] sm:text-xs">Giáo Viên Ngữ Văn</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRole('STUDENT');
                    setErrorMessage(null);
                  }}
                  className={`p-3 rounded-2xl border-2 font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer text-center ${
                    role === 'STUDENT'
                      ? 'border-[#EA580C] bg-orange-50/80 text-[#EA580C] shadow-sm ring-2 ring-orange-200'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <Award className={`w-5 h-5 ${role === 'STUDENT' ? 'text-[#EA580C]' : 'text-slate-400'}`} />
                  <span className="text-[11px] sm:text-xs">Học Sinh / Thí Sinh</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Fill Presets */}
            <div className="flex items-center gap-2 pt-1 flex-wrap text-[11px] text-slate-500">
              <span className="font-semibold text-slate-400">Chọn nhanh mẫu:</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('TEACHER', 'ThS. Nguyễn Thị Thu Hà', 'GV-VAN-042', 'Tổ Ngữ Văn - Trường THPT Chuyên')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-blue-100 hover:text-blue-800 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                👩‍🏫 Cô Thu Hà (GV Văn)
              </button>
              <button
                type="button"
                onClick={() => handleQuickPreset('STUDENT', 'Trần Quốc Tuấn', 'HS-VAN-12A1', 'THPT Chuyên - Lớp 12 Văn')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-orange-100 hover:text-orange-800 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                🎓 Quốc Tuấn (Học sinh)
              </button>
              <button
                type="button"
                onClick={() => handleQuickPreset('ADMIN', 'Trần Yến Thanh (Admin)', 'ADMIN-VAN-01', 'Ban Khảo Thí Ngữ Văn')}
                className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-800 rounded-lg font-medium transition-colors cursor-pointer border border-slate-200/80"
              >
                🛠️ Admin Hệ Thống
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
                    role === 'TEACHER' 
                      ? 'Ví dụ: Cô Nguyễn Thị Thu Hà' 
                      : role === 'STUDENT'
                        ? 'Ví dụ: Trần Quốc Tuấn'
                        : 'Ví dụ: Quản Trị Viên Khảo Thí'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 focus:outline-hidden transition-all"
                />
              </div>
            </div>

            {/* Code Input */}
            <div className="space-y-1">
              <label className="block text-xs font-black uppercase text-slate-700">
                3. {role === 'TEACHER' ? 'Mã Giáo Viên Ngữ Văn' : role === 'STUDENT' ? 'Số Báo Danh / Mã Học Sinh' : 'Mã Quản Trị'}
              </label>
              <div className="relative">
                <IdCard className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  placeholder={
                    role === 'TEACHER' 
                      ? 'Ví dụ: GV-VAN-042' 
                      : role === 'STUDENT'
                        ? 'Ví dụ: HS2026-SE180234'
                        : 'Ví dụ: ADMIN-VAN-01'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 focus:outline-hidden transition-all uppercase"
                />
              </div>
            </div>

            {/* School / Department Input */}
            <div className="space-y-1">
              <label className="block text-xs font-black uppercase text-slate-700">
                4. {role === 'TEACHER' ? 'Tổ Bộ Môn / Trường' : 'Trường THPT / Lớp Học'}
              </label>
              <div className="relative">
                <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={departmentOrSchool}
                  onChange={(e) => setDepartmentOrSchool(e.target.value)}
                  placeholder={
                    role === 'TEACHER'
                      ? 'Ví dụ: Tổ Ngữ Văn - Trường THPT Chuyên'
                      : 'Ví dụ: THPT Chuyên - Lớp 12 Văn'
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/20 focus:outline-hidden transition-all"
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
                    ? 'bg-[#1E3A8A] hover:bg-[#1E40AF] shadow-blue-200/60'
                    : 'bg-[#EA580C] hover:bg-[#C2410C] shadow-orange-200/60'
              }`}
            >
              <span>
                {role === 'ADMIN' 
                  ? 'Vào Quản Trị Hệ Thống Ngữ Văn' 
                  : role === 'TEACHER' 
                    ? 'Vào Phân Hệ Giáo Viên (Tải Đề & Chấm Thi)' 
                    : 'Vào Phòng Thi Ngữ Văn Trực Tuyến'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
