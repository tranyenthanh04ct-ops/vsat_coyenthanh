import React from 'react';
import { 
  GraduationCap, 
  UserCheck, 
  BookOpen, 
  FileText, 
  BarChart3, 
  Sparkles,
  Layers,
  Award,
  LogOut,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';
import { UserProfile } from '../types/vsat';

interface NavbarProps {
  currentUser: UserProfile;
  onLogout: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  inExamMode?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onLogout,
  activeTab,
  onSelectTab,
  inExamMode = false,
}) => {
  if (inExamMode) {
    return null; // Exam mode has its own dedicated distraction-free header
  }

  const handleBrandClick = () => {
    if (currentUser.role === 'ADMIN') onSelectTab('admin_dashboard');
    else if (currentUser.role === 'TEACHER') onSelectTab('teacher_dashboard');
    else onSelectTab('student_exams');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-[#004b91] via-[#0f52ba] to-[#f27123] text-white text-xs py-1 px-4 text-center font-medium flex items-center justify-between">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase">
            FPT Education V-SAT
          </span>
          <span className="hidden sm:inline">
            Hệ thống Khảo thí Đánh giá Năng lực Đại học FPT - Cấu trúc Chuẩn 21 Câu / 150 Điểm
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1 opacity-90">
            <Award className="w-3.5 h-3.5 text-amber-300" /> Năm tuyển sinh 2026
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={handleBrandClick}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-[#004b91] to-[#f27123] shadow-md text-white font-black text-xl tracking-tighter">
              F
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#00a04b] rounded-full border-2 border-white"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  V-SAT <span className="text-[#f27123]">FPT</span>
                </span>
                <span className="bg-blue-50 text-[#004b91] text-[10px] font-bold px-1.5 py-0.5 rounded-sm border border-blue-200">
                  {currentUser.role === 'ADMIN' ? 'ADMIN CORE' : 'PORTAL'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-none">
                Hệ thống Thi & Đánh giá Năng lực
              </p>
            </div>
          </div>

          {/* Navigation Links for desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {currentUser.role === 'ADMIN' && (
              <>
                <button
                  onClick={() => onSelectTab('admin_dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'admin_dashboard'
                      ? 'bg-indigo-50 text-indigo-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                  Quản Trị Trung Tâm
                </button>
                <button
                  onClick={() => onSelectTab('teacher_exams')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'teacher_exams'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <FileText className="w-4 h-4 text-[#f27123]" />
                  Quản lý Đề thi
                </button>
                <button
                  onClick={() => onSelectTab('teacher_grading')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'teacher_grading'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <UserCheck className="w-4 h-4 text-[#00a04b]" />
                  Tất cả Bài làm
                </button>
              </>
            )}

            {currentUser.role === 'TEACHER' && (
              <>
                <button
                  onClick={() => onSelectTab('teacher_dashboard')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'teacher_dashboard'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 text-[#004b91]" />
                  Tổng quan Dashboard
                </button>
                <button
                  onClick={() => onSelectTab('teacher_exams')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'teacher_exams'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <FileText className="w-4 h-4 text-[#f27123]" />
                  Quản lý Đề thi (21 Câu)
                </button>
                <button
                  onClick={() => onSelectTab('teacher_grading')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'teacher_grading'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <UserCheck className="w-4 h-4 text-[#00a04b]" />
                  Danh sách Bài nộp & Chấm thi
                </button>
              </>
            )}

            {currentUser.role === 'STUDENT' && (
              <>
                <button
                  onClick={() => onSelectTab('student_exams')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'student_exams'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-[#004b91]" />
                  Phòng thi & Ngân hàng Đề
                </button>
                <button
                  onClick={() => onSelectTab('student_history')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'student_history'
                      ? 'bg-blue-50 text-[#004b91] shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 text-[#f27123]" />
                  Kết quả & Lịch sử Làm bài
                </button>
              </>
            )}

            <button
              onClick={() => onSelectTab('structure_guide')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'structure_guide'
                  ? 'bg-amber-50 text-amber-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-4 h-4 text-amber-600" />
              Cấu trúc Chuẩn V-SAT
            </button>
          </nav>

          {/* User Profile & Logout Button */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2.5 p-1.5 pl-3 bg-slate-100/80 rounded-2xl border border-slate-200/80">
              <div className="text-right">
                <div className="flex items-center justify-end gap-1.5">
                  <span className="text-xs font-black text-slate-800 line-clamp-1">{currentUser.name}</span>
                  <span
                    className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-md ${
                      currentUser.role === 'ADMIN'
                        ? 'bg-indigo-600 text-white'
                        : currentUser.role === 'TEACHER'
                          ? 'bg-[#004b91] text-white'
                          : 'bg-[#f27123] text-white'
                    }`}
                  >
                    {currentUser.role === 'ADMIN' ? 'ADMIN' : currentUser.role === 'TEACHER' ? 'GIÁO VIÊN' : 'HỌC SINH'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono font-semibold">{currentUser.code}</p>
              </div>

              <div className="w-8 h-8 rounded-xl bg-[#00418C] text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
            </div>

            <button
              onClick={onLogout}
              title="Đăng xuất / Đổi tài khoản"
              className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200/80 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-bold">Thoát</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
