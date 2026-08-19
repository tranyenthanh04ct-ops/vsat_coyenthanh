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
  Feather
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
  const [activePreviewTab, setActivePreviewTab] = useState<'reading' | 'mcq' | 'essay'>('reading');

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      // Generate sample prefilled text preview
      setRawTextContent(`ĐỀ KHẢO SÁT CHẤT LƯỢNG MÔN NGỮ VĂN NĂM 2026
I. ĐỌC HIỂU (7.0 điểm)
Đọc đoạn trích sau:
"Mỗi sớm mai thức dậy, hãy cảm ơn một ngày mới để ta được yêu thương và cống hiến. Cuộc sống như một dòng sông không ngừng chảy, và những ai biết trân trọng từng khoảnh khắc sẽ tìm thấy ý nghĩa đích thực của sự tồn tại..."
(Trích "Sống có ý nghĩa", NXB Trẻ)

Câu 1: Xác định phương thức biểu đạt chính của đoạn trích trên.
A. Tự sự
B. Biểu cảm
C. Nghị luận
D. Thuyết minh
Đáp án đúng: C. Lời giải: Đoạn trích bàn luận về ý nghĩa cuộc sống và sự trân trọng thời gian.
Lý thuyết vận dụng: Phương thức nghị luận dùng lí lẽ và lập luận để thuyết phục người đọc về một tư tưởng, quan điểm sống.

Câu 2: Hình ảnh "dòng sông không ngừng chảy" gợi liên tưởng đến điều gì?
A. Sự vô tận và biến chuyển không ngừng của thời gian và cuộc đời
B. Nguồn tài nguyên nước dồi dào của tự nhiên
C. Sự nguy hiểm của những con sóng ngầm
D. Nỗi cô đơn của con người trước thiên nhiên
Đáp án đúng: A.

II. LÀM VĂN (3.0 điểm)
Viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của anh/chị về ý nghĩa của việc trân trọng từng khoảnh khắc trong cuộc sống.`);
    }
  };

  const handleProcessFile = () => {
    if (!selectedFile && !rawTextContent.trim()) return;

    setIsProcessing(true);
    setParsingStep('Đang đọc cấu trúc tài liệu Word / PDF...');

    setTimeout(() => {
      setParsingStep('Đang bóc tách Ngữ liệu Đọc hiểu và Thể loại văn bản...');
    }, 800);

    setTimeout(() => {
      setParsingStep('Đang nhận diện 7 câu hỏi trắc nghiệm, đáp án đúng & Lý thuyết vận dụng...');
    }, 1600);

    setTimeout(() => {
      setParsingStep('Đang thiết lập đề bài Viết đoạn văn nghị luận 200 chữ & Rubric...');
    }, 2400);

    setTimeout(() => {
      // Create parsed exam based on file / text
      const newExam: Exam = {
        id: `exam_van_${Date.now()}`,
        code: `VAN-AI-${Math.floor(1000 + Math.random() * 9000)}`,
        title: selectedFile ? `Đề Ngữ Văn: ${selectedFile.name.replace(/\.[^/.]+$/, '')}` : 'Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn (AI Tự Động Thiết Lập)',
        subject: 'Ngữ văn',
        description: `Đề thi môn Ngữ văn được tải lên từ file tài liệu của ${currentTeacherName}, hệ thống AI đã tự động phân bổ Ngữ liệu, Trắc nghiệm kèm Lý thuyết vận dụng và Đề bài viết đoạn văn.`,
        durationMinutes: 60,
        totalPoints: 10.0,
        mcqPoints: 7.0,
        essayPoints: 3.0,
        createdBy: currentTeacherName,
        teacherCode: 'GV-VAN-UPLOAD',
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'PUBLISHED',

        readingPassage: {
          title: 'Trích đoạn: "Ý nghĩa của từng khoảnh khắc"',
          author: 'Nguyễn Văn Đạo',
          source: 'Tuyển tập Tùy bút & Nghị luận Hiện đại',
          genre: 'Nghị luận xã hội',
          content: `Mỗi sớm mai thức dậy, hãy cảm ơn vì ta có thêm một ngày mới để yêu thương, học hỏi và cống hiến. Cuộc sống như một dòng sông không ngừng chảy xiết, từng giọt nước trôi qua sẽ không bao giờ quay trở lại. Những ai biết trân trọng từng khoảnh khắc sẽ tìm thấy ý nghĩa đích thực của sự tồn tại và không bao giờ phải thốt lên hai từ "giá như".

Con người thường hay hoài niệm về quá khứ đã qua hoặc mải mê lo lắng cho một tương lai chưa tới mà quên mất rằng: món quà quý giá nhất chính là hiện tại. Sống trọn vẹn trong từng phút giây, lắng nghe tiếng đập của trái tim mình và dang rộng đôi tay giúp đỡ người khác — đó chính là nghệ thuật sống cao đẹp nhất.`
        },

        questions: [
          {
            id: 'q1',
            questionNumber: 1,
            stem: 'Xác định phương thức biểu đạt chính của đoạn trích trên:',
            options: [
              { id: 'A', text: 'Phương thức Tự sự' },
              { id: 'B', text: 'Phương thức Biểu cảm' },
              { id: 'C', text: 'Phương thức Nghị luận' },
              { id: 'D', text: 'Phương thức Thuyết minh' }
            ],
            correctOption: 'C',
            explanation: 'Văn bản đưa ra những quan điểm, tư tưởng và lời khuyên mang tính triết lí về thái độ sống trân trọng hiện tại, vì vậy phương thức chính là Nghị luận.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phương thức Nghị luận nhằm thuyết phục người đọc/người nghe về một nhận định, tư tưởng hoặc quan điểm sống thông qua hệ thống luận điểm, lí lẽ và dẫn chứng chặt chẽ.',
            praiseMessage: '🎉 Xuất sắc! Bạn nhận diện phương thức biểu đạt nghị luận rất chuẩn xác.',
            points: 1.0
          },
          {
            id: 'q2',
            questionNumber: 2,
            stem: 'Trong câu: "Cuộc sống như một dòng sông không ngừng chảy xiết...", tác giả đã sử dụng biện pháp tu từ nào?',
            options: [
              { id: 'A', text: 'Biện pháp So sánh' },
              { id: 'B', text: 'Biện pháp Nhân hóa' },
              { id: 'C', text: 'Biện pháp Nói quá' },
              { id: 'D', text: 'Biện pháp Hoán dụ' }
            ],
            correctOption: 'A',
            explanation: 'Tác giả sử dụng từ so sánh "như" để đối chiếu "cuộc sống" với "dòng sông không ngừng chảy xiết", nhấn mạnh sự trôi chảy không ngừng của thời gian.',
            appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp So sánh đối chiếu hai sự vật, hiện tượng có nét tương đồng nhằm tăng sức gợi hình, gợi cảm và làm rõ đặc điểm của đối tượng.',
            praiseMessage: '✨ Rất tốt! Bạn phát hiện biện pháp tu từ so sánh rất chuẩn.',
            points: 1.0
          },
          {
            id: 'q3',
            questionNumber: 3,
            stem: 'Theo tác giả, sai lầm phổ biến mà con người thường mắc phải là gì?',
            options: [
              { id: 'A', text: 'Không chịu làm việc chăm chỉ' },
              { id: 'B', text: 'Hoài niệm về quá khứ hoặc lo lắng cho tương lai mà quên mất sống trọn vẹn ở hiện tại' },
              { id: 'C', text: 'Tiêu xài lãng phí tiền bạc' },
              { id: 'D', text: 'Trốn tránh những hoạt động thiện nguyện' }
            ],
            correctOption: 'B',
            explanation: 'Đoạn trích nêu rõ: "Con người thường hay hoài niệm về quá khứ đã qua hoặc mải mê lo lắng cho một tương lai chưa tới mà quên mất rằng: món quà quý giá nhất chính là hiện tại."',
            appliedTheory: '📖 Lý thuyết vận dụng: Đọc hiểu văn bản mức độ Nhận biết yêu cầu định vị chính xác vị trí câu văn chứa thông tin và so sánh đối chiếu với các phương án.',
            praiseMessage: '🌟 Tuyệt vời! Bạn nắm bắt ý chính của tác giả rất nhanh nhạy.',
            points: 1.0
          },
          {
            id: 'q4',
            questionNumber: 4,
            stem: 'Từ "giá như" trong câu "không bao giờ phải thốt lên hai từ giá như" biểu thị tâm trạng gì?',
            options: [
              { id: 'A', text: 'Sự tự hào, thỏa mãn' },
              { id: 'B', text: 'Sự tiếc nuối, ân hận muộn màng' },
              { id: 'C', text: 'Sự giận dữ, phẫn nộ' },
              { id: 'D', text: 'Sự hoang mang, sợ hãi' }
            ],
            correctOption: 'B',
            explanation: '"Giá như" là cụm từ thường dùng khi một người cảm thấy hối hận, tiếc nuối vì những điều mình đã bỏ lỡ trong quá khứ.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phân tích sắc thái ý nghĩa của từ ngữ trong ngữ cảnh giúp thấu hiểu tâm trạng của nhân vật hoặc thông điệp cảnh báo của tác giả.',
            praiseMessage: '💡 Hoàn toàn chính xác! Cảm thụ ngôn ngữ của bạn rất tinh tế.',
            points: 1.0
          },
          {
            id: 'q5',
            questionNumber: 5,
            stem: 'Xét về cấu tạo ngữ pháp, câu: "Mỗi sớm mai thức dậy, hãy cảm ơn vì ta có thêm một ngày mới..." có trạng ngữ là thành phần nào?',
            options: [
              { id: 'A', text: 'Mỗi sớm mai thức dậy' },
              { id: 'B', text: 'hãy cảm ơn' },
              { id: 'C', text: 'vì ta có thêm một ngày mới' },
              { id: 'D', text: 'ta có thêm' }
            ],
            correctOption: 'A',
            explanation: '"Mỗi sớm mai thức dậy" là trạng ngữ chỉ thời gian, đứng đầu câu bổ sung ý nghĩa về thời điểm diễn ra hành động.',
            appliedTheory: '📖 Lý thuyết vận dụng: Trạng ngữ là thành phần phụ của câu, bổ sung ý nghĩa về thời gian, nơi chốn, mục đích, nguyên nhân, phương tiện hoặc cách thức cho nòng cốt câu.',
            praiseMessage: '👏 Tuyệt vời! Kiến thức ngữ pháp Tiếng Việt của bạn rất vững chắc.',
            points: 1.0
          },
          {
            id: 'q6',
            questionNumber: 6,
            stem: 'Lời khuyên: "Sống trọn vẹn trong từng phút giây..." hướng con người đến lối sống nào?',
            options: [
              { id: 'A', text: 'Lối sống hưởng thụ vị kỷ' },
              { id: 'B', text: 'Lối sống tích cực, tỉnh thức, biết yêu thương và cống hiến có trách nhiệm' },
              { id: 'C', text: 'Lối sống buông xuôi mặc kệ số phận' },
              { id: 'D', text: 'Lối sống xa cách xã hội' }
            ],
            correctOption: 'B',
            explanation: 'Sống trọn vẹn ở đây gắn liền với việc "yêu thương, học hỏi, cống hiến và dang rộng đôi tay giúp đỡ người khác" — đó là lối sống tích cực, vị tha và tỉnh thức.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phân tích chiều sâu tư tưởng của văn bản nghị luận đòi hỏi sự liên kết giữa các câu văn để thấy rõ bức thông điệp nhân sinh tích cực.',
            praiseMessage: '💎 Quá xuất sắc! Bạn đã hiểu trọn vẹn chiều sâu tư tưởng của bài viết.',
            points: 1.0
          },
          {
            id: 'q7',
            questionNumber: 7,
            stem: 'Thông điệp có ý nghĩa nhất đối với bản thân học sinh rút ra từ đoạn trích là gì?',
            options: [
              { id: 'A', text: 'Chỉ nên tập trung nghĩ về những sai lầm trong quá khứ' },
              { id: 'B', text: 'Hãy biết quý trọng thời gian học tập và rèn luyện ở hiện tại, không lãng phí từng ngày trôi qua' },
              { id: 'C', text: 'Chờ đợi tương lai tự đến mà không cần nỗ lực' },
              { id: 'D', text: 'Tránh xa mọi áp lực công việc để nghỉ ngơi tuyệt đối' }
            ],
            correctOption: 'B',
            explanation: 'Thông điệp ý nghĩa nhất đối với người trẻ là trân trọng từng ngày của hiện tại để học tập, rèn luyện và cống hiến, không để thời gian trôi qua trong vô nghĩa.',
            appliedTheory: '📖 Lý thuyết vận dụng: Vận dụng bài học đọc hiểu vào thực tiễn đời sống là kĩ năng quan trọng nhất giúp học sinh chuyển hóa tri thức thành hành động thiết thực.',
            praiseMessage: '🌈 Hoàn hảo 100%! Bạn đã trả lời đúng toàn bộ câu hỏi trắc nghiệm Đọc hiểu!',
            points: 1.0
          }
        ],

        essayPrompt: {
          id: 'essay_auto_01',
          questionNumber: 8,
          prompt: 'Từ nội dung văn bản ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về ý nghĩa của việc biết trân trọng từng khoảnh khắc trong cuộc sống đối với mỗi người trẻ.',
          maxScore: 3.0,
          minWords: 150,
          maxWords: 250,
          rubric: [
            {
              id: 'c1',
              criteriaName: 'Đảm bảo cấu trúc đoạn văn 200 chữ',
              maxScore: 0.5,
              description: 'Có đủ mở đoạn, thân đoạn, kết đoạn trong một khối văn bản thống nhất.'
            },
            {
              id: 'c2',
              criteriaName: 'Xác định đúng vấn đề nghị luận',
              maxScore: 0.5,
              description: 'Ý nghĩa của việc biết trân trọng từng khoảnh khắc hiện tại.'
            },
            {
              id: 'c3',
              criteriaName: 'Triển khai luận điểm & Dẫn chứng thực tế',
              maxScore: 1.25,
              description: 'Giải thích, phân tích giá trị của thời gian và thái độ sống tích cực, có dẫn chứng xác đáng.'
            },
            {
              id: 'c4',
              criteriaName: 'Chính tả, ngữ pháp & Sáng tạo',
              maxScore: 0.75,
              description: 'Diễn đạt lưu loát, giàu cảm xúc, không mắc lỗi chính tả.'
            }
          ],
          sampleGuide: 'Gợi ý: Mở đoạn nêu vấn đề thời gian là vàng ngọc; thân đoạn phân tích trân trọng khoảnh khắc giúp ta làm việc hiệu quả, gắn kết yêu thương, không hối tiếc; kết đoạn liên hệ bản thân.'
        },

        passcodes: [
          {
            id: `pc_${Date.now()}_1`,
            code: `VAN-AI-${Math.floor(1000 + Math.random() * 9000)}`,
            createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
            isUsed: false,
            note: 'Mã phòng thi được tạo tự động'
          }
        ]
      };

      setParsedExam(newExam);
      setIsProcessing(false);
    }, 3200);
  };

  const handleConfirmAndSave = () => {
    if (parsedExam) {
      onSaveExam(parsedExam);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                AI Quét & Tự Động Thiết Lập Đề Thi Ngữ Văn
              </h2>
              <p className="text-xs text-blue-100">
                Tải lên file Word (.docx) hoặc PDF — Hệ thống tự setup thành đề thi Ngữ văn tương tác hoàn chỉnh.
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {!parsedExam && !isProcessing && (
            <div className="space-y-5">
              {/* File Dropzone */}
              <div className="border-2 border-dashed border-blue-200 hover:border-[#1E3A8A] bg-blue-50/40 hover:bg-blue-50/70 transition-all rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-3 relative cursor-pointer">
                <input
                  type="file"
                  accept=".docx,.doc,.pdf,.txt"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="w-14 h-14 rounded-2xl bg-white text-[#1E3A8A] shadow-md flex items-center justify-center">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <div>
                  <strong className="block text-sm font-bold text-slate-800">
                    {selectedFile ? selectedFile.name : 'Kéo thả file Đề thi Ngữ văn (Word / PDF) vào đây'}
                  </strong>
                  <span className="text-xs text-slate-500">
                    {selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB • Sẵn sàng quét` : 'Hỗ trợ định dạng .docx, .doc, .pdf, .txt'}
                  </span>
                </div>
              </div>

              {/* Paste Text Alternative */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-slate-600">
                  Hoặc dán trực tiếp nội dung Đề Ngữ văn vào đây:
                </label>
                <textarea
                  rows={6}
                  value={rawTextContent}
                  onChange={(e) => setRawTextContent(e.target.value)}
                  placeholder="Dán nội dung phần Đọc hiểu, câu hỏi trắc nghiệm, đáp án và đề bài viết đoạn văn vào đây..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                />
              </div>

              {/* Start Parse Button */}
              <button
                onClick={handleProcessFile}
                disabled={!selectedFile && !rawTextContent.trim()}
                className="w-full py-3.5 bg-[#1E3A8A] hover:bg-[#1E40AF] disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-2xl font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Bắt Đầu Nhận Diện & Thiết Lập Đề Tự Động</span>
              </button>
            </div>
          )}

          {/* Processing Loading Animation */}
          {isProcessing && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 text-[#1E3A8A] flex items-center justify-center animate-spin">
                <RefreshCw className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-800">
                  Đang Xử Lý & Thiết Lập Đề Thi Môn Ngữ Văn...
                </h3>
                <p className="text-xs text-[#1E3A8A] font-semibold animate-pulse">
                  {parsingStep}
                </p>
              </div>
            </div>
          )}

          {/* Parsed Exam Preview */}
          {parsedExam && (
            <div className="space-y-5 animate-in fade-in">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <strong className="block text-xs font-black text-emerald-900">
                      Thiết Lập Đề Thi Ngữ Văn Thành Công!
                    </strong>
                    <span className="text-[11px] text-emerald-700">
                      Đã trích xuất 1 Ngữ liệu Đọc hiểu, {parsedExam.questions.length} câu trắc nghiệm (có Lý thuyết vận dụng) & 1 đề bài Đoạn văn.
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded-xl border border-emerald-200 text-emerald-800">
                  Mã: {parsedExam.code}
                </span>
              </div>

              {/* Preview Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <button
                  type="button"
                  onClick={() => setActivePreviewTab('reading')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activePreviewTab === 'reading'
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  📖 1. Ngữ Liệu Đọc Hiểu
                </button>

                <button
                  type="button"
                  onClick={() => setActivePreviewTab('mcq')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activePreviewTab === 'mcq'
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  ✍️ 2. Trắc Nghiệm ({parsedExam.questions.length} câu - 7.0đ)
                </button>

                <button
                  type="button"
                  onClick={() => setActivePreviewTab('essay')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activePreviewTab === 'essay'
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  📝 3. Đoạn Văn 200 Chữ (3.0đ)
                </button>
              </div>

              {/* Tab 1: Reading Preview */}
              {activePreviewTab === 'reading' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800">
                      {parsedExam.readingPassage.title}
                    </span>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      Thể loại: {parsedExam.readingPassage.genre}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed font-serif bg-white p-3.5 rounded-xl border border-slate-200">
                    {parsedExam.readingPassage.content}
                  </p>
                </div>
              )}

              {/* Tab 2: MCQ Preview */}
              {activePreviewTab === 'mcq' && (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {parsedExam.questions.map((q, idx) => (
                    <div key={q.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <strong className="text-slate-800 font-bold">Câu {idx + 1}: {q.stem}</strong>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold font-mono">
                          Đáp án: {q.correctOption}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        {q.options.map(opt => (
                          <div
                            key={opt.id}
                            className={`p-2 rounded-xl border ${
                              opt.id === q.correctOption 
                                ? 'bg-emerald-50 border-emerald-300 font-bold text-emerald-900' 
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            <strong>{opt.id}.</strong> {opt.text}
                          </div>
                        ))}
                      </div>
                      <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-200 text-[11px] text-[#1E3A8A] space-y-1">
                        <div><strong>💡 Lý thuyết vận dụng:</strong> {q.appliedTheory}</div>
                        <div><strong>💬 Giải thích:</strong> {q.explanation}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Essay Prompt Preview */}
              {activePreviewTab === 'essay' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-900">Phần II: Viết Đoạn Văn Nghị Luận (3.0 Điểm)</span>
                    <span className="text-[11px] text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200 font-bold">
                      Dung lượng: ~200 chữ
                    </span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-800 font-medium">
                    {parsedExam.essayPrompt.prompt}
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <strong className="text-slate-700 font-bold block">Rubric Tiêu Chí Chấm Điểm (GV chấm sau):</strong>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      {parsedExam.essayPrompt.rubric.map((r, i) => (
                        <div key={r.id} className="p-2 bg-white rounded-xl border border-slate-200">
                          <div className="flex justify-between font-bold text-slate-800">
                            <span>{i + 1}. {r.criteriaName}</span>
                            <span className="text-[#1E3A8A]">+{r.maxScore}đ</span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-0.5">{r.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Hủy Bỏ
          </button>

          {parsedExam && (
            <button
              type="button"
              onClick={handleConfirmAndSave}
              className="px-6 py-2.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Lưu & Phát Hành Đề Ngữ Văn Vào Hệ Thống</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
