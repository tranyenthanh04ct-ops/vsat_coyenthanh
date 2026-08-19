import React from 'react';
import { BookOpen, Feather, Sparkles, CheckCircle2, Clock, Award, ShieldCheck, KeyRound } from 'lucide-react';

export const StructureGuide: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Hero Card */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-amber-300">
          <Feather className="w-4 h-4" /> Cấu Trúc Khảo Thí Môn Ngữ Văn 2026
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Quy Định & Cấu Trúc Đề Thi Môn Ngữ Văn
        </h1>
        <p className="text-xs sm:text-sm text-blue-100 max-w-3xl leading-relaxed">
          Hệ thống khảo thí môn Ngữ văn được thiết kế chuẩn mực với 2 phần riêng biệt: Phần Đọc hiểu trắc nghiệm (biết điểm & lý thuyết vận dụng ngay) và Phần Viết đoạn văn nghị luận 200 chữ (Giáo viên trực tiếp chấm và gửi nhận xét).
        </p>
      </div>

      {/* 2 Main Parts Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Part 1: Reading & MCQs */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-2xl bg-blue-100 text-[#1E3A8A] flex items-center justify-center font-black text-base">
              I
            </span>
            <span className="px-3 py-1 bg-blue-50 text-[#1E3A8A] border border-blue-200 rounded-full text-xs font-bold font-mono">
              7.0 Điểm (70%)
            </span>
          </div>

          <div>
            <h2 className="text-base font-black text-slate-900">
              Phần I: Đọc Hiểu & Tiếng Việt (Trắc Nghiệm)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              7 câu hỏi trắc nghiệm 4 lựa chọn (A, B, C, D) dựa trên văn bản đọc hiểu (thơ, truyện ngắn, hoặc văn bản nghị luận/thông tin).
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong>Biết điểm số ngay:</strong> Học sinh nộp bài xong sẽ xem được số câu đúng/sai và điểm trắc nghiệm tức thời.
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-950 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong>Khen ngợi & Giải thích:</strong> Có lời khen ngợi sinh động khi trả lời đúng và giải thích cặn kẽ khi chọn sai.
              </div>
            </div>

            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-200 text-[#1E3A8A] flex items-start gap-2.5">
              <BookOpen className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
              <div>
                <strong>Lý thuyết vận dụng trọng tâm:</strong> Mỗi câu hỏi đều nêu rõ quy tắc tiếng Việt, biện pháp tu từ hoặc phương pháp đọc hiểu để học sinh ôn tập và tiến bộ.
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Essay Paragraph */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-2xl bg-orange-100 text-[#EA580C] flex items-center justify-center font-black text-base">
              II
            </span>
            <span className="px-3 py-1 bg-orange-50 text-[#EA580C] border border-orange-200 rounded-full text-xs font-bold font-mono">
              3.0 Điểm (30%)
            </span>
          </div>

          <div>
            <h2 className="text-base font-black text-slate-900">
              Phần II: Viết Đoạn Văn Nghị Luận (~200 chữ)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Yêu cầu viết 01 đoạn văn nghị luận xã hội hoặc nghị luận văn học liên hệ từ văn bản Đọc hiểu.
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-2.5">
              <Feather className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <div>
                <strong>Trình soạn thảo trực tiếp:</strong> Có bộ đếm từ tự động (Live word count) giúp học sinh căn chuẩn dung lượng ~200 chữ.
              </div>
            </div>

            <div className="p-3 bg-orange-50 rounded-2xl border border-orange-200 text-orange-950 flex items-start gap-2.5">
              <Award className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <div>
                <strong>Giáo viên chấm & gửi phản hồi sau:</strong> Giáo viên trực tiếp đọc bài, chấm điểm theo Rubric 4 tiêu chuẩn và gửi nhận xét chi tiết về hành văn, dẫn chứng.
              </div>
            </div>

            <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200 text-purple-950 flex items-start gap-2.5">
              <KeyRound className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <strong>Bảo mật mật khẩu 1 lần:</strong> Mỗi đề thi được Giáo viên cấp 1 mật khẩu riêng, chỉ được truy cập làm bài 1 lần duy nhất.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
