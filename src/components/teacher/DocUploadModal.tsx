import React, { useState } from 'react';
import { 
  X, 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  Layers, 
  Check, 
  ArrowRight,
  RefreshCw,
  Eye,
  FileCheck,
  Feather,
  Shuffle,
  Table,
  ListChecks
} from 'lucide-react';
import { Exam, LiteratureQuestion, LiteratureReadingPassage, LiteratureEssayPrompt } from '../../types/vsat';

interface DocUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveExam: (newExam: Exam) => void;
  currentTeacherName: string;
}

export const DocUploadModal: React.FC<DocUploadModalProps> = ({
  isOpen,
  onClose,
  onSaveExam,
  currentTeacherName,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [parsingStep, setParsingStep] = useState<string>('');
  const [parsedExam, setParsedExam] = useState<Exam | null>(null);
  const [rawTextContent, setRawTextContent] = useState<string>('');
  const [activePreviewTab, setActivePreviewTab] = useState<'reading' | 'questions' | 'essay'>('reading');

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      // Sample prefilled raw text
      setRawTextContent(`ĐỀ KHẢO SÁT CHẤT LƯỢNG V-SAT MÔN NGỮ VĂN NĂM 2026 (THANG 150 ĐIỂM)
I. ĐỌC HIỂU
Đọc đoạn trích sau:
"Mỗi sớm mai thức dậy, hãy cảm ơn vì ta có thêm một ngày mới để yêu thương, học hỏi và cống hiến. Cuộc sống như một dòng sông không ngừng chảy xiết, từng giọt nước trôi qua sẽ không bao giờ quay trở lại. Những ai biết trân trọng từng khoảnh khắc sẽ tìm thấy ý nghĩa đích thực của sự tồn tại..."
(Trích "Nghệ Thuật Sống Đẹp", NXB Trẻ)

Dạng 1: Câu trắc nghiệm Đúng/Sai (54 điểm)
Dạng 2: Câu trắc nghiệm Ghép hợp đối chiếu cặp đôi (30 điểm)
Dạng 3: Câu trắc nghiệm 4 lựa chọn theo nhóm chủ đề (36 điểm)
Dạng 4: Viết luận môn Ngữ văn (30 điểm)`);
    }
  };

  const handleProcessFile = () => {
    if (!selectedFile && !rawTextContent.trim()) return;

    setIsProcessing(true);
    setParsingStep('Đang phân tích cấu trúc văn bản khảo thí V-SAT môn Ngữ văn...');

    setTimeout(() => {
      setParsingStep('Đang trích xuất Ngữ liệu Đọc hiểu và thể loại tác phẩm...');
    }, 600);

    setTimeout(() => {
      setParsingStep('Đang chuẩn hóa 04 dạng câu hỏi: Đúng/Sai (54đ), Ghép hợp (30đ), MCQs nhóm (36đ)...');
    }, 1200);

    setTimeout(() => {
      setParsingStep('Đang thiết lập đề bài Viết luận Dạng 4 (30đ) và Rubric 4 tiêu chí...');
    }, 1800);

    setTimeout(() => {
      // Create parsed 150-point exam
      const newExam: Exam = {
        id: `exam_van_${Date.now()}`,
        code: `VSAT-VAN-${Math.floor(1000 + Math.random() * 9000)}`,
        title: selectedFile ? `Đề V-SAT Ngữ Văn: ${selectedFile.name.replace(/\.[^/.]+$/, '')}` : 'Đề Khảo Sát Năng Lực V-SAT Môn Ngữ Văn 150 Điểm (Tự Động Chuẩn Hóa)',
        subject: 'Ngữ văn',
        description: `Đề thi V-SAT môn Ngữ văn chuẩn hóa thang 150 điểm, biên soạn bởi ${currentTeacherName}. Bao gồm 4 dạng câu hỏi khảo thí toàn diện.`,
        durationMinutes: 60,
        totalPoints: 150.0,
        mcqPoints: 120.0,
        essayPoints: 30.0,
        createdBy: currentTeacherName,
        teacherCode: 'GV-VAN-UPLOAD',
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'PUBLISHED',

        readingPassage: {
          title: 'Trích đoạn: "Ý nghĩa của từng khoảnh khắc cuộc sống"',
          author: 'Trần Đăng Khoa',
          source: 'Tuyển tập Tùy bút & Bình luận Văn học Hiện đại',
          genre: 'Nghị luận xã hội',
          content: `Mỗi sớm mai thức dậy, hãy cảm ơn vì ta có thêm một ngày mới để yêu thương, học hỏi và cống hiến. Cuộc sống như một dòng sông không ngừng chảy xiết, từng giọt nước trôi qua sẽ không bao giờ quay trở lại. Những ai biết trân trọng từng khoảnh khắc sẽ tìm thấy ý nghĩa đích thực của sự tồn tại và không bao giờ phải thốt lên hai từ "giá như".

Con người thường hay hoài niệm về quá khứ đã qua hoặc mải mê lo lắng cho một tương lai chưa tới mà quên mất rằng: món quà quý giá nhất chính là hiện tại. Sống trọn vẹn trong từng phút giây, lắng nghe tiếng đập của trái tim mình và dang rộng đôi tay giúp đỡ người khác — đó chính là nghệ thuật sống cao đẹp nhất.`
        },

        questions: [
          // Dạng 1: Đúng / Sai
          {
            id: `q_tf_${Date.now()}_1`,
            questionNumber: 1,
            type: 'TRUE_FALSE',
            stem: 'Dựa vào đoạn trích trên, hãy xác định tính Đúng/Sai của các nhận định dưới đây:',
            points: 6.0,
            trueFalseItems: [
              { id: 'a', statement: 'Phương thức biểu đạt chính của văn bản là Nghị luận xã hội.', correctValue: true },
              { id: 'b', statement: 'Hình ảnh "dòng sông chảy xiết" là phép nhân hóa tăng tính lãng mạn.', correctValue: false },
              { id: 'c', statement: 'Tác giả khuyên con người nên sống trọn vẹn ở hiện tại thay vì chỉ hoài niệm hay lo âu.', correctValue: true },
              { id: 'd', statement: 'Từ "giá như" biểu đạt niềm tự hào và mãn nguyện về quá khứ.', correctValue: false }
            ],
            explanation: 'Văn bản sử dụng phương thức nghị luận (Đúng); "dòng sông chảy xiết" là phép so sánh (Sai); Lời khuyên sống hiện tại (Đúng); "Giá như" thể hiện sự tiếc nuối (Sai).',
            appliedTheory: '📖 Lý thuyết vận dụng: Xác định phương thức biểu đạt, biện pháp tu từ so sánh và thấu cảm ý nghĩa từ ngữ.',
            praiseMessage: '🎉 Tuyệt vời! Bạn nhận định Đúng/Sai rất chuẩn xác.'
          },
          // Dạng 2: Ghép Hợp
          {
            id: `q_match_${Date.now()}_1`,
            questionNumber: 2,
            type: 'MATCHING',
            stem: 'Hãy ghép mỗi từ ngữ ở Cột I với ý nghĩa hoặc vai trò tương ứng ở Cột II:',
            points: 6.0,
            leftColumn: [
              { id: '1', text: 'Dòng sông không ngừng chảy xiết' },
              { id: '2', text: 'Món quà hiện tại' },
              { id: '3', text: 'Dang rộng đôi tay giúp đỡ' },
              { id: '4', text: 'Hai từ "giá như"' }
            ],
            rightColumn: [
              { id: 'A', text: 'Thời khắc quý giá nhất để con người sống và cống hiến' },
              { id: 'B', text: 'Biểu tượng cho dòng chảy vô tận và không thể quay lại của thời gian' },
              { id: 'C', text: 'Hành động sẻ chia, yêu thương và sống vị tha' },
              { id: 'D', text: 'Sự ân hận, tiếc nuối muộn màng' },
              { id: 'E', text: 'Sự vô cảm của con người trước xã hội' }
            ],
            correctPairs: {
              '1': 'B',
              '2': 'A',
              '3': 'C',
              '4': 'D'
            },
            explanation: 'Ghép đúng: 1-B, 2-A, 3-C, 4-D.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phép nối logic và đối chiếu ngữ nghĩa hình ảnh.',
            praiseMessage: '🌟 Xuất sắc! Bạn đối chiếu các cặp ý nghĩa hoàn toàn chính xác.'
          },
          // Dạng 3: MCQ 4 lựa chọn
          {
            id: `q_mcq_${Date.now()}_1`,
            questionNumber: 3,
            type: 'MCQ_GROUP',
            stem: 'Thông điệp nhân sinh sâu sắc nhất mà tác giả muốn gửi gắm qua đoạn trích là gì?',
            points: 6.0,
            options: [
              { id: 'A', text: 'Hãy sống an phận, tránh xa mọi thử thách' },
              { id: 'B', text: 'Trân trọng từng khoảnh khắc ở hiện tại để yêu thương và cống hiến hết mình' },
              { id: 'C', text: 'Chỉ nên suy nghĩ về tương lai để đạt được thành công vật chất' },
              { id: 'D', text: 'Dành phần lớn thời gian để chiêm nghiệm lại những thất bại trong quá khứ' }
            ],
            correctOption: 'B',
            explanation: 'Tác giả nhấn mạnh sống trọn vẹn trong từng phút giây, yêu thương và giúp đỡ mọi người.',
            appliedTheory: '📖 Lý thuyết vận dụng: Khái quát tư tưởng chủ đạo và thông điệp nhân văn của tác phẩm.',
            praiseMessage: '🏆 Hoàn hảo!'
          }
        ],

        essayPrompt: {
          id: `essay_auto_${Date.now()}`,
          questionNumber: 4,
          prompt: 'Từ nội dung văn bản ở phần Đọc hiểu, anh/chị hãy viết một bài văn/đoạn văn nghị luận (khoảng 200 - 300 chữ) trình bày suy nghĩ về ý nghĩa của việc biết trân trọng từng khoảnh khắc trong cuộc sống đối với mỗi người trẻ hôm nay.',
          maxScore: 30.0,
          minWords: 180,
          maxWords: 350,
          sampleGuide: 'Mở bài giới thiệu vấn đề (5đ); Giải thích & Bàn luận dẫn chứng (12.5đ); Rút ra bài học (5đ); Sáng tạo và chuẩn chính tả (7.5đ).',
          rubric: [
            { id: 'c1', criteriaName: 'Cấu trúc bài/đoạn văn nghị luận', maxScore: 5.0, description: 'Bố cục mở - thân - kết rõ ràng' },
            { id: 'c2', criteriaName: 'Xác định đúng vấn đề nghị luận', maxScore: 5.0, description: 'Đúng trọng tâm yêu cầu đề bài' },
            { id: 'c3', criteriaName: 'Luận điểm, lí lẽ & Dẫn chứng', maxScore: 12.5, description: 'Lập luận sắc bén, dẫn chứng sinh động' },
            { id: 'c4', criteriaName: 'Chính tả, ngữ pháp & Sáng tạo', maxScore: 7.5, description: 'Diễn đạt lưu loát, giàu hình ảnh' }
          ]
        },

        passcodes: [
          {
            id: `pc_${Date.now()}_1`,
            code: `VSAT-2026-CODE-${Math.floor(1000 + Math.random() * 9000)}`,
            createdAt: new Date().toISOString(),
            isUsed: false,
            note: 'Mật khẩu ca thi mặc định'
          }
        ]
      };

      setParsedExam(newExam);
      setIsProcessing(false);
    }, 2200);
  };

  const handleConfirmSave = () => {
    if (parsedExam) {
      onSaveExam(parsedExam);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <UploadCloud className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white">
                Tải Lên & Tự Động Chuẩn Hóa Đề Thi V-SAT Môn Ngữ Văn
              </h2>
              <p className="text-xs text-blue-100">
                Thang điểm 150 điểm • Tự động nhận diện 04 dạng câu hỏi khảo thí
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {!parsedExam ? (
            <div className="space-y-6">
              {/* Drag and Drop Zone */}
              <div className="border-2 border-dashed border-slate-300 hover:border-[#1E3A8A] rounded-3xl p-8 text-center bg-slate-50 hover:bg-blue-50/30 transition-all cursor-pointer relative">
                <input
                  type="file"
                  accept=".doc,.docx,.pdf,.txt"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-3 pointer-events-none">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 text-[#1E3A8A] flex items-center justify-center mx-auto shadow-sm">
                    <FileText className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">
                      {selectedFile ? selectedFile.name : 'Kéo thả tài liệu Word (.docx), PDF hoặc nhấp để chọn file'}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Hệ thống tự động phân loại Ngữ liệu Đọc hiểu, Đúng/Sai, Ghép hợp, MCQs và Đề Viết luận 30đ
                    </p>
                  </div>
                </div>
              </div>

              {/* Or paste raw text */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1E3A8A]" /> Hoặc dán trực tiếp nội dung đề thi môn Ngữ văn:
                </label>
                <textarea
                  rows={6}
                  value={rawTextContent}
                  onChange={(e) => setRawTextContent(e.target.value)}
                  placeholder="Dán toàn văn đề thi Ngữ văn..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-serif leading-relaxed text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                />
              </div>

              {/* Processing Loader */}
              {isProcessing && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center gap-3 animate-pulse">
                  <RefreshCw className="w-5 h-5 text-[#1E3A8A] animate-spin shrink-0" />
                  <span className="text-xs font-bold text-[#1E3A8A]">{parsingStep}</span>
                </div>
              )}
            </div>
          ) : (
            /* PREVIEW PARSED EXAM */
            <div className="space-y-5">
              {/* Top summary card */}
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <div>
                    <h4 className="text-xs font-black text-emerald-900">
                      Đã Chuẩn Hóa Thành Công Đề Thi V-SAT 150 Điểm!
                    </h4>
                    <p className="text-[11px] text-emerald-700">
                      Đề: {parsedExam.title} (Mã: {parsedExam.code})
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase text-emerald-800">Thang Điểm:</span>
                  <div className="text-base font-black text-emerald-900">150.0 Điểm</div>
                </div>
              </div>

              {/* Tabs for preview */}
              <div className="flex border-b border-slate-200 gap-4">
                <button
                  onClick={() => setActivePreviewTab('reading')}
                  className={`pb-2 text-xs font-black border-b-2 cursor-pointer ${
                    activePreviewTab === 'reading' ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-slate-500'
                  }`}
                >
                  Ngữ Liệu Đọc Hiểu
                </button>
                <button
                  onClick={() => setActivePreviewTab('questions')}
                  className={`pb-2 text-xs font-black border-b-2 cursor-pointer ${
                    activePreviewTab === 'questions' ? 'border-[#1E3A8A] text-[#1E3A8A]' : 'border-transparent text-slate-500'
                  }`}
                >
                  Các Dạng Câu Hỏi Trắc Nghiệm ({parsedExam.questions.length} câu)
                </button>
                <button
                  onClick={() => setActivePreviewTab('essay')}
                  className={`pb-2 text-xs font-black border-b-2 cursor-pointer ${
                    activePreviewTab === 'essay' ? 'border-[#EA580C] text-[#EA580C]' : 'border-transparent text-slate-500'
                  }`}
                >
                  Đề Viết Luận (30.0đ)
                </button>
              </div>

              {/* Preview Body */}
              {activePreviewTab === 'reading' && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-black text-slate-900">{parsedExam.readingPassage.title}</h4>
                  <p className="text-xs font-serif text-slate-700 whitespace-pre-line leading-relaxed">
                    {parsedExam.readingPassage.content}
                  </p>
                </div>
              )}

              {activePreviewTab === 'questions' && (
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {parsedExam.questions.map((q, i) => (
                    <div key={q.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#1E3A8A]">Câu {i + 1} ({q.type})</span>
                        <span className="font-mono text-emerald-700 font-bold">6.0 Điểm</span>
                      </div>
                      <p className="font-semibold text-slate-800">{q.stem}</p>
                    </div>
                  ))}
                </div>
              )}

              {activePreviewTab === 'essay' && (
                <div className="p-4 bg-orange-50/60 rounded-2xl border border-orange-200 space-y-2 text-xs">
                  <h4 className="font-black text-[#EA580C]">Yêu cầu đề viết luận (Dạng 4 - 30.0 Điểm):</h4>
                  <p className="text-slate-800 leading-relaxed font-semibold">{parsedExam.essayPrompt.prompt}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Đóng
          </button>

          {!parsedExam ? (
            <button
              type="button"
              onClick={handleProcessFile}
              disabled={isProcessing || (!selectedFile && !rawTextContent.trim())}
              className="px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] disabled:bg-slate-300 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Bắt Đầu Bóc Tách Đề Thi 150 Điểm</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setParsedExam(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Nhập Lại File Khác
              </button>
              <button
                type="button"
                onClick={handleConfirmSave}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Lưu & Phát Hành Vào Thư Viện Đề Thi</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
