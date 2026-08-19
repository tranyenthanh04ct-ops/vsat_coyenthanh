import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  GraduationCap, 
  FileCheck, 
  PlusCircle, 
  Award,
  LogOut,
  ShieldCheck,
  Feather,
  Sparkles,
  HelpCircle,
  Clock,
  KeyRound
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
    <aside className="w-64 bg-[#1E3A8A] text-white hidden lg:flex flex-col p-6 space-y-6 shrink-0 h-screen sticky top-0 overflow-y-auto select-none border-r border-[#1E40AF] z-20">
      {/* Brand Header */}
      <div 
        className="flex items-center space-x-3 cursor-pointer" 
        onClick={() => {
          if (currentUser.role === 'ADMIN') onSelectTab('admin_dashboard');
          else if (currentUser.role === 'TEACHER') onSelectTab('teacher_dashboard');
          else onSelectTab('student_exams');
        }}
      >
        <div className="w-10 h-10 bg-[#EA580C] rounded-2xl flex items-center justify-center font-black text-xl shadow-md text-white">
          <Feather className="w-6 h-6" />
        </div>
        <div className="leading-tight">
          <span className="block font-black text-lg tracking-tight text-white">NGỮ VĂN</span>
          <span className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">
            Khảo Thí & Luyện Thi
          </span>
        </div>
      </div>

      {/* Role Badge Indicator */}
      <div className="px-3 py-1.5 rounded-2xl bg-white/10 text-xs font-bold text-blue-100 flex items-center justify-between border border-white/10">
        <span className="flex items-center gap-1.5">
          {currentUser.role === 'ADMIN' && (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Quản Trị Hệ Thống
            </>
          )}
          {currentUser.role === 'TEACHER' && (
            <>
              <GraduationCap className="w-3.5 h-3.5 text-amber-300" /> Giáo Viên Ngữ Văn
            </>
          )}
          {currentUser.role === 'STUDENT' && (
            <>
              <Award className="w-3.5 h-3.5 text-amber-300" /> Thí Sinh / Học Sinh
            </>
          )}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EA580C] text-white font-black">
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
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'admin_dashboard'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-300" />
              <span>Quản Trị Trung Tâm</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_exams')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'teacher_exams'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>Tất Cả Đề Thi Ngữ Văn</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_grading')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'teacher_grading'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-4 h-4 text-emerald-300" />
              <span>Tất Cả Bài Nộp Của HS</span>
            </button>
          </>
        )}

        {/* TEACHER ROLE NAVIGATION */}
        {currentUser.role === 'TEACHER' && (
          <>
            <button
              onClick={() => onSelectTab('teacher_dashboard')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'teacher_dashboard'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-amber-300" />
              <span>Quản Lý Đề & Mật Khẩu</span>
            </button>

            <button
              onClick={() => onSelectTab('teacher_grading')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'teacher_grading'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-4 h-4 text-emerald-300" />
              <span>Chấm Điểm Đoạn Văn</span>
            </button>
          </>
        )}

        {/* STUDENT ROLE NAVIGATION */}
        {currentUser.role === 'STUDENT' && (
          <>
            <button
              onClick={() => onSelectTab('student_exams')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'student_exams'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>Danh Sách Đề Khảo Sát</span>
            </button>

            <button
              onClick={() => onSelectTab('student_history')}
              className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
                activeTab === 'student_history'
                  ? 'bg-white/20 text-white shadow-xs'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileCheck className="w-4 h-4 text-emerald-300" />
              <span>Lịch Sử Bài Đã Làm</span>
            </button>
          </>
        )}

        {/* SHARED GENERAL INFO */}
        <div className="pt-3 border-t border-white/10 space-y-1">
          <button
            onClick={() => onSelectTab('structure_guide')}
            className={`w-full p-3 rounded-2xl flex items-center space-x-3 font-bold text-xs transition-all cursor-pointer ${
              activeTab === 'structure_guide'
                ? 'bg-white/20 text-white shadow-xs'
                : 'text-blue-100 hover:bg-white/10 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>Cấu Trúc Đề Môn Ngữ Văn</span>
          </button>
        </div>
      </nav>

      {/* User Info & Logout footer */}
      <div className="pt-4 border-t border-white/10 space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center font-bold text-sm text-white">
            {currentUser.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
            <p className="text-[10px] text-blue-200 font-mono truncate">{currentUser.code || currentUser.email}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-rose-600/80 text-white text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Đăng Xuất</span>
        </button>
      </div>
    </aside>
  );
};
