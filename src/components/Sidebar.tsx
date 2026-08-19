import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  BarChart2, 
  Sparkles, 
  GraduationCap, 
  Layers, 
  FileCheck, 
  PlusCircle, 
  Award,
  LogOut,
  ShieldCheck,
  Sliders,
  Activity
} from 'lucide-react';
import { UserProfile } from '../types/vsat';

interface SidebarProps {
  currentUser: UserProfile;
  onLogout: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onCreateExam?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentUser,
  onLogout,
  activeTab,
  onSelectTab,
  onCreateExam,
}) => {
  return (
    <aside className="w-64 bg-[#00418C] text-white hidden lg:flex flex-col p-6 space-y-6 shrink-0 h-screen sticky top-0 overflow-y-auto select-none border-r border-[#003370] z-20">
      {/* Brand Header */}
      <div 
        className="flex items-center space-x-3 cursor-pointer" 
        onClick={() => {
          if (currentUser.role === 'ADMIN') onSelectTab('admin_dashboard');
          else if (currentUser.role === 'TEACHER') onSelectTab('teacher_dashboard');
          else onSelectTab('student_exams');
        }}
      >
        <div className="w-10 h-10 bg-[#F37021] rounded-xl flex items-center justify-center font-black text-xl shadow-md text-white">
          F
        </div>
        <div className="leading-tight">
          <span className="block font-bold text-lg tracking-tight text-white">V-SAT</span>
          <span className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold">
            FPT Education
          </span>
        </div>
      </div>

      {/* Role Badge Indicator */}
      <div className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold text-blue-100 flex items-center justify-between border border-white/10">
        <span className="flex items-center gap-1.5">
          {currentUser.role === 'ADMIN' && (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Quản Trị Hệ Thống
            </>
          )}
          {currentUser.role === 'TEACHER' && (
            <>
              <GraduationCap className="w-3.5 h-3.5 text-[#F37021]" /> Giảng Viên Khảo Thí
            </>
          )}
          {currentUser.role === 'STUDENT' && (
            <>
              <Award className="w-3.5 h-3.5 text-amber-300" /> Thí Sinh V-SAT
            </>
          )}
        </span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#F37021] text-white font-black">
          2026
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5">
        {/* ADMIN ROLE NAVIGATION */}
        {currentUser.role === 'ADMIN' && (
          <>
            <button
              onClick={() => onSelectTab('admin_dashboard')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'admin_dashboard'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-5 h-5 text-indigo-300" />
              <span>Quản Trị Trung Tâm</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_exams')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'teacher_exams'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-5 h-5 text-orange-300" />
              <span>Toàn bộ Đề thi (21 câu)</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_grading')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'teacher_grading'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-5 h-5 text-emerald-300" />
              <span>Tất cả Bài nộp thí sinh</span>
            </button>
          </>
        )}

        {/* TEACHER ROLE NAVIGATION */}
        {currentUser.role === 'TEACHER' && (
          <>
            <button
              onClick={() => onSelectTab('teacher_dashboard')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'teacher_dashboard'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-5 h-5 text-amber-300" />
              <span>Dashboard Giáo Viên</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_exams')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'teacher_exams'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-5 h-5 text-orange-300" />
              <span>Ngân hàng đề 21 câu</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_grading')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'teacher_grading'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-5 h-5 text-emerald-300" />
              <span>Chấm thi & Bài nộp</span>
            </button>
          </>
        )}

        {/* STUDENT ROLE NAVIGATION */}
        {currentUser.role === 'STUDENT' && (
          <>
            <button
              onClick={() => onSelectTab('student_exams')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'student_exams'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-5 h-5 text-amber-300" />
              <span>Phòng thi V-SAT</span>
            </button>

            <button
              onClick={() => onSelectTab('student_history')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
                activeTab === 'student_history'
                  ? 'bg-white/20 text-white shadow-xs font-bold'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-5 h-5 text-emerald-300" />
              <span>Lịch sử & Điểm số</span>
            </button>
          </>
        )}

        <button
          onClick={() => onSelectTab('structure_guide')}
          className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-semibold text-sm transition-all cursor-pointer ${
            activeTab === 'structure_guide'
              ? 'bg-white/20 text-white shadow-xs font-bold'
              : 'text-blue-100 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Layers className="w-5 h-5 text-cyan-300" />
          <span>Cấu trúc chuẩn 21 câu</span>
        </button>
      </nav>

      {/* Quick Action Button for Teacher or Admin */}
      {(currentUser.role === 'TEACHER' || currentUser.role === 'ADMIN') && onCreateExam && (
        <button
          onClick={onCreateExam}
          className="w-full py-3 px-4 bg-[#F37021] hover:bg-[#e0590c] text-white rounded-2xl font-bold text-xs shadow-lg shadow-orange-950/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          Tạo Đề Thi Mới
        </button>
      )}

      {/* Real User Profile Card */}
      <div className="pt-3 border-t border-white/10 space-y-3">
        <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/20 text-amber-300 flex items-center justify-center font-black text-sm border border-white/20 shrink-0">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">
                {currentUser.role === 'ADMIN' ? '🛠️ Quản trị viên' : currentUser.role === 'TEACHER' ? '👨‍🏫 Giáo viên' : '🎓 Thí sinh'}
              </p>
              <p className="font-extrabold text-sm text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-amber-300 font-mono font-bold truncate">
                Mã: {currentUser.code}
              </p>
            </div>
          </div>
          {currentUser.department && (
            <p className="text-[10px] text-blue-200 truncate pt-1 border-t border-white/10">
              {currentUser.department}
            </p>
          )}
        </div>

        <button
          onClick={onLogout}
          className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/15 text-blue-100 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/10"
        >
          <LogOut className="w-3.5 h-3.5 text-rose-300" />
          <span>Đăng xuất / Đổi tài khoản</span>
        </button>
      </div>
    </aside>
  );
};
