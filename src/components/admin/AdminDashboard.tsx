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
  Server,
  Trash2,
  Edit,
  Feather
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
  onCreateExam?: () => void;
  onEditExam?: (exam: Exam) => void;
  onDeleteExam?: (examId: string) => void;
  onResetSystemData: () => void;
  onExportSystemData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  exams,
  submissions,
  currentUser,
  onViewExams,
  onCreateExam,
  onEditExam,
  onDeleteExam,
  onResetSystemData,
  onExportSystemData,
}) => {
  const [adminTab, setAdminTab] = useState<'overview' | 'exams' | 'users' | 'config' | 'audit' | 'data'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [examToDelete, setExamToDelete] = useState<Exam | null>(null);

  // Initial mock users list in admin
  const [usersList, setUsersList] = useState<UserAccountItem[]>([
    {
      id: 'usr_admin_01',
      name: currentUser.name || 'Quản Trị Viên Khảo Thí',
      email: currentUser.email,
      role: 'ADMIN',
      code: currentUser.code || 'ADMIN-VAN-001',
      departmentOrSchool: currentUser.department || 'Ban Quản Trị Khảo Thí Ngữ Văn',
      createdAt: '2026-08-01 08:00',
      status: 'ACTIVE',
    },
    {
      id: 'usr_teacher_01',
      name: 'ThS. Nguyễn Thị Thu Hà',
      email: 'thuha.nguyen@nguvan.edu.vn',
      role: 'TEACHER',
      code: 'GV-VAN-042',
      departmentOrSchool: 'Tổ Ngữ Văn - Trường THPT Chuyên',
      createdAt: '2026-08-05 09:30',
      status: 'ACTIVE',
    },
    {
      id: 'usr_teacher_02',
      name: 'ThS. Lê Hoàng Nam',
      email: 'hoangnam.le@nguvan.edu.vn',
      role: 'TEACHER',
      code: 'GV-VAN-108',
      departmentOrSchool: 'Khoa Sư Phạm Ngữ Văn',
      createdAt: '2026-08-07 14:15',
      status: 'ACTIVE',
    },
    {
      id: 'usr_student_01',
      name: 'Trần Quốc Tuấn',
      email: 'quoctuan.tran@nguvan.edu.vn',
      role: 'STUDENT',
      code: 'HS-VAN-12A1',
      departmentOrSchool: 'THPT Chuyên - Lớp 12 Văn',
      createdAt: '2026-08-10 10:20',
      status: 'ACTIVE',
    },
    {
      id: 'usr_student_02',
      name: 'Lê Hoàng Long',
      email: 'hoanglong.le@nguvan.edu.vn',
      role: 'STUDENT',
      code: 'HS-VAN-12A2',
      departmentOrSchool: 'THPT Chuyên Lê Hồng Phong',
      createdAt: '2026-08-12 16:45',
      status: 'ACTIVE',
    },
  ]);

  // System Configuration State
  const [config, setConfig] = useState<SystemConfig>({
    appName: 'Hệ Thống Khảo Thí & Luyện Thi Môn Ngữ Văn 2026',
    standardTotalPoints: 10.0,
    defaultDurationMinutes: 60,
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
      actorName: 'ThS. Nguyễn Thị Thu Hà',
      actorRole: 'TEACHER',
      category: 'SECURITY',
      details: 'Khởi tạo 10 mã dự thi dùng 1 lần cho Đề Ngữ Văn 2026',
    },
    {
      id: 'log_03',
      timestamp: '2026-08-18 18:40:05',
      action: 'Học sinh nhập mật khẩu vào thi',
      actorName: 'Trần Quốc Tuấn',
      actorRole: 'STUDENT',
      category: 'SECURITY',
      details: 'Đã xác thực và tiêu hủy mật khẩu 1 lần VAN-CODE-8912',
    },
    {
      id: 'log_04',
      timestamp: '2026-08-18 17:10:00',
      action: 'Tự động chấm trắc nghiệm & Lý thuyết vận dụng',
      actorName: 'Hệ Thống Khảo Thí Tự Động',
      actorRole: 'ADMIN',
      category: 'GRADING',
      details: 'Chấm 7 câu trắc nghiệm Đọc hiểu, đạt 6.0/7.0đ và tạo phản hồi sư phạm',
    },
    {
      id: 'log_05',
      timestamp: '2026-08-18 16:00:12',
      action: 'Giáo viên chấm bài viết đoạn văn 200 chữ',
      actorName: 'ThS. Nguyễn Thị Thu Hà',
      actorRole: 'TEACHER',
      category: 'GRADING',
      details: 'Đã chấm bài viết cho thí sinh Trần Quốc Tuấn: 2.5/3.0đ theo Rubric',
    },
  ]);

  // Modal new user state
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'STUDENT' as Role,
    code: '',
    departmentOrSchool: '',
  });

  const handleToggleUserStatus = (userId: string) => {
    setUsersList((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        return {
          ...u,
          status: u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE',
        };
      })
    );
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name.trim()) return;

    const created: UserAccountItem = {
      id: `usr_${Date.now()}`,
      name: newUser.name.trim(),
      email: newUser.email.trim() || `${newUser.name.toLowerCase().replace(/\s+/g, '')}@nguvan.edu.vn`,
      role: newUser.role,
      code: newUser.code.trim() || `${newUser.role === 'TEACHER' ? 'GV-VAN' : newUser.role === 'ADMIN' ? 'ADMIN-VAN' : 'HS-VAN'}-${Math.floor(100 + Math.random() * 900)}`,
      departmentOrSchool: newUser.departmentOrSchool.trim() || 'Trường THPT Chuyên',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'ACTIVE',
    };

    setUsersList([created, ...usersList]);
    setShowAddUserModal(false);
    setNewUser({
      name: '',
      email: '',
      role: 'STUDENT',
      code: '',
      departmentOrSchool: '',
    });
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setConfigSavedToast(true);
    setTimeout(() => setConfigSavedToast(false), 3000);
  };

  const filteredUsers = usersList.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const totalCompletedSubmissions = submissions.filter((s) => s.status === 'GRADED');
  const avgScore =
    totalCompletedSubmissions.length > 0
      ? (
          totalCompletedSubmissions.reduce((sum, s) => sum + s.scores.totalScore, 0) /
          totalCompletedSubmissions.length
        ).toFixed(1)
      : '0.0';

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#047857] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" /> Bảng Điều Khiển Quản Trị Hệ Thống
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Trung Tâm Quản Trị Khảo Thí Ngữ Văn
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
            Giám sát vận hành toàn bộ đề thi môn Ngữ văn, danh sách tài khoản người dùng, nhật ký an toàn khảo thí và thiết lập quy chuẩn hệ thống.
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto relative z-10 shrink-0">
          {onCreateExam && (
            <button
              onClick={onCreateExam}
              className="px-5 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-2xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo Đề Thi Mới</span>
            </button>
          )}

          <button
            onClick={onExportSystemData}
            className="px-5 py-3 bg-white hover:bg-blue-50 text-[#1E3A8A] rounded-2xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
          >
            <Download className="w-4 h-4 text-[#047857]" />
            <span>Sao Lưu Dữ Liệu (JSON)</span>
          </button>
        </div>

        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        <button
          onClick={() => setAdminTab('overview')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'overview'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Tổng Quan Khảo Thí</span>
        </button>

        <button
          onClick={() => setAdminTab('exams')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'exams'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Quản Lý Đề Thi ({exams.length})</span>
        </button>

        <button
          onClick={() => setAdminTab('users')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'users'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Tài Khoản & Phân Quyền ({usersList.length})</span>
        </button>

        <button
          onClick={() => setAdminTab('config')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'config'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Cấu Hình Quy Chuẩn</span>
        </button>

        <button
          onClick={() => setAdminTab('audit')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'audit'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Nhật Ký Bảo Mật (Audit Log)</span>
        </button>

        <button
          onClick={() => setAdminTab('data')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            adminTab === 'data'
              ? 'bg-[#1E3A8A] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Sao Lưu & Khôi Phục</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Tổng Số Đề Ngữ Văn</span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-800">{exams.length}</span>
                <span className="text-xs font-semibold text-emerald-600">Hoạt động</span>
              </div>
              <p className="text-[11px] text-slate-400">100% đề do Giáo viên biên soạn/upload</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Lượt Làm Bài Thi</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileCheckIcon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-800">{submissions.length}</span>
                <span className="text-xs font-semibold text-slate-500">Lượt nộp</span>
              </div>
              <p className="text-[11px] text-slate-400">Đã biết điểm trắc nghiệm ngay</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Mật Khẩu Độc Nhất</span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-600">Bảo Mật Cao</span>
                <span className="text-xs font-semibold text-slate-500">1-Time OTP</span>
              </div>
              <p className="text-[11px] text-slate-400">Tự động tiêu hủy sau 1 lần vào phòng</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-bold uppercase tracking-wider">Điểm TB Hệ Thống</span>
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-purple-700">{avgScore}</span>
                <span className="text-xs font-semibold text-slate-500">/ 10.0đ</span>
              </div>
              <p className="text-[11px] text-slate-400">Đọc hiểu 7đ + Đoạn văn 3đ</p>
            </div>
          </div>

          {/* Quick System Architecture Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#1E3A8A]" />
                  <span>Cấu Trúc Khảo Thí & Đánh Giá Môn Ngữ Văn 2026</span>
                </h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#1E3A8A]">
                  Tổng Điểm: 10.0 Điểm
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#1E3A8A]">Phần I: Đọc Hiểu & Tiếng Việt</span>
                    <span className="text-xs font-bold text-blue-900">7.0 Điểm (70%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    7 câu trắc nghiệm khách quan 4 phương án (A, B, C, D) dựa trên toàn văn ngữ liệu đọc hiểu do Giáo viên cung cấp.
                  </p>
                  <div className="text-[11px] text-emerald-700 font-bold">
                    ✓ Biết điểm ngay kèm Lời khen, Giải thích chi tiết và Lý thuyết vận dụng
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#EA580C]">Phần II: Viết Đoạn Văn Nghị Luận</span>
                    <span className="text-xs font-bold text-orange-950">3.0 Điểm (30%)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    1 đoạn văn nghị luận khoảng 200 chữ tích hợp bộ đếm số từ trực tiếp; Giáo viên trực tiếp đọc, chấm và gửi nhận xét.
                  </p>
                  <div className="text-[11px] text-orange-800 font-bold">
                    ✓ Chấm theo Rubric 4 tiêu chí rõ ràng (Cấu trúc, Vấn đề, Luận điểm, Chính tả & Sáng tạo)
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Live System Monitor */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-2">
                  <Server className="w-5 h-5 text-emerald-600" />
                  <span>Hạ Tầng & An Toàn Khảo Thí</span>
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Quy tắc Mật khẩu 1 lần (OTP):</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đang bật
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Bộ nhận diện tài liệu Word/PDF:</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sẵn sàng
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                    <span className="text-slate-600">Chấm điểm sư phạm tự động:</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Realtime
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => setAdminTab('exams')}
                  className="w-full py-2.5 px-4 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Quản Lý {exams.length} Đề Thi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXAMS MANAGEMENT (CRUD) */}
      {adminTab === 'exams' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
                <span>Quản Lý & Phê Duyệt Ngân Hàng Đề Thi Ngữ Văn</span>
              </h2>
              <p className="text-xs text-slate-500">
                Thêm mới, chỉnh sửa nội dung hoặc xóa đề thi trong hệ thống.
              </p>
            </div>

            {onCreateExam && (
              <button
                onClick={onCreateExam}
                className="px-4 py-2.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm Đề Thi Mới</span>
              </button>
            )}
          </div>

          {/* Exam Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px] bg-slate-50">
                  <th className="p-3.5 rounded-l-xl">Mã Đề</th>
                  <th className="p-3.5">Tên Đề Thi & Ngữ Liệu</th>
                  <th className="p-3.5">Người Biên Soạn</th>
                  <th className="p-3.5 text-center">Thời Lượng</th>
                  <th className="p-3.5 text-center">Trắc Nghiệm / Đoạn Văn</th>
                  <th className="p-3.5 text-center">Lượt Nộp</th>
                  <th className="p-3.5 text-right rounded-r-xl">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {exams.map((exam) => {
                  const examSubmissions = submissions.filter((s) => s.examId === exam.id);
                  return (
                    <tr key={exam.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-mono font-bold text-[#1E3A8A]">
                        {exam.code}
                      </td>
                      <td className="p-3.5 max-w-xs">
                        <strong className="block text-slate-900 font-bold">{exam.title}</strong>
                        <span className="text-[11px] text-slate-500 line-clamp-1">
                          Ngữ liệu: {exam.readingPassage.title} ({exam.readingPassage.author || 'Tác giả'})
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className="font-semibold text-slate-700">{exam.createdBy}</span>
                      </td>
                      <td className="p-3.5 text-center font-mono">
                        {exam.durationMinutes} phút
                      </td>
                      <td className="p-3.5 text-center">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1E3A8A] font-bold">
                          {exam.questions.length} câu (7đ)
                        </span>
                        <span className="ml-1 text-slate-400">+ 1 đoạn (3đ)</span>
                      </td>
                      <td className="p-3.5 text-center font-bold text-emerald-700">
                        {examSubmissions.length} bài
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {onEditExam && (
                            <button
                              onClick={() => onEditExam(exam)}
                              title="Chỉnh sửa đề thi"
                              className="p-2 text-blue-700 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                          )}
                          {onDeleteExam && (
                            <button
                              onClick={() => setExamToDelete(exam)}
                              title="Xóa đề thi"
                              className="p-2 text-rose-600 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: USER MANAGEMENT */}
      {adminTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#1E3A8A]" />
                <span>Danh Sách Người Dùng & Phân Quyền Hệ Thống</span>
              </h2>
              <p className="text-xs text-slate-500">
                Quản lý các tài khoản Giáo viên, Học sinh và Quản trị viên trong hệ thống môn Ngữ văn.
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm theo tên, mã hoặc email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-hidden w-56"
                />
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
              >
                <option value="ALL">Tất cả vai trò</option>
                <option value="ADMIN">Quản Trị Viên (Admin)</option>
                <option value="TEACHER">Giáo Viên Ngữ Văn</option>
                <option value="STUDENT">Học Sinh / Thí Sinh</option>
              </select>

              <button
                onClick={() => setShowAddUserModal(true)}
                className="px-3.5 py-2 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm Tài Khoản</span>
              </button>
            </div>
          </div>

          {/* User Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px] bg-slate-50">
                  <th className="p-3.5 rounded-l-xl">Họ Và Tên</th>
                  <th className="p-3.5">Mã Định Danh</th>
                  <th className="p-3.5">Vai Trò</th>
                  <th className="p-3.5">Đơn Vị / Trường</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5 text-center">Trạng Thái</th>
                  <th className="p-3.5 text-right rounded-r-xl">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 text-[#1E3A8A] flex items-center justify-center font-black text-[11px]">
                        {u.name.charAt(0)}
                      </div>
                      {u.name}
                    </td>
                    <td className="p-3.5 font-mono font-bold text-[#1E3A8A]">{u.code}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          u.role === 'ADMIN'
                            ? 'bg-purple-100 text-purple-700'
                            : u.role === 'TEACHER'
                            ? 'bg-blue-100 text-[#1E3A8A]'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {u.role === 'ADMIN' ? 'Quản Trị Viên' : u.role === 'TEACHER' ? 'Giáo Viên' : 'Học Sinh'}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600">{u.departmentOrSchool}</td>
                    <td className="p-3.5 text-slate-500 font-mono">{u.email}</td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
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
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          u.status === 'ACTIVE'
                            ? 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
                            : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'
                        }`}
                        title={u.status === 'ACTIVE' ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
                      >
                        {u.status === 'ACTIVE' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4 text-emerald-600" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: CONFIGURATION */}
      {adminTab === 'config' && (
        <form onSubmit={handleSaveConfig} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-[#1E3A8A]" />
                <span>Cấu Hình Quy Chuẩn Khảo Thí Ngữ Văn</span>
              </h2>
              <p className="text-xs text-slate-500">
                Điều chỉnh các tham số cốt lõi của kỳ thi đánh giá năng lực môn Ngữ văn 2026.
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
              <span className="text-[10px] text-slate-400">Chuẩn thang điểm 10.0 (Đọc hiểu 7đ + Viết đoạn văn 3đ)</span>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Thời Lượng Mặc Định (Phút)</label>
              <select
                value={config.defaultDurationMinutes}
                onChange={(e) => setConfig({ ...config, defaultDurationMinutes: Number(e.target.value) })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800"
              >
                <option value={45}>45 Phút (Khảo sát nhanh)</option>
                <option value={60}>60 Phút (Chuẩn bài thi Đọc hiểu & Đoạn văn)</option>
                <option value={90}>90 Phút (Bài thi tổng hợp nâng cao)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Mô Hình AI Khảo Thí</label>
              <select
                value={config.geminiModel}
                onChange={(e) => setConfig({ ...config, geminiModel: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800"
              >
                <option value="Gemini 2.5 Flash">Gemini 2.5 Flash (Tốc độ phân tích tài liệu siêu nhanh)</option>
                <option value="Gemini 2.5 Pro">Gemini 2.5 Pro (Độ sâu phân tích tự luận văn học)</option>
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
                  className="w-4 h-4 text-[#1E3A8A] rounded-sm"
                />
                <div>
                  <strong className="block text-xs text-slate-800 font-bold">Bắt buộc Mật khẩu 1 lần (OTP)</strong>
                  <span className="text-[11px] text-slate-500">Mỗi mã chỉ dùng được 1 lần và tự động hủy sau khi vào đề</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.autoAiGrading}
                  onChange={(e) => setConfig({ ...config, autoAiGrading: e.target.checked })}
                  className="w-4 h-4 text-[#1E3A8A] rounded-sm"
                />
                <div>
                  <strong className="block text-xs text-slate-800 font-bold">Tự động chấm trắc nghiệm & Lý thuyết</strong>
                  <span className="text-[11px] text-slate-500">Hiển thị điểm ngay kèm Lời khen ngợi & Lý thuyết vận dụng</span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Lưu Cấu Hình Hệ Thống</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 5: AUDIT LOGS */}
      {adminTab === 'audit' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#1E3A8A]" />
              <span>Nhật Ký An Toàn & Hoạt Động (Audit Trail)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Ghi nhận theo thời gian thực mọi hành động đăng nhập, tạo đề, cấp mật khẩu một lần và nộp bài thi.
            </p>
          </div>

          <div className="space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#1E3A8A] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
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

      {/* TAB 6: DATA BACKUP & RESTORE */}
      {adminTab === 'data' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-[#1E3A8A]" />
              <span>Quản Trị Cơ Sở Dữ Liệu & Sao Lưu</span>
            </h2>
            <p className="text-xs text-slate-500">
              Xuất tệp dữ liệu dự phòng hoặc khôi phục dữ liệu gốc môn Ngữ văn khi cần thiết.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Xuất Tệp Dữ Liệu (Backup)</h3>
                  <p className="text-xs text-slate-500">Tải về toàn bộ đề thi, câu hỏi và bài làm của học sinh dưới dạng JSON.</p>
                </div>
              </div>
              <button
                onClick={onExportSystemData}
                className="w-full py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <Download className="w-4 h-4 text-emerald-600" />
                <span>Tải Bản Sao Lưu JSON</span>
              </button>
            </div>

            <div className="p-5 rounded-3xl bg-rose-50/50 border border-rose-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-rose-900 text-sm">Khôi Phục Dữ Liệu Gốc</h3>
                  <p className="text-xs text-rose-700">Khôi phục lại toàn bộ ngân hàng đề và bài nộp mẫu Ngữ văn ban đầu.</p>
                </div>
              </div>
              <button
                onClick={onResetSystemData}
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Khôi Phục Dữ Liệu Mẫu</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Exam Confirmation Modal */}
      {examToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-slate-900">Xác Nhận Xóa Đề Thi</h3>
              <p className="text-xs text-slate-500">
                Bạn có chắc chắn muốn xóa vĩnh viễn đề thi: <br />
                <strong className="text-slate-800 font-bold">"{examToDelete.title}"</strong> ({examToDelete.code})?
              </p>
            </div>
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-800">
              ⚠️ Lưu ý: Hành động này sẽ xóa toàn bộ câu hỏi trắc nghiệm, đoạn văn và mật khẩu phòng thi liên kết với đề này.
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setExamToDelete(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs cursor-pointer transition-colors"
              >
                Hủy Bỏ
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onDeleteExam) {
                    onDeleteExam(examToDelete.id);
                  }
                  setExamToDelete(null);
                }}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md transition-colors"
              >
                Xóa Vĩnh Viễn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#1E3A8A]" />
                <span>Thêm Tài Khoản Người Dùng Mới</span>
              </h3>
              <button
                onClick={() => setShowAddUserModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Họ và Tên *</label>
                <input
                  type="text"
                  required
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Vai Trò Hệ Thống *</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value as Role })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="STUDENT">Học Sinh / Thí Sinh</option>
                  <option value="TEACHER">Giáo Viên Ngữ Văn</option>
                  <option value="ADMIN">Quản Trị Viên (Admin)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mã Định Danh / Số Báo Danh</label>
                <input
                  type="text"
                  value={newUser.code}
                  onChange={(e) => setNewUser({ ...newUser, code: e.target.value })}
                  placeholder="Ví dụ: HS-VAN-12A5"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Trường THPT / Đơn Vị</label>
                <input
                  type="text"
                  value={newUser.departmentOrSchool}
                  onChange={(e) => setNewUser({ ...newUser, departmentOrSchool: e.target.value })}
                  placeholder="Ví dụ: THPT Chuyên - Lớp 12 Văn"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1E3A8A] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Tạo Tài Khoản
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline helper for missing icon name
function FileCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return <CheckCircle2 {...props} />;
}
