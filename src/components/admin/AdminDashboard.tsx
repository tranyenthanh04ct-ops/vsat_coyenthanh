import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Sliders, 
  Activity, 
  Database, 
  FileText, 
  Key, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Search, 
  Plus, 
  Lock, 
  Unlock, 
  Download, 
  RefreshCw, 
  Cpu, 
  BarChart3,
  BookOpen,
  GraduationCap,
  Award,
  Layers,
  Settings,
  Flame,
  Check,
  X,
  Clock,
  Server
} from 'lucide-react';
import { 
  Exam, 
  ExamSubmission, 
  UserProfile, 
  SystemAuditLog, 
  SystemConfig, 
  UserAccountItem,
  Role
} from '../../types/vsat';

interface AdminDashboardProps {
  exams: Exam[];
  submissions: ExamSubmission[];
  currentUser: UserProfile;
  onViewExams: () => void;
  onResetSystemData: () => void;
  onExportSystemData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  exams,
  submissions,
  currentUser,
  onViewExams,
  onResetSystemData,
  onExportSystemData,
}) => {
  const [adminTab, setAdminTab] = useState<'overview' | 'users' | 'config' | 'audit' | 'data'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  // Initial mock users list in admin
  const [usersList, setUsersList] = useState<UserAccountItem[]>([
    {
      id: 'usr_admin_01',
      name: currentUser.name || 'Quản Trị Viên FPT',
      email: currentUser.email,
      role: 'ADMIN',
      code: currentUser.code || 'ADMIN-001',
      departmentOrSchool: currentUser.department || 'Ban Quản Trị Hệ Thống V-SAT',
      createdAt: '2026-08-01 08:00',
      status: 'ACTIVE',
    },
    {
      id: 'usr_teacher_01',
      name: 'ThS. Nguyễn Văn Khoa',
      email: 'khoanv@fpt.edu.vn',
      role: 'TEACHER',
      code: 'GV-FPT-042',
      departmentOrSchool: 'Khoa Toán - CNTT FPT',
      createdAt: '2026-08-05 09:30',
      status: 'ACTIVE',
    },
    {
      id: 'usr_teacher_02',
      name: 'Cô Elizabeth Smith',
      email: 'elizabeth@fpt.edu.vn',
      role: 'TEACHER',
      code: 'GV-ENG-108',
      departmentOrSchool: 'Viện Ngôn Ngữ FPT',
      createdAt: '2026-08-07 14:15',
      status: 'ACTIVE',
    },
    {
      id: 'usr_student_01',
      name: 'Trần Quốc Tuấn',
      email: 'tuantqse180234@fpt.edu.vn',
      role: 'STUDENT',
      code: 'HS2026-SE180234',
      departmentOrSchool: 'THPT FPT Cần Thơ',
      createdAt: '2026-08-10 10:20',
      status: 'ACTIVE',
    },
    {
      id: 'usr_student_02',
      name: 'Lê Hoàng Long',
      email: 'longlh@fpt.edu.vn',
      role: 'STUDENT',
      code: 'HS2026-SE180999',
      departmentOrSchool: 'THPT Chuyên Bến Tre',
      createdAt: '2026-08-12 16:45',
      status: 'ACTIVE',
    },
  ]);

  // System Configuration State
  const [config, setConfig] = useState<SystemConfig>({
    appName: 'V-SAT FPT Education Portal 2026',
    standardTotalPoints: 150,
    defaultDurationMinutes: 90,
    autoAiGrading: true,
    enforceOneTimePasscode: true,
    allowReviewAfterSubmit: true,
    systemVersion: '2.6.4-prod',
    geminiModel: 'Gemini 2.5 Flash',
  });

  const [configSavedToast, setConfigSavedToast] = useState(false);

  // System Audit Logs
  const [auditLogs] = useState<SystemAuditLog[]>([
    {
      id: 'log_01',
      timestamp: '2026-08-18 20:30:15',
      action: 'Đăng nhập hệ thống',
      actorName: currentUser.name,
      actorRole: 'ADMIN',
      category: 'AUTH',
      details: `Phiên làm việc quản trị được khởi tạo từ IP nội bộ`,
    },
    {
      id: 'log_02',
      timestamp: '2026-08-18 19:15:22',
      action: 'Tạo mã truy cập phòng thi (1-time passcode)',
      actorName: 'ThS. Nguyễn Văn Khoa',
      actorRole: 'TEACHER',
      category: 'SECURITY',
      details: 'Khởi tạo 10 mã dự thi dùng 1 lần cho Đề Toán 2026',
    },
    {
      id: 'log_03',
      timestamp: '2026-08-18 18:40:05',
      action: 'Học sinh nhập mật khẩu vào thi',
      actorName: 'Trần Quốc Tuấn',
      actorRole: 'STUDENT',
      category: 'SECURITY',
      details: 'Đã xác thực và tiêu hủy mật khẩu 1 lần FPT-MATH-9912',
    },
    {
      id: 'log_04',
      timestamp: '2026-08-18 17:22:11',
      action: 'Chấm điểm tự động hoàn tất',
      actorName: 'V-SAT Auto Grading Engine',
      actorRole: 'ADMIN',
      category: 'GRADING',
      details: 'Chấm xong 36 tiểu mục trắc nghiệm cho bài nộp sub_01 (128.5 / 150)',
    },
    {
      id: 'log_05',
      timestamp: '2026-08-18 16:05:40',
      action: 'Soạn thảo & xuất bản đề thi mới',
      actorName: 'Cô Elizabeth Smith',
      actorRole: 'TEACHER',
      category: 'EXAM',
      details: 'Đã quét tài liệu PDF và xuất bản đề Tiếng Anh V-SAT 21 câu',
    },
  ]);

  // Total Passcodes count across all exams
  const totalPasscodesGenerated = exams.reduce((acc, ex) => acc + (ex.passcodes?.length || 0), 0);
  const totalPasscodesUsed = exams.reduce((acc, ex) => acc + (ex.passcodes?.filter(p => p.isUsed).length || 0), 0);

  // Average score
  const avgScore = submissions.length > 0
    ? (submissions.reduce((acc, s) => acc + s.scores.totalScore, 0) / submissions.length).toFixed(1)
    : '0';

  // Toggle user status
  const handleToggleUserStatus = (userId: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          status: u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE',
        };
      }
      return u;
    }));
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setConfigSavedToast(true);
    setTimeout(() => setConfigSavedToast(false), 3000);
  };

  const filteredUsers = usersList.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Bento Header for Admin */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-[#00418C] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-indigo-300 border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Phân Hệ Dành Cho Người Tạo Web / Quản Trị Hệ Thống</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
              Trung Tâm Điều Hành Toàn Hệ Thống V-SAT
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Xin chào, <strong className="text-amber-300">{currentUser.name}</strong> ({currentUser.code}). Bạn có toàn quyền giám sát tài khoản, quản trị đề thi chuẩn 21 câu, cấu hình tiêu chí chấm điểm 150 điểm và nhật ký an ninh phòng thi.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onExportSystemData}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border border-white/20 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
            >
              <Download className="w-4 h-4 text-cyan-300" />
              <span>Xuất Dữ Liệu JSON</span>
            </button>
            <button
              onClick={onResetSystemData}
              className="px-4 py-2.5 bg-rose-600/80 hover:bg-rose-600 text-white rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-rose-900/30 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Khôi Phục Mẫu</span>
            </button>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Admin Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setAdminTab('overview')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
            adminTab === 'overview'
              ? 'bg-[#00418C] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Tổng Quan Hệ Thống</span>
        </button>

        <button
          onClick={() => setAdminTab('users')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
            adminTab === 'users'
              ? 'bg-[#00418C] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Quản Lý Người Dùng ({usersList.length})</span>
        </button>

        <button
          onClick={() => setAdminTab('config')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
            adminTab === 'config'
              ? 'bg-[#00418C] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Cấu Hình V-SAT 2026</span>
        </button>

        <button
          onClick={() => setAdminTab('audit')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
            adminTab === 'audit'
              ? 'bg-[#00418C] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Nhật Ký Hoạt Động (Audit)</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW BENTO */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          {/* Master 4 Bento Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Tổng Đề Thi Chuẩn</span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#00418C] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{exams.length}</span>
                <span className="text-xs font-semibold text-emerald-600">Đã phát hành</span>
              </div>
              <p className="text-[11px] text-slate-400">Gồm đủ 4 phần • 21 câu • 150 điểm</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Lượt Thí Sinh Thi</span>
                <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#F37021] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{submissions.length}</span>
                <span className="text-xs font-semibold text-blue-600">Bài thi đã nộp</span>
              </div>
              <p className="text-[11px] text-slate-400">Điểm TB: <strong className="text-slate-800">{avgScore} / 150</strong></p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Mật Khẩu 1 Lần (Passcodes)</span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">{totalPasscodesGenerated}</span>
                <span className="text-xs font-semibold text-slate-500">Đã dùng: {totalPasscodesUsed}</span>
              </div>
              <p className="text-[11px] text-slate-400">Tự động tiêu hủy sau 1 lần vào phòng</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Trạng Thái AI Core</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-emerald-600">Hoạt Động</span>
                <span className="text-xs font-semibold text-slate-500">v2.6</span>
              </div>
              <p className="text-[11px] text-slate-400">Quét đề Word/PDF & chấm bài luận sẵn sàng</p>
            </div>
          </div>

          {/* Quick System Architecture Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#00418C]" />
                  <span>Cấu Trúc Đề Thi Chuẩn Hóa V-SAT FPT 2026</span>
                </h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#00418C]">
                  Tổng 150 Điểm
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#00418C]">Phần 1: Đúng / Sai</span>
                    <span className="text-xs font-bold text-slate-700">54 Điểm (36%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    9 câu lớn (Câu 1 - Câu 9), mỗi câu có 4 tiểu mục a, b, c, d (Tổng 36 tiểu mục).
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Điểm lũy tiến: 1 đúng = 1đ | 2 đúng = 2đ | 3 đúng = 3đ | 4 đúng = 6đ
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-600">Phần 2: Ghép Hợp</span>
                    <span className="text-xs font-bold text-slate-700">30 Điểm (20%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    5 câu lớn (Câu 10 - Câu 14), mỗi câu gồm 4 cặp ghép (Tổng 20 tiểu mục ghép).
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Mỗi cặp ghép chuẩn xác: +1.5 điểm
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-indigo-600">Phần 3: Trắc Nghiệm Nhóm</span>
                    <span className="text-xs font-bold text-slate-700">36 Điểm (24%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    6 chùm ngữ liệu (Câu 15 - Câu 20), gồm 24 câu hỏi con A/B/C/D dựa trên biểu đồ/bài đọc.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Mỗi câu trắc nghiệm đúng: +1.5 điểm
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-600">Phần 4: Tự Luận & Đánh Giá</span>
                    <span className="text-xs font-bold text-slate-700">30 Điểm (20%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    1 bài toán thực tế / nghị luận tư duy (Câu 21) có Rubric 4 tiêu chí rõ ràng.
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Hỗ trợ AI chấm sơ bộ + Giáo viên thẩm định
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Live System Monitor */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                  <Server className="w-5 h-5 text-emerald-600" />
                  <span>Hạ Tầng & Bảo Mật</span>
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Quy tắc Mật khẩu 1 lần:</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đang bật
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Phân hệ AI OCR (PDF/Word):</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sẵn sàng
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Tự động lưu bài làm (Auto-save):</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Realtime 5s
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={onViewExams}
                  className="w-full py-2.5 px-4 bg-[#00418C] hover:bg-[#003370] text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Xem Ngân Hàng {exams.length} Đề Thi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: USER MANAGEMENT */}
      {adminTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#00418C]" />
                <span>Danh Sách Người Dùng & Phân Quyền Hệ Thống</span>
              </h2>
              <p className="text-xs text-slate-500">
                Quản lý các tài khoản Giáo viên, Học sinh và Quản trị viên trong hệ thống V-SAT.
              </p>
            </div>

            {/* Filter and Search */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm theo tên, mã, email..."
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-[#00418C]/20"
                />
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
              >
                <option value="ALL">Tất cả vai trò</option>
                <option value="ADMIN">Người tạo web (Admin)</option>
                <option value="TEACHER">Giáo viên</option>
                <option value="STUDENT">Học sinh</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Người dùng</th>
                  <th className="p-3.5">Vai trò</th>
                  <th className="p-3.5">Mã số</th>
                  <th className="p-3.5">Đơn vị / Bộ môn</th>
                  <th className="p-3.5">Trạng thái</th>
                  <th className="p-3.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <strong className="block text-slate-900 font-bold">{u.name}</strong>
                          <span className="text-[11px] text-slate-400">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-extrabold text-[10px] ${
                          u.role === 'ADMIN'
                            ? 'bg-indigo-100 text-indigo-800'
                            : u.role === 'TEACHER'
                              ? 'bg-blue-100 text-[#00418C]'
                              : 'bg-orange-100 text-[#F37021]'
                        }`}
                      >
                        {u.role === 'ADMIN' && '🛠️ Admin'}
                        {u.role === 'TEACHER' && '👨‍🏫 Giáo viên'}
                        {u.role === 'STUDENT' && '🎓 Học sinh'}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono font-bold text-slate-700">
                      {u.code}
                    </td>
                    <td className="p-3.5 text-slate-600">
                      {u.departmentOrSchool}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold text-[10px] ${
                          u.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {u.status === 'ACTIVE' ? 'Hoạt động' : 'Đã khóa'}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleToggleUserStatus(u.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-colors cursor-pointer inline-flex items-center gap-1 ${
                          u.status === 'ACTIVE'
                            ? 'bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600'
                            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {u.status === 'ACTIVE' ? (
                          <>
                            <Lock className="w-3 h-3" /> Khóa
                          </>
                        ) : (
                          <>
                            <Unlock className="w-3 h-3" /> Mở
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SYSTEM CONFIGURATION */}
      {adminTab === 'config' && (
        <form onSubmit={handleSaveConfig} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-[#00418C]" />
                <span>Cấu Hình Quy Chuẩn V-SAT & Hệ Thống</span>
              </h2>
              <p className="text-xs text-slate-500">
                Điều chỉnh các tham số cốt lõi của kỳ thi đánh giá năng lực V-SAT 2026.
              </p>
            </div>

            {configSavedToast && (
              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
                <Check className="w-4 h-4" /> Đã lưu tham số thành công!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Tên Cổng Khảo Thí</label>
              <input
                type="text"
                value={config.appName}
                onChange={(e) => setConfig({ ...config, appName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Tổng Điểm Chuẩn Hóa</label>
              <input
                type="number"
                disabled
                value={config.standardTotalPoints}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-2xl text-xs font-bold text-slate-500 cursor-not-allowed"
              />
              <span className="text-[10px] text-slate-400">Cố định 150 điểm theo đề án tuyển sinh FPT 2026</span>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Thời Lượng Mặc Định (Phút)</label>
              <select
                value={config.defaultDurationMinutes}
                onChange={(e) => setConfig({ ...config, defaultDurationMinutes: Number(e.target.value) })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800"
              >
                <option value={60}>60 Phút (Đề thi thử nhanh)</option>
                <option value={90}>90 Phút (Chuẩn bài thi V-SAT tiêu chuẩn)</option>
                <option value={120}>120 Phút (Bài thi tổng hợp chuyên sâu)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Mô Hình AI Khảo Thí</label>
              <select
                value={config.geminiModel}
                onChange={(e) => setConfig({ ...config, geminiModel: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800"
              >
                <option value="Gemini 2.5 Flash">Gemini 2.5 Flash (Tốc độ quét nhanh, khuyến nghị)</option>
                <option value="Gemini 2.5 Pro">Gemini 2.5 Pro (Độ chính xác tự luận nâng cao)</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-black uppercase text-slate-600 tracking-wider">
              Tùy chọn Bảo mật & Tự động hóa
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.enforceOneTimePasscode}
                  onChange={(e) => setConfig({ ...config, enforceOneTimePasscode: e.target.checked })}
                  className="w-4 h-4 text-[#00418C] rounded-sm"
                />
                <div>
                  <strong className="block text-xs text-slate-800 font-bold">Bắt buộc Mật khẩu 1 lần</strong>
                  <span className="text-[11px] text-slate-500">Mỗi mã chỉ dùng được 1 lần và tự động hủy</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.autoAiGrading}
                  onChange={(e) => setConfig({ ...config, autoAiGrading: e.target.checked })}
                  className="w-4 h-4 text-[#00418C] rounded-sm"
                />
                <div>
                  <strong className="block text-xs text-slate-800 font-bold">Tự động chấm điểm trắc nghiệm</strong>
                  <span className="text-[11px] text-slate-500">Chấm ngay 36 tiểu mục T/F, Matching, Grouped MCQ</span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-[#00418C] hover:bg-[#003370] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Lưu Cấu Hình Hệ Thống</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {adminTab === 'audit' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#00418C]" />
              <span>Nhật Ký An Toàn & Hoạt Động (Audit Trail)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Ghi nhận theo thời gian thực mọi hành động đăng nhập, tạo đề, cấp mật khẩu và nộp bài thi.
            </p>
          </div>

          <div className="space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#00418C] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900 font-bold">{log.action}</strong>
                      <span className="px-2 py-0.2 rounded-md bg-white border border-slate-200 font-mono text-[10px] text-slate-600">
                        {log.category}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] mt-0.5">{log.details}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="block font-bold text-slate-800 text-[11px]">
                    {log.actorName} ({log.actorRole})
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
