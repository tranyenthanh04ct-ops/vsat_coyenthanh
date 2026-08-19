import React from 'react';
import { Feather, LogOut, Menu, User } from 'lucide-react';
import { UserProfile } from '../types/vsat';

interface NavbarProps {
  currentUser: UserProfile;
  onLogout: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onLogout,
  activeTab,
  onSelectTab,
}) => {
  return (
    <header className="bg-[#1E3A8A] text-white px-4 py-3 border-b border-[#1E40AF] flex items-center justify-between shadow-md">
      <div 
        className="flex items-center space-x-2.5 cursor-pointer"
        onClick={() => {
          if (currentUser.role === 'ADMIN') onSelectTab('admin_dashboard');
          else if (currentUser.role === 'TEACHER') onSelectTab('teacher_dashboard');
          else onSelectTab('student_exams');
        }}
      >
        <div className="w-8 h-8 bg-[#EA580C] rounded-xl flex items-center justify-center font-bold text-white shadow-xs">
          <Feather className="w-5 h-5" />
        </div>
        <div>
          <span className="font-black text-sm block leading-none">NGỮ VĂN</span>
          <span className="text-[9px] text-blue-200 uppercase font-bold">Khảo Thí 2026</span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-white truncate max-w-[120px]">{currentUser.name}</p>
          <span className="text-[10px] text-amber-300 font-semibold">{currentUser.role}</span>
        </div>

        <button
          onClick={onLogout}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          title="Đăng xuất"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
