import React from 'react';
import { 
  BookOpen, 
  Feather, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Award, 
  ShieldCheck, 
  KeyRound,
  Layers,
  Calculator,
  HelpCircle,
  FileCheck2,
  ListChecks,
  Compass,
  Shuffle,
  Table,
  Check,
  X
} from 'lucide-react';

export const StructureGuide: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Hero Card */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3 relative overflow-hidden">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
          <Compass className="w-4 h-4" /> Cấu Trúc Khảo Thí Chuẩn V-SAT Môn Ngữ Văn
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Cấu Trúc Đề Thi & Quy Định Chấm Điểm Thang 150 Điểm
        </h1>
        <p className="text-xs sm:text-sm text-blue-100 max-w-3xl leading-relaxed">
          Kỳ thi Đánh giá năng lực V-SAT môn Ngữ văn được thiết kế chuẩn hóa trên <strong>Thang điểm 150 điểm</strong> với <strong>04 dạng câu hỏi</strong> đo lường toàn diện các tầng bậc tư duy: Đọc hiểu văn bản, phân tích tu từ, tư duy đối chiếu - liên kết và năng lực viết luận phản biện.
        </p>
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Bento Grid: 4 Question Types Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Dạng 1 */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#1E3A8A]">Dạng 1</span>
            <Table className="w-4 h-4 text-[#1E3A8A]" />
          </div>
          <div className="text-xl font-black text-slate-900">Đúng / Sai</div>
          <div className="text-2xl font-black text-[#1E3A8A]">54 / 150đ</div>
          <p className="text-[11px] text-slate-500">9 câu • 36 tiểu mục (6đ/câu)</p>
        </div>

        {/* Dạng 2 */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#EA580C]">Dạng 2</span>
            <Shuffle className="w-4 h-4 text-[#EA580C]" />
          </div>
          <div className="text-xl font-black text-slate-900">Ghép Hợp</div>
          <div className="text-2xl font-black text-[#EA580C]">30 / 150đ</div>
          <p className="text-[11px] text-slate-500">5 câu • 20 tiểu mục (1.5đ/mục)</p>
        </div>

        {/* Dạng 3 */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Dạng 3</span>
            <ListChecks className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-black text-slate-900">MCQs Nhóm</div>
          <div className="text-2xl font-black text-emerald-600">36 / 150đ</div>
          <p className="text-[11px] text-slate-500">6 câu • 4 lựa chọn (6đ/câu)</p>
        </div>

        {/* Dạng 4 */}
        <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-600">Dạng 4</span>
            <Feather className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-xl font-black text-slate-900">Viết Luận</div>
          <div className="text-2xl font-black text-purple-600">30 / 150đ</div>
          <p className="text-[11px] text-slate-500">Bài văn nghị luận • Chấm Rubric</p>
        </div>
      </div>

      {/* Official Table: Cấu trúc bài thi và cách chấm điểm V-SAT */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-[#1E3A8A]" />
          <h2 className="text-base font-black text-slate-900">
            Bảng Ma Trận & Thang Điểm Thô V-SAT Môn Ngữ Văn (Tổng 150 Điểm)
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                <th className="p-3">Dạng Câu Hỏi</th>
                <th className="p-3 text-center">Số Câu</th>
                <th className="p-3 text-center">Số Tiểu Mục</th>
                <th className="p-3 text-center">Điểm Thô Tối Đa</th>
                <th className="p-3">Quy Tắc Chấm Điểm Thô Chi Tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/60">
                <td className="p-3 font-bold text-[#1E3A8A]">
                  Dạng 1: Câu trắc nghiệm Đúng / Sai
                </td>
                <td className="p-3 text-center font-bold">9</td>
                <td className="p-3 text-center font-bold">36</td>
                <td className="p-3 text-center font-black text-[#1E3A8A]">54 / 150</td>
                <td className="p-3 text-slate-700 leading-relaxed">
                  Mỗi câu gồm 4 tiểu mục: Đúng 1/4 = <strong>1 điểm</strong>; Đúng 2/4 = <strong>2 điểm</strong>; Đúng 3/4 = <strong>3 điểm</strong>; Đúng 4/4 = <strong>6 điểm</strong>.
                </td>
              </tr>

              <tr className="hover:bg-slate-50/60">
                <td className="p-3 font-bold text-[#EA580C]">
                  Dạng 2: Câu trắc nghiệm Ghép Hợp (Đối chiếu cặp đôi)
                </td>
                <td className="p-3 text-center font-bold">5</td>
                <td className="p-3 text-center font-bold">20</td>
                <td className="p-3 text-center font-black text-[#EA580C]">30 / 150</td>
                <td className="p-3 text-slate-700 leading-relaxed">
                  Mỗi câu gồm 4 tiểu mục nối giữa Cột I và Cột II: Trả lời chính xác mỗi tiểu mục được <strong>1.5 điểm</strong> (Tối đa 6.0đ/câu).
                </td>
              </tr>

              <tr className="hover:bg-slate-50/60">
                <td className="p-3 font-bold text-emerald-700">
                  Dạng 3: Câu hỏi MCQs dạng nhóm (4 lựa chọn)
                </td>
                <td className="p-3 text-center font-bold">6</td>
                <td className="p-3 text-center font-bold">24</td>
                <td className="p-3 text-center font-black text-emerald-700">36 / 150</td>
                <td className="p-3 text-slate-700 leading-relaxed">
                  Thiết kế theo nhóm câu hỏi liên kết với chủ đề/bài đọc chung: Mỗi câu trả lời chính xác được <strong>6.0 điểm</strong>.
                </td>
              </tr>

              <tr className="hover:bg-slate-50/60 bg-orange-50/20">
                <td className="p-3 font-bold text-purple-700">
                  Dạng 4: Viết Luận (Môn Ngữ văn)
                </td>
                <td className="p-3 text-center font-bold">1</td>
                <td className="p-3 text-center font-bold">1</td>
                <td className="p-3 text-center font-black text-purple-700">30 / 150</td>
                <td className="p-3 text-slate-700 leading-relaxed">
                  Viết bài phân tích, lập luận chi tiết về vấn đề rút ra từ ngữ liệu đọc hiểu. Giáo viên chấm theo <strong>Rubric 4 tiêu chuẩn (30 điểm)</strong>.
                </td>
              </tr>

              <tr className="bg-slate-900 text-white font-black">
                <td className="p-3">TỔNG CỘNG BÀI THI V-SAT</td>
                <td className="p-3 text-center">21 Câu</td>
                <td className="p-3 text-center">81 Mục</td>
                <td className="p-3 text-center text-amber-300 text-sm">150 / 150</td>
                <td className="p-3 text-blue-200 font-medium">
                  Trắc nghiệm (120đ) biết điểm ngay + Viết luận (30đ) giáo viên chấm sau
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4 Detail Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dạng 1 Detail */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-blue-100 text-[#1E3A8A] font-black text-xs flex items-center justify-center">
              1
            </span>
            <h3 className="text-sm font-black text-slate-900">3.1. Đặc Điểm Trắc Nghiệm Đúng / Sai</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Gồm các nhận định dựa trên ngữ liệu đọc hiểu. Bảng 3 cột: Cột 1 là danh sách câu hỏi/mệnh đề, 2 cột còn lại là các ô để thí sinh quyết định chọn <strong>Đúng</strong> hoặc <strong>Sai</strong> cho 4 tiểu mục (a, b, c, d).
          </p>
          <div className="p-3 bg-blue-50 rounded-2xl border border-blue-200 text-xs text-[#1E3A8A] font-medium">
            🎯 <strong>Quy chế điểm:</strong> 1 ý = 1đ | 2 ý = 2đ | 3 ý = 3đ | 4 ý = 6.0đ. Giảm thiểu đoán mò, đo lường năng lực thẩm định chính xác từng chi tiết.
          </div>
        </div>

        {/* Dạng 2 Detail */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-orange-100 text-[#EA580C] font-black text-xs flex items-center justify-center">
              2
            </span>
            <h3 className="text-sm font-black text-slate-900">3.2. Đặc Điểm Trắc Nghiệm Ghép Hợp (Đối Chiếu)</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Gồm hai cột: Cột bên trái đánh số (1, 2, 3, 4) là danh sách câu hỏi/mệnh đề; Cột bên phải đánh chữ cái (A, B, C, D, E...) là danh sách phương án trả lời. Số lượng phương án cột phải nhiều hơn để hạn chế đoán lụi.
          </p>
          <div className="p-3 bg-orange-50 rounded-2xl border border-orange-200 text-xs text-[#EA580C] font-medium">
            🎯 <strong>Quy chế điểm:</strong> Mỗi tiểu mục ghép đúng được <strong>1.5 điểm</strong> (Tối đa 6.0 điểm/câu).
          </div>
        </div>

        {/* Dạng 3 Detail */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center">
              3
            </span>
            <h3 className="text-sm font-black text-slate-900">3.3. Đặc Điểm MCQs Dạng Nhóm (4 Lựa Chọn)</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Thiết kế theo dạng nhóm câu hỏi (2 – 5 câu) có nội dung liên kết với chủ đề/bài đọc chung. Yêu cầu chọn 1 đáp án chính xác từ 4 phương án A, B, C, D nhằm đánh giá khả năng phân tích tổng hợp và suy luận logic.
          </p>
          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 font-medium">
            🎯 <strong>Quy chế điểm:</strong> Mỗi câu trả lời chính xác được <strong>6.0 điểm</strong>.
          </div>
        </div>

        {/* Dạng 4 Detail */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 font-black text-xs flex items-center justify-center">
              4
            </span>
            <h3 className="text-sm font-black text-slate-900">3.4. Đặc Điểm Viết Luận Môn Ngữ Văn</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Thí sinh viết bài phân tích, lập luận chi tiết về vấn đề rút ra từ ngữ liệu đọc hiểu. Đòi hỏi kiến thức sâu rộng, năng lực tư duy phê phán và kỹ năng diễn đạt sáng tạo.
          </p>
          <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-950 font-medium">
            🎯 <strong>Quy chế điểm:</strong> Giáo viên chấm theo Rubric 4 tiêu chí chuẩn (Tổng <strong>30.0 điểm</strong>).
          </div>
        </div>
      </div>
    </div>
  );
};
