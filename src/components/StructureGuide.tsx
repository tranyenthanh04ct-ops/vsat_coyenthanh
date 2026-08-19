import React from 'react';
import { 
  CheckCircle2, 
  HelpCircle, 
  Link2, 
  ListFilter, 
  PenTool, 
  Award, 
  Calculator,
  Flame,
  ShieldCheck
} from 'lucide-react';

export const StructureGuide: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#004b91] via-[#0b5bb0] to-[#f27123] p-8 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-4">
            <Flame className="w-3.5 h-3.5 text-amber-300" /> Chuẩn Khảo thí FPT Education 2026
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Cấu Trúc Đề Thi V-SAT Chuẩn 21 Câu & 150 Điểm
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Kỳ thi Đánh giá Năng lực Đầu vào V-SAT (Vietnam Standardized Admission Test) được áp dụng tại Hệ thống Đại học FPT nhằm đánh giá toàn diện tư duy logic, khả năng mô hình hóa, đọc hiểu và giải quyết vấn đề thực tế.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 4-Part Grid Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Phần 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#004b91] flex items-center justify-center font-black text-lg border border-blue-100">
              01
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-100/80 text-[#004b91]">
                9 Câu • 36 Tiểu mục
              </span>
              <p className="text-xs text-slate-500 font-semibold mt-1">Tối đa 54 Điểm</p>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#004b91]" />
            Phần I: Câu hỏi Đúng / Sai
          </h3>
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            Gồm 9 câu hỏi từ <strong>Câu 1 đến Câu 9</strong>. Mỗi câu có một ngữ cảnh/bài toán chung và 4 tiểu mục (a, b, c, d) yêu cầu thí sinh xác định tính Đúng hoặc Sai.
          </p>
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#f27123]" /> Barem tính điểm chuẩn V-SAT mỗi câu:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                <span className="block font-bold text-slate-900">Đúng 1/4</span>
                <span className="text-emerald-600 font-bold">+1.0 Điểm</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                <span className="block font-bold text-slate-900">Đúng 2/4</span>
                <span className="text-emerald-600 font-bold">+2.0 Điểm</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                <span className="block font-bold text-slate-900">Đúng 3/4</span>
                <span className="text-emerald-600 font-bold">+3.0 Điểm</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-blue-200 bg-blue-50/50 text-center">
                <span className="block font-bold text-[#004b91]">Đúng 4/4</span>
                <span className="text-[#004b91] font-bold">+6.0 Điểm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Phần 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#f27123] flex items-center justify-center font-black text-lg border border-orange-100">
              02
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-orange-100/80 text-[#f27123]">
                5 Câu • 20 Tiểu mục
              </span>
              <p className="text-xs text-slate-500 font-semibold mt-1">Tối đa 30 Điểm</p>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-[#f27123]" />
            Phần II: Câu hỏi Ghép hợp (Matching)
          </h3>
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            Gồm 5 câu từ <strong>Câu 10 đến Câu 14</strong>. Mỗi câu gồm 4 vế ở Cột trái (1, 2, 3, 4) và các phương án ở Cột phải (A, B, C, D) yêu cầu nối cặp logic tương ứng.
          </p>
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#f27123]" /> Barem tính điểm Ghép hợp:
            </p>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
              <span>Mỗi cặp ghép nối chính xác:</span>
              <span className="text-emerald-600 font-bold text-sm">+1.5 Điểm / cặp</span>
            </div>
            <p className="text-[11px] text-slate-500 italic">Mỗi câu ghép đúng cả 4 cặp đạt tối đa 6.0 điểm.</p>
          </div>
        </div>

        {/* Phần 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#00a04b] flex items-center justify-center font-black text-lg border border-emerald-100">
              03
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-100/80 text-[#00a04b]">
                6 Câu • Nhóm Ngữ liệu
              </span>
              <p className="text-xs text-slate-500 font-semibold mt-1">Tối đa 36 Điểm</p>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <ListFilter className="w-5 h-5 text-[#00a04b]" />
            Phần III: MCQ Theo Nhóm Ngữ Liệu
          </h3>
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            Gồm 6 câu từ <strong>Câu 15 đến Câu 20</strong>. Các câu hỏi được nhóm theo 2 ngữ liệu thực tế (bài đọc, biểu đồ, bảng số liệu hoặc tình huống doanh nghiệp). Mỗi câu 4 lựa chọn A, B, C, D.
          </p>
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-[#00a04b]" /> Barem trắc nghiệm 4 lựa chọn:
            </p>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
              <span>Mỗi câu trắc nghiệm chọn đúng:</span>
              <span className="text-emerald-600 font-bold text-sm">+6.0 Điểm / câu</span>
            </div>
            <p className="text-[11px] text-slate-500 italic">Tổng 6 câu đạt tối đa 36.0 điểm.</p>
          </div>
        </div>

        {/* Phần 4 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-black text-lg border border-purple-100">
              04
            </div>
            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-100/80 text-purple-600">
                1 Dạng • 5 Tiểu mục / Luận
              </span>
              <p className="text-xs text-slate-500 font-semibold mt-1">Tối đa 30 Điểm</p>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
            <PenTool className="w-5 h-5 text-purple-600" />
            Phần IV: Trả lời Ngắn / Viết Luận
          </h3>
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            Dành cho <strong>Câu 21</strong>: Gồm 5 câu trả lời ngắn (điền kết quả số học / từ khóa) hoặc Bài viết luận chuyên sâu (đối với Ngoại ngữ, Khoa học Xã hội).
          </p>
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
            <p className="font-bold text-slate-900 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-purple-600" /> Barem trả lời ngắn / Tự luận:
            </p>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
              <span>5 câu trả lời ngắn (hoặc Rubric bài luận):</span>
              <span className="text-purple-600 font-bold text-sm">+6.0 Điểm x 5 = 30 Điểm</span>
            </div>
            <p className="text-[11px] text-slate-500 italic">Hỗ trợ tự động chấm theo từ khóa số hoặc chấm thủ công barem Rubric.</p>
          </div>
        </div>
      </div>

      {/* Summary Score Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#004b91] to-[#f27123] text-white flex items-center justify-center shadow-md">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-slate-900">TỔNG ĐIỂM BÀI THI: 150 ĐIỂM</h4>
            <p className="text-xs text-slate-500">
              54 điểm (Phần I) + 30 điểm (Phần II) + 36 điểm (Phần III) + 30 điểm (Phần IV)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
            <span className="block text-[11px] text-slate-500 font-semibold">Thời gian thi</span>
            <span className="font-extrabold text-slate-900 text-sm">60 Phút</span>
          </div>
          <div className="text-center px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
            <span className="block text-[11px] text-emerald-700 font-semibold">Chuẩn Đạt FPT</span>
            <span className="font-extrabold text-emerald-700 text-sm">≥ 90 / 150 Điểm</span>
          </div>
        </div>
      </div>

      {/* Quality commitment */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/60 flex items-center gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-[#004b91] shrink-0" />
        <span>
          Hệ thống đảm bảo tính công bằng và bảo mật tuyệt đối. Dữ liệu làm bài được lưu trữ tức thời, bảo toàn thời gian thực kể cả khi xảy ra sự cố mạng.
        </span>
      </div>
    </div>
  );
};
