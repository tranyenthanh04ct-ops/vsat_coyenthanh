import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Save, 
  BookOpen, 
  FileText, 
  Sparkles, 
  Layers, 
  Feather,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Shuffle,
  Table,
  ListChecks,
  Copy,
  Info
} from 'lucide-react';
import { 
  Exam, 
  LiteratureQuestion, 
  LiteratureOption, 
  EssayRubricCriteria,
  QuestionType,
  TrueFalseSubItem,
  MatchingItem
} from '../../types/vsat';

interface ExamEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (exam: Exam) => void;
  onDelete?: (examId: string) => void;
  initialExam?: Exam | null;
  currentTeacherName: string;
}

export const ExamEditorModal: React.FC<ExamEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialExam,
  currentTeacherName,
}) => {
  const [activeTab, setActiveTab] = useState<'info_passage' | 'questions' | 'essay'>('info_passage');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Exam info & Reading passage
  const [examTitle, setExamTitle] = useState<string>('');
  const [examCode, setExamCode] = useState<string>('');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [passageTitle, setPassageTitle] = useState<string>('');
  const [passageAuthor, setPassageAuthor] = useState<string>('');
  const [passageGenre, setPassageGenre] = useState<string>('Nghị luận xã hội');
  const [passageSource, setPassageSource] = useState<string>('');
  const [passageContent, setPassageContent] = useState<string>('');

  // Questions (Dạng 1, 2, 3)
  const [questions, setQuestions] = useState<LiteratureQuestion[]>([]);

  // Essay Prompt (Dạng 4: 30đ)
  const [essayPrompt, setEssayPrompt] = useState<string>('');
  const [essaySampleGuide, setEssaySampleGuide] = useState<string>('');

  // Synchronize state
  useEffect(() => {
    if (isOpen) {
      setShowDeleteConfirm(false);
      if (initialExam) {
        setExamTitle(initialExam.title);
        setExamCode(initialExam.code);
        setDurationMinutes(initialExam.durationMinutes || 60);
        setPassageTitle(initialExam.readingPassage.title || '');
        setPassageAuthor(initialExam.readingPassage.author || '');
        setPassageGenre(initialExam.readingPassage.genre || 'Nghị luận xã hội');
        setPassageSource(initialExam.readingPassage.source || '');
        setPassageContent(initialExam.readingPassage.content || '');
        setQuestions(initialExam.questions || []);
        setEssayPrompt(initialExam.essayPrompt?.prompt || '');
        setEssaySampleGuide(initialExam.essayPrompt?.sampleGuide || '');
      } else {
        // Defaults for new 150-point exam
        setExamTitle('Đề Thi Đánh Giá Năng Lực V-SAT Môn Ngữ Văn Mới');
        setExamCode(`VSAT-VAN-${Math.floor(1000 + Math.random() * 9000)}`);
        setDurationMinutes(60);
        setPassageTitle('Trích đoạn văn bản đọc hiểu');
        setPassageAuthor('Tác giả');
        setPassageGenre('Nghị luận xã hội');
        setPassageSource('Tuyển tập Văn học');
        setPassageContent(`Có những bài học chỉ thời gian mới có thể dạy cho chúng ta. Hãy sống trọn vẹn từng ngày, yêu thương và cống hiến hết mình cho cuộc đời này...`);
        
        // Sample questions for each type
        setQuestions([
          {
            id: `q_tf_${Date.now()}`,
            questionNumber: 1,
            type: 'TRUE_FALSE',
            stem: 'Dựa vào đoạn trích trên, hãy xác định tính Đúng/Sai của các nhận định dưới đây:',
            points: 6.0,
            trueFalseItems: [
              { id: 'a', statement: 'Văn bản thuộc phong cách ngôn ngữ chính luận.', correctValue: true },
              { id: 'b', statement: 'Phương thức biểu đạt chính là Thuyết minh khoa học.', correctValue: false },
              { id: 'c', statement: 'Tác giả khẳng định giá trị của lòng yêu thương và cống hiến.', correctValue: true },
              { id: 'd', statement: 'Văn bản khuyên con người nên sống vị kỷ.', correctValue: false }
            ],
            explanation: 'Văn bản nghị luận xã hội giàu tính biểu cảm và thông điệp nhân văn.',
            appliedTheory: '📖 Lý thuyết vận dụng: Xác định phong cách ngôn ngữ và phương thức biểu đạt.',
            praiseMessage: '🎉 Rất tốt! Bạn làm chủ kiến thức Đọc hiểu rất chắc.'
          },
          {
            id: `q_match_${Date.now()}`,
            questionNumber: 2,
            type: 'MATCHING',
            stem: 'Hãy ghép mỗi từ ngữ / hình ảnh ở Cột I với ý nghĩa tương ứng ở Cột II:',
            points: 6.0,
            leftColumn: [
              { id: '1', text: 'Thời gian' },
              { id: '2', text: 'Cống hiến' },
              { id: '3', text: 'Yêu thương' },
              { id: '4', text: 'Sống trọn vẹn' }
            ],
            rightColumn: [
              { id: 'A', text: 'Giá trị gắn kết tâm hồn con người' },
              { id: 'B', text: 'Thước đo của sự trưởng thành và trải nghiệm' },
              { id: 'C', text: 'Ý thức trách nhiệm và sự sẻ chia vô tư' },
              { id: 'D', text: 'Thái độ sống tích cực, hết mình từng khoảnh khắc' },
              { id: 'E', text: 'Sự lãng phí tuổi trẻ' }
            ],
            correctPairs: {
              '1': 'B',
              '2': 'C',
              '3': 'A',
              '4': 'D'
            },
            explanation: 'Thời gian (B), Cống hiến (C), Yêu thương (A), Sống trọn vẹn (D).',
            appliedTheory: '📖 Lý thuyết vận dụng: Phép đối chiếu ngữ nghĩa tương đồng.',
            praiseMessage: '🌟 Tuyệt vời! Bạn ghép các cặp từ ngữ rất chính xác.'
          },
          {
            id: `q_mcq_${Date.now()}`,
            questionNumber: 3,
            type: 'MCQ_GROUP',
            stem: 'Thông điệp sâu sắc nhất mà tác giả muốn gửi gắm qua văn bản là gì?',
            points: 6.0,
            options: [
              { id: 'A', text: 'Sống vị kỷ để bảo vệ bản thân' },
              { id: 'B', text: 'Trân trọng thời gian, sống yêu thương và cống hiến hết mình' },
              { id: 'C', text: 'Xa lánh cuộc đời để tìm kiếm sự bình yên' },
              { id: 'D', text: 'Chỉ tập trung vào công việc kiếm tiền' }
            ],
            correctOption: 'B',
            explanation: 'Văn bản kêu gọi thái độ sống tích cực, yêu thương và cống hiến.',
            appliedTheory: '📖 Lý thuyết vận dụng: Khái quát tư tưởng chủ đạo của văn bản đọc hiểu.',
            praiseMessage: '🏆 Xuất sắc!'
          }
        ]);

        setEssayPrompt('Từ nội dung đoạn trích ở phần Đọc hiểu, anh/chị hãy viết một bài văn/đoạn văn nghị luận (khoảng 200 - 300 chữ) bàn về ý nghĩa của việc sống cống hiến và yêu thương trong xã hội hiện đại.');
        setEssaySampleGuide('Mở bài (5đ); Thân bài giải thích, dẫn chứng thực tế (12.5đ); Rút ra bài học hành động (5đ); Sáng tạo và chính tả (7.5đ).');
      }
    }
  }, [isOpen, initialExam]);

  // Handlers for Questions
  const handleAddQuestion = (type: QuestionType = 'TRUE_FALSE') => {
    const nextNumber = questions.length + 1;
    let newQ: LiteratureQuestion;

    if (type === 'TRUE_FALSE') {
      newQ = {
        id: `q_tf_${Date.now()}`,
        questionNumber: nextNumber,
        type: 'TRUE_FALSE',
        stem: 'Dựa vào ngữ liệu đọc hiểu, hãy xác định tính Đúng/Sai của các nhận định sau:',
        points: 6.0,
        trueFalseItems: [
          { id: 'a', statement: 'Nhận định 1 về nội dung hoặc nghệ thuật của văn bản.', correctValue: true },
          { id: 'b', statement: 'Nhận định 2 về biện pháp tu từ được sử dụng.', correctValue: false },
          { id: 'c', statement: 'Nhận định 3 về cảm xúc và thái độ của tác giả.', correctValue: true },
          { id: 'd', statement: 'Nhận định 4 về thông điệp tư tưởng tác phẩm.', correctValue: false }
        ],
        explanation: 'Giải thích chi tiết các mệnh đề đúng/sai.',
        appliedTheory: '📖 Lý thuyết vận dụng trọng tâm của câu hỏi.',
        praiseMessage: '🎉 Xuất sắc! Bạn đã chọn rất chính xác.'
      };
    } else if (type === 'MATCHING') {
      newQ = {
        id: `q_match_${Date.now()}`,
        questionNumber: nextNumber,
        type: 'MATCHING',
        stem: 'Hãy ghép mỗi mục ở Cột I với phương án tương ứng ở Cột II:',
        points: 6.0,
        leftColumn: [
          { id: '1', text: 'Mục 1 bên trái' },
          { id: '2', text: 'Mục 2 bên trái' },
          { id: '3', text: 'Mục 3 bên trái' },
          { id: '4', text: 'Mục 4 bên trái' }
        ],
        rightColumn: [
          { id: 'A', text: 'Phương án A bên phải' },
          { id: 'B', text: 'Phương án B bên phải' },
          { id: 'C', text: 'Phương án C bên phải' },
          { id: 'D', text: 'Phương án D bên phải' },
          { id: 'E', text: 'Phương án E (nhiễu)' }
        ],
        correctPairs: {
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D'
        },
        explanation: 'Giải thích logic ghép cặp đối chiếu.',
        appliedTheory: '📖 Lý thuyết vận dụng ghép hợp.',
        praiseMessage: '🌟 Ghép đôi hoàn hảo!'
      };
    } else {
      newQ = {
        id: `q_mcq_${Date.now()}`,
        questionNumber: nextNumber,
        type: 'MCQ_GROUP',
        stem: 'Nội dung câu hỏi trắc nghiệm 4 lựa chọn:',
        points: 6.0,
        options: [
          { id: 'A', text: 'Phương án lựa chọn A' },
          { id: 'B', text: 'Phương án lựa chọn B' },
          { id: 'C', text: 'Phương án lựa chọn C' },
          { id: 'D', text: 'Phương án lựa chọn D' }
        ],
        correctOption: 'A',
        explanation: 'Lời giải thích chi tiết cho đáp án đúng.',
        appliedTheory: '📖 Lý thuyết vận dụng / Quy tắc tiếng Việt liên quan.',
        praiseMessage: '🎉 Chính xác!'
      };
    }

    setQuestions([...questions, newQ]);
  };

  const handleDeleteQuestion = (index: number) => {
    const updated = questions.filter((_, i) => i !== index);
    const renumbered = updated.map((q, i) => ({ ...q, questionNumber: i + 1 }));
    setQuestions(renumbered);
  };

  const handleUpdateQuestion = (index: number, updatedQ: LiteratureQuestion) => {
    const copy = [...questions];
    copy[index] = updatedQ;
    setQuestions(copy);
  };

  // Save Exam
  const handleSaveExam = () => {
    if (!examTitle.trim()) {
      alert('Vui lòng nhập tên đề thi!');
      return;
    }
    if (!passageContent.trim()) {
      alert('Vui lòng nhập nội dung ngữ liệu đọc hiểu!');
      return;
    }

    const calculatedTotalMcqPoints = questions.reduce((sum, q) => sum + (q.points || 6.0), 0);

    const savedExam: Exam = {
      id: initialExam?.id || `exam_van_${Date.now()}`,
      code: examCode.trim() || `VSAT-VAN-${Date.now()}`,
      title: examTitle.trim(),
      subject: 'Ngữ văn',
      description: initialExam?.description || 'Đề thi V-SAT môn Ngữ văn chuẩn hóa 150 điểm.',
      durationMinutes: durationMinutes || 60,
      totalPoints: 150.0,
      mcqPoints: calculatedTotalMcqPoints || 120.0,
      essayPoints: 30.0,
      createdBy: initialExam?.createdBy || currentTeacherName,
      teacherCode: initialExam?.teacherCode || 'GV-VAN-2026',
      createdAt: initialExam?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: initialExam?.status || 'PUBLISHED',

      readingPassage: {
        title: passageTitle.trim(),
        author: passageAuthor.trim(),
        genre: passageGenre,
        source: passageSource.trim(),
        content: passageContent.trim()
      },

      questions: questions,

      essayPrompt: {
        id: initialExam?.essayPrompt?.id || `essay_${Date.now()}`,
        questionNumber: questions.length + 1,
        prompt: essayPrompt.trim(),
        maxScore: 30.0,
        minWords: 180,
        maxWords: 350,
        sampleGuide: essaySampleGuide.trim(),
        rubric: [
          { id: 'c1', criteriaName: 'Cấu trúc bài/đoạn văn nghị luận', maxScore: 5.0, description: 'Bố cục mở - thân - kết rõ ràng' },
          { id: 'c2', criteriaName: 'Xác định đúng vấn đề nghị luận', maxScore: 5.0, description: 'Đúng trọng tâm yêu cầu đề bài' },
          { id: 'c3', criteriaName: 'Luận điểm, lí lẽ & Dẫn chứng', maxScore: 12.5, description: 'Lập luận sắc bén, dẫn chứng sinh động' },
          { id: 'c4', criteriaName: 'Chính tả, ngữ pháp & Sáng tạo', maxScore: 7.5, description: 'Diễn đạt lưu loát, giàu hình ảnh' }
        ]
      },

      passcodes: initialExam?.passcodes || [
        {
          id: `pc_${Date.now()}_1`,
          code: `VSAT-2026-CODE-${Math.floor(1000 + Math.random() * 9000)}`,
          createdAt: new Date().toISOString(),
          isUsed: false,
          note: 'Mật khẩu ca thi mặc định'
        }
      ]
    };

    onSave(savedExam);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-5xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black">
              <Feather className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white">
                {initialExam ? 'Chỉnh Sửa Đề Thi V-SAT Môn Ngữ Văn' : 'Soạn Thảo Đề Thi V-SAT Môn Ngữ Văn Mới'}
              </h2>
              <p className="text-xs text-blue-100">
                Thang điểm chuẩn 150 điểm • Hỗ trợ 04 dạng câu hỏi khảo thí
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

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 px-6 bg-slate-50 gap-4">
          <button
            onClick={() => setActiveTab('info_passage')}
            className={`py-3 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'info_passage'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Thông Tin & Ngữ Liệu Đọc Hiểu</span>
          </button>

          <button
            onClick={() => setActiveTab('questions')}
            className={`py-3 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'questions'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>2. Danh Sách Câu Hỏi Trắc Nghiệm ({questions.length} câu)</span>
          </button>

          <button
            onClick={() => setActiveTab('essay')}
            className={`py-3 text-xs font-black transition-all flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'essay'
                ? 'border-[#EA580C] text-[#EA580C]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Feather className="w-4 h-4" />
            <span>3. Đề Viết Luận (Dạng 4: 30đ)</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: THÔNG TIN & NGỮ LIỆU ĐỌC HIỂU */}
          {activeTab === 'info_passage' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-700">Tên Đề Thi:</label>
                  <input
                    type="text"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    placeholder="VD: Đề Khảo Sát Năng Lực V-SAT Môn Ngữ Văn..."
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase text-slate-700">Mã Đề Thi:</label>
                  <input
                    type="text"
                    value={examCode}
                    onChange={(e) => setExamCode(e.target.value)}
                    placeholder="VD: VSAT-VAN-2026"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              </div>

              {/* Ngữ Liệu Đọc Hiểu */}
              <div className="p-5 bg-blue-50/50 rounded-3xl border border-blue-200/80 space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#1E3A8A]" />
                  <h3 className="text-xs font-black uppercase text-[#1E3A8A]">
                    Ngữ Liệu Đọc Hiểu Môn Ngữ Văn
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={passageTitle}
                    onChange={(e) => setPassageTitle(e.target.value)}
                    placeholder="Tên văn bản / Trích đoạn..."
                    className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={passageAuthor}
                    onChange={(e) => setPassageAuthor(e.target.value)}
                    placeholder="Tên tác giả..."
                    className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold"
                  />
                  <select
                    value={passageGenre}
                    onChange={(e) => setPassageGenre(e.target.value)}
                    className="p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <option value="Thơ">Thơ</option>
                    <option value="Văn xuôi">Văn xuôi nghệ thuật</option>
                    <option value="Nghị luận xã hội">Nghị luận xã hội</option>
                    <option value="Văn bản thông tin">Văn bản thông tin</option>
                    <option value="Kịch">Kịch</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Toàn văn ngữ liệu đọc hiểu:</label>
                  <textarea
                    rows={8}
                    value={passageContent}
                    onChange={(e) => setPassageContent(e.target.value)}
                    placeholder="Dán toàn bộ nội dung ngữ liệu đọc hiểu do giáo viên biên soạn tại đây..."
                    className="w-full p-4 bg-white border border-slate-300 rounded-2xl text-xs font-serif leading-relaxed text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CÁC DẠNG CÂU HỎI TRẮC NGHIỆM */}
          {activeTab === 'questions' && (
            <div className="space-y-6">
              {/* Quick Add Bar with 3 Type Selectors */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="space-y-0.5 text-center sm:text-left">
                  <span className="text-xs font-black text-slate-800">Thêm câu hỏi mới theo định dạng V-SAT:</span>
                  <p className="text-[11px] text-slate-500">Mỗi câu trắc nghiệm chuẩn có thang điểm 6.0 điểm</p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleAddQuestion('TRUE_FALSE')}
                    className="px-3 py-2 bg-blue-100 hover:bg-blue-200 text-[#1E3A8A] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Table className="w-3.5 h-3.5" />
                    <span>+ Dạng 1: Đúng/Sai</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddQuestion('MATCHING')}
                    className="px-3 py-2 bg-orange-100 hover:bg-orange-200 text-[#EA580C] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>+ Dạng 2: Ghép Hợp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddQuestion('MCQ_GROUP')}
                    className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ListChecks className="w-3.5 h-3.5" />
                    <span>+ Dạng 3: 4 Lựa Chọn</span>
                  </button>
                </div>
              </div>

              {/* Question list */}
              <div className="space-y-6">
                {questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-5 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4 relative"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-[#1E3A8A] text-white font-black text-xs flex items-center justify-center">
                          C{idx + 1}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {q.type === 'TRUE_FALSE' && 'Dạng 1: Đúng / Sai (6.0đ)'}
                          {q.type === 'MATCHING' && 'Dạng 2: Ghép Hợp (6.0đ)'}
                          {q.type === 'MCQ_GROUP' && 'Dạng 3: 4 Lựa Chọn (6.0đ)'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteQuestion(idx)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title="Xóa câu hỏi này"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Stem Input */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Nội dung câu hỏi / Mệnh đề dẫn:</label>
                      <textarea
                        rows={2}
                        value={q.stem}
                        onChange={(e) => handleUpdateQuestion(idx, { ...q, stem: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
                      />
                    </div>

                    {/* DẠNG 1: 4 TIỂU MỤC ĐÚNG/SAI */}
                    {q.type === 'TRUE_FALSE' && q.trueFalseItems && (
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <span className="text-[11px] font-black uppercase text-[#1E3A8A]">4 Tiểu Mục Đúng / Sai (a, b, c, d):</span>
                        <div className="space-y-2">
                          {q.trueFalseItems.map((item, itemIdx) => (
                            <div key={item.id} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-200">
                              <span className="w-6 font-bold text-center text-[#1E3A8A] font-mono">
                                {item.id})
                              </span>
                              <input
                                type="text"
                                value={item.statement}
                                onChange={(e) => {
                                  const updatedItems = [...(q.trueFalseItems || [])];
                                  updatedItems[itemIdx] = { ...item, statement: e.target.value };
                                  handleUpdateQuestion(idx, { ...q, trueFalseItems: updatedItems });
                                }}
                                placeholder="Nội dung mệnh đề nhận định..."
                                className="flex-1 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                              />
                              {/* Toggle True/False */}
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updatedItems = [...(q.trueFalseItems || [])];
                                    updatedItems[itemIdx] = { ...item, correctValue: true };
                                    handleUpdateQuestion(idx, { ...q, trueFalseItems: updatedItems });
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                    item.correctValue === true
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-white border border-slate-300 text-slate-500'
                                  }`}
                                >
                                  Đúng
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updatedItems = [...(q.trueFalseItems || [])];
                                    updatedItems[itemIdx] = { ...item, correctValue: false };
                                    handleUpdateQuestion(idx, { ...q, trueFalseItems: updatedItems });
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                    item.correctValue === false
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-white border border-slate-300 text-slate-500'
                                  }`}
                                >
                                  Sai
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* DẠNG 2: GHÉP HỢP */}
                    {q.type === 'MATCHING' && q.leftColumn && q.rightColumn && (
                      <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                        <span className="text-[11px] font-black uppercase text-[#EA580C]">Thiết lập Cột I và Cột II:</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {/* Cột trái */}
                          <div className="space-y-1.5 p-3 bg-blue-50/50 rounded-2xl border border-blue-200">
                            <span className="font-bold text-[#1E3A8A]">Cột I (Ý hỏi 1, 2, 3, 4):</span>
                            {q.leftColumn.map((left, lIdx) => (
                              <div key={left.id} className="flex items-center gap-1.5">
                                <span className="w-5 font-bold text-center">[{left.id}]</span>
                                <input
                                  type="text"
                                  value={left.text}
                                  onChange={(e) => {
                                    const updatedL = [...(q.leftColumn || [])];
                                    updatedL[lIdx] = { ...left, text: e.target.value };
                                    handleUpdateQuestion(idx, { ...q, leftColumn: updatedL });
                                  }}
                                  className="flex-1 p-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                                />
                              </div>
                            ))}
                          </div>

                          {/* Cột phải */}
                          <div className="space-y-1.5 p-3 bg-orange-50/50 rounded-2xl border border-orange-200">
                            <span className="font-bold text-[#EA580C]">Cột II (Phương án A, B, C, D, E):</span>
                            {q.rightColumn.map((right, rIdx) => (
                              <div key={right.id} className="flex items-center gap-1.5">
                                <span className="w-5 font-bold text-center">[{right.id}]</span>
                                <input
                                  type="text"
                                  value={right.text}
                                  onChange={(e) => {
                                    const updatedR = [...(q.rightColumn || [])];
                                    updatedR[rIdx] = { ...right, text: e.target.value };
                                    handleUpdateQuestion(idx, { ...q, rightColumn: updatedR });
                                  }}
                                  className="flex-1 p-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Mapping selection */}
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                          <span className="font-bold text-slate-700">Đáp án chuẩn ghép cặp:</span>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {q.leftColumn.map(left => (
                              <div key={left.id} className="flex items-center gap-1">
                                <span className="font-bold">[{left.id}] &rarr;</span>
                                <select
                                  value={q.correctPairs?.[left.id] || 'A'}
                                  onChange={(e) => {
                                    const updatedPairs = { ...(q.correctPairs || {}), [left.id]: e.target.value };
                                    handleUpdateQuestion(idx, { ...q, correctPairs: updatedPairs });
                                  }}
                                  className="p-1 bg-white border border-slate-300 rounded-md font-bold"
                                >
                                  {q.rightColumn?.map(r => (
                                    <option key={r.id} value={r.id}>{r.id}</option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* DẠNG 3: MCQ 4 LỰA CHỌN */}
                    {q.type === 'MCQ_GROUP' && q.options && (
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <span className="text-[11px] font-black uppercase text-emerald-800">4 Phương Án Lựa Chọn (Chọn 1 đáp án đúng):</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => (
                            <div key={opt.id} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-200">
                              <button
                                type="button"
                                onClick={() => handleUpdateQuestion(idx, { ...q, correctOption: opt.id })}
                                className={`w-7 h-7 rounded-lg font-black text-xs transition-colors cursor-pointer shrink-0 ${
                                  q.correctOption === opt.id
                                    ? 'bg-emerald-600 text-white shadow-xs'
                                    : 'bg-slate-200 text-slate-700 hover:bg-emerald-100'
                                }`}
                                title="Click để đặt làm đáp án đúng"
                              >
                                {opt.id}
                              </button>
                              <input
                                type="text"
                                value={opt.text}
                                onChange={(e) => {
                                  const updatedOpts = [...(q.options || [])];
                                  updatedOpts[optIdx] = { ...opt, text: e.target.value };
                                  handleUpdateQuestion(idx, { ...q, options: updatedOpts });
                                }}
                                className="flex-1 p-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Sư phạm: Giải thích & Lý thuyết */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-500">Lời giải thích chi tiết:</label>
                        <textarea
                          rows={2}
                          value={q.explanation}
                          onChange={(e) => handleUpdateQuestion(idx, { ...q, explanation: e.target.value })}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-500">Lý thuyết vận dụng trọng tâm:</label>
                        <textarea
                          rows={2}
                          value={q.appliedTheory}
                          onChange={(e) => handleUpdateQuestion(idx, { ...q, appliedTheory: e.target.value })}
                          className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ĐỀ VIẾT LUẬN */}
          {activeTab === 'essay' && (
            <div className="space-y-4">
              <div className="p-5 bg-orange-50/50 rounded-3xl border border-orange-200 space-y-3">
                <div className="flex items-center gap-2">
                  <Feather className="w-4 h-4 text-[#EA580C]" />
                  <h3 className="text-xs font-black uppercase text-[#EA580C]">
                    Dạng 4: Viết Luận Môn Ngữ Văn (30.0 Điểm)
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Đề bài viết luận / nghị luận:</label>
                  <textarea
                    rows={4}
                    value={essayPrompt}
                    onChange={(e) => setEssayPrompt(e.target.value)}
                    placeholder="Nhập đề bài viết bài văn / đoạn văn nghị luận..."
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl text-xs font-semibold leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Hướng dẫn chấm / Gợi ý dàn ý của Giáo viên:</label>
                  <textarea
                    rows={4}
                    value={essaySampleGuide}
                    onChange={(e) => setEssaySampleGuide(e.target.value)}
                    placeholder="Gợi ý các ý chính và biểu điểm phân chia..."
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl text-xs font-semibold leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {initialExam && onDelete && (
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Xóa Đề Thi Này</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Hủy Bỏ
            </button>

            <button
              type="button"
              onClick={handleSaveExam}
              className="px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>Lưu Đề Thi (Thang 150 Điểm)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-60 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 border border-rose-200">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-sm font-black text-slate-900">Xác Nhận Xóa Đề Thi?</h3>
              <p className="text-xs text-slate-500">Hành động này không thể hoàn tác.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  if (initialExam && onDelete) {
                    onDelete(initialExam.id);
                    onClose();
                  }
                }}
                className="py-2 bg-rose-600 text-white rounded-xl text-xs font-bold"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
