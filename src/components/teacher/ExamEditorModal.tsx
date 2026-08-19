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
  AlertTriangle
} from 'lucide-react';
import { Exam, LiteratureQuestion, LiteratureOption, EssayRubricCriteria } from '../../types/vsat';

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
  const [activeTab, setActiveTab] = useState<'info_passage' | 'mcq' | 'essay'>('info_passage');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Exam info & Reading passage
  const [examTitle, setExamTitle] = useState<string>('');
  const [examCode, setExamCode] = useState<string>('');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [passageTitle, setPassageTitle] = useState<string>('');
  const [passageAuthor, setPassageAuthor] = useState<string>('');
  const [passageGenre, setPassageGenre] = useState<any>('Nghị luận xã hội');
  const [passageSource, setPassageSource] = useState<string>('');
  const [passageContent, setPassageContent] = useState<string>('');

  // Multiple Choice Questions
  const [questions, setQuestions] = useState<LiteratureQuestion[]>([]);

  // Essay Prompt
  const [essayPrompt, setEssayPrompt] = useState<string>('');
  const [essaySampleGuide, setEssaySampleGuide] = useState<string>('');

  // Synchronize state when initialExam changes or modal opens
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
        setEssayPrompt(initialExam.essayPrompt.prompt || '');
        setEssaySampleGuide(initialExam.essayPrompt.sampleGuide || '');
      } else {
        // Defaults for new exam
        setExamTitle('Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn Môn Ngữ Văn');
        setExamCode(`VAN-2026-${Math.floor(100 + Math.random() * 900)}`);
        setDurationMinutes(60);
        setPassageTitle('Trích đoạn văn bản đọc hiểu');
        setPassageAuthor('Tác giả');
        setPassageGenre('Nghị luận xã hội');
        setPassageSource('Tuyển tập văn học');
        setPassageContent(`Có những bài học chỉ thời gian mới có thể dạy cho chúng ta. Hãy sống trọn vẹn từng ngày, yêu thương và cống hiến hết mình cho cuộc đời này...`);
        setQuestions([
          {
            id: `q_${Date.now()}_1`,
            questionNumber: 1,
            stem: 'Xác định phương thức biểu đạt chính của đoạn trích trên:',
            options: [
              { id: 'A', text: 'Phương thức Tự sự' },
              { id: 'B', text: 'Phương thức Biểu cảm' },
              { id: 'C', text: 'Phương thức Nghị luận' },
              { id: 'D', text: 'Phương thức Thuyết minh' }
            ],
            correctOption: 'C',
            explanation: 'Đoạn trích bàn luận bằng các luận điểm, lí lẽ để thuyết phục người đọc.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phương thức Nghị luận dùng lí lẽ, dẫn chứng nhằm làm sáng tỏ một quan điểm sống.',
            praiseMessage: '🎉 Xuất sắc! Bạn đã nhận diện phương thức biểu đạt rất chuẩn xác.',
            points: 1.0
          },
          {
            id: `q_${Date.now()}_2`,
            questionNumber: 2,
            stem: 'Nêu nội dung chính của văn bản đọc hiểu trên:',
            options: [
              { id: 'A', text: 'Khuyên con người trân trọng thời gian và sống có ý nghĩa' },
              { id: 'B', text: 'Mô tả vẻ đẹp của thiên nhiên bốn mùa' },
              { id: 'C', text: 'Phê phán lối sống vội vã' },
              { id: 'D', text: 'Tôn vinh thành công trong sự nghiệp' }
            ],
            correctOption: 'A',
            explanation: 'Toàn văn bản xoay quanh thông điệp trân trọng từng khoảnh khắc cuộc đời.',
            appliedTheory: '📖 Lý thuyết vận dụng: Nội dung chính là tư tưởng chủ đạo bao trùm toàn bộ các câu chữ trong văn bản.',
            praiseMessage: '✨ Rất tốt! Bạn nắm bắt ý nghĩa toàn văn rất nhạy bén.',
            points: 1.0
          }
        ]);
        setEssayPrompt('Từ nội dung đoạn trích ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về ý nghĩa của việc trân trọng thời gian đối với người trẻ.');
        setEssaySampleGuide('Mở đoạn nêu vấn đề (0.5đ); Thân đoạn giải thích, phân tích dẫn chứng, phản biện (1.75đ); Kết đoạn liên hệ bản thân (0.75đ).');
      }
    }
  }, [isOpen, initialExam]);

  if (!isOpen) return null;

  const handleAddQuestion = () => {
    const nextNum = questions.length + 1;
    const newQ: LiteratureQuestion = {
      id: `q_${Date.now()}_${nextNum}`,
      questionNumber: nextNum,
      stem: `Câu ${nextNum}: Nhập nội dung câu hỏi đọc hiểu / Tiếng Việt tại đây...`,
      options: [
        { id: 'A', text: 'Phương án A' },
        { id: 'B', text: 'Phương án B' },
        { id: 'C', text: 'Phương án C' },
        { id: 'D', text: 'Phương án D' }
      ],
      correctOption: 'A',
      explanation: 'Giải thích chi tiết vì sao phương án A đúng...',
      appliedTheory: '📖 Lý thuyết vận dụng: Ghi chú kiến thức trọng tâm cần nhớ cho câu hỏi này...',
      praiseMessage: '🎉 Rất tốt! Bạn đã trả lời hoàn toàn chính xác.',
      points: 1.0
    };
    setQuestions([...questions, newQ]);
  };

  const handleRemoveQuestion = (idx: number) => {
    if (questions.length <= 1) return;
    const updated = questions.filter((_, i) => i !== idx).map((q, i) => ({
      ...q,
      questionNumber: i + 1
    }));
    setQuestions(updated);
  };

  const handleUpdateQuestion = (idx: number, field: keyof LiteratureQuestion, value: any) => {
    const updated = [...questions];
    updated[idx] = { ...updated[idx], [field]: value };
    setQuestions(updated);
  };

  const handleUpdateOption = (qIdx: number, optId: 'A' | 'B' | 'C' | 'D', text: string) => {
    const updated = [...questions];
    updated[qIdx].options = updated[qIdx].options.map(opt => 
      opt.id === optId ? { ...opt, text } : opt
    );
    setQuestions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalExam: Exam = {
      id: initialExam?.id || `exam_van_${Date.now()}`,
      code: examCode.trim() || `VAN-2026-${Math.floor(100 + Math.random() * 900)}`,
      title: examTitle.trim() || 'Đề Khảo Sát Môn Ngữ Văn',
      subject: 'Ngữ văn',
      description: `Đề thi Đọc hiểu và Viết đoạn văn do ${currentTeacherName} trực tiếp biên soạn.`,
      durationMinutes: Number(durationMinutes) || 60,
      totalPoints: 10.0,
      mcqPoints: questions.reduce((sum, q) => sum + (q.points || 1.0), 0),
      essayPoints: 3.0,
      createdBy: initialExam?.createdBy || currentTeacherName,
      teacherCode: initialExam?.teacherCode || 'GV-VAN-ME',
      createdAt: initialExam?.createdAt || new Date().toISOString().replace('T', ' ').substring(0, 16),
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'PUBLISHED',

      readingPassage: {
        title: passageTitle.trim(),
        author: passageAuthor.trim(),
        source: passageSource.trim(),
        genre: passageGenre,
        content: passageContent.trim()
      },

      questions: questions,

      essayPrompt: {
        id: initialExam?.essayPrompt?.id || `essay_${Date.now()}`,
        questionNumber: questions.length + 1,
        prompt: essayPrompt.trim(),
        maxScore: 3.0,
        minWords: 150,
        maxWords: 250,
        sampleGuide: essaySampleGuide,
        rubric: [
          {
            id: 'c1',
            criteriaName: 'Đảm bảo cấu trúc đoạn văn 200 chữ',
            maxScore: 0.5,
            description: 'Đủ mở đoạn, thân đoạn, kết đoạn trong một đoạn duy nhất.'
          },
          {
            id: 'c2',
            criteriaName: 'Xác định đúng vấn đề nghị luận',
            maxScore: 0.5,
            description: 'Bám sát trọng tâm yêu cầu đề bài.'
          },
          {
            id: 'c3',
            criteriaName: 'Triển khai luận điểm & Dẫn chứng',
            maxScore: 1.25,
            description: 'Lí lẽ thuyết phục, dẫn chứng thực tế sinh động.'
          },
          {
            id: 'c4',
            criteriaName: 'Chính tả, ngữ pháp & Sáng tạo',
            maxScore: 0.75,
            description: 'Không mắc lỗi chính tả, câu văn giàu hình ảnh và sáng tạo.'
          }
        ]
      },

      passcodes: initialExam?.passcodes || [
        {
          id: `pc_${Date.now()}`,
          code: `VAN-CODE-${Math.floor(1000 + Math.random() * 9000)}`,
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          isUsed: false,
          note: 'Mật khẩu khởi tạo'
        }
      ]
    };

    onSave(finalExam);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#EA580C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Feather className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                {initialExam ? 'Chỉnh Sửa Đề Thi Môn Ngữ Văn' : 'Soạn Thảo Đề Thi Môn Ngữ Văn Thủ Công'}
              </h2>
              <p className="text-xs text-blue-100">
                Thiết lập Ngữ liệu Đọc hiểu, Trắc nghiệm kèm Lý thuyết vận dụng và Đề bài viết đoạn văn 200 chữ.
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
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('info_passage')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === 'info_passage'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Thông Tin & Ngữ Liệu Đọc Hiểu</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mcq')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === 'mcq'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>2. Trắc Nghiệm ({questions.length} câu - 7.0đ)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('essay')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === 'essay'
                ? 'border-[#1E3A8A] text-[#1E3A8A]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Feather className="w-4 h-4" />
            <span>3. Đoạn Văn 200 Chữ (3.0đ)</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: INFO & READING PASSAGE */}
          {activeTab === 'info_passage' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Tên Đề Thi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    placeholder="Ví dụ: Đề Khảo Sát Đọc Hiểu: Lòng Thấu Cảm & Tình Yêu Quê Hương"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Mã Đề Thi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={examCode}
                    onChange={(e) => setExamCode(e.target.value)}
                    placeholder="Ví dụ: VAN-2026-01"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold font-mono text-slate-800 uppercase focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Thời Lượng Làm Bài (Phút)
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={180}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Tên Văn Bản / Trích Đoạn
                  </label>
                  <input
                    type="text"
                    value={passageTitle}
                    onChange={(e) => setPassageTitle(e.target.value)}
                    placeholder="Ví dụ: Lời của cây và đất"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Tác Giả & Nguồn
                  </label>
                  <input
                    type="text"
                    value={passageAuthor}
                    onChange={(e) => setPassageAuthor(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Khoa Điềm"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Reading Passage Body */}
              <div className="space-y-1 pt-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase text-slate-700">
                    Toàn Văn Ngữ Liệu Đọc Hiểu (Văn xuôi / Thơ / Nghị luận) <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Học sinh sẽ đọc văn bản này để trả lời trắc nghiệm và viết đoạn văn
                  </span>
                </div>
                <textarea
                  rows={8}
                  required
                  value={passageContent}
                  onChange={(e) => setPassageContent(e.target.value)}
                  placeholder="Dán toàn bộ văn bản ngữ liệu (thơ, trích đoạn truyện ngắn, bài viết nghị luận xã hội...) vào đây..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-serif leading-relaxed text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {/* TAB 2: MULTIPLE CHOICE QUESTIONS */}
          {activeTab === 'mcq' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-blue-50 p-3.5 rounded-2xl border border-blue-200 text-xs text-[#1E3A8A]">
                <div>
                  <strong className="block font-bold">Phần I: 7 Câu Hỏi Trắc Nghiệm Đọc Hiểu & Tiếng Việt</strong>
                  <span>Học sinh làm bài, chọn đáp án và biết điểm ngay kèm Lời giải thích, Lời khen và Lý thuyết vận dụng.</span>
                </div>
                <button
                  type="button"
                  onClick={handleAddQuestion}
                  className="px-3.5 py-2 bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white rounded-xl font-bold flex items-center gap-1.5 shadow-xs cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Câu Hỏi</span>
                </button>
              </div>

              {questions.map((q, qIdx) => (
                <div key={q.id || qIdx} className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1E3A8A] text-white font-bold text-xs">
                      Câu {qIdx + 1} ({q.points || 1.0} điểm)
                    </span>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(qIdx)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg text-xs cursor-pointer"
                        title="Xóa câu hỏi này"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Question Stem */}
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-600">
                      Nội dung câu hỏi
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={q.stem}
                      onChange={(e) => handleUpdateQuestion(qIdx, 'stem', e.target.value)}
                      placeholder="Ví dụ: Chỉ ra biện pháp tu từ được tác giả sử dụng trong câu..."
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:border-[#1E3A8A] focus:outline-hidden"
                    />
                  </div>

                  {/* Options Grid */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase text-slate-600">
                      4 Phương Án Lựa Chọn (Chọn nút tròn để đặt làm đáp án đúng)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className={`p-2.5 rounded-2xl border flex items-center gap-2.5 transition-all ${
                            q.correctOption === opt.id
                              ? 'bg-emerald-50/80 border-emerald-300 ring-2 ring-emerald-200'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleUpdateQuestion(qIdx, 'correctOption', opt.id)}
                            className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 cursor-pointer ${
                              q.correctOption === opt.id
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {opt.id}
                          </button>
                          <input
                            type="text"
                            required
                            value={opt.text}
                            onChange={(e) => handleUpdateOption(qIdx, opt.id, e.target.value)}
                            placeholder={`Nội dung phương án ${opt.id}...`}
                            className="w-full bg-transparent text-xs text-slate-800 font-medium focus:outline-hidden"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Feedback Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700 flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        Lời giải thích chi tiết (khi HS chọn sai)
                      </label>
                      <input
                        type="text"
                        value={q.explanation}
                        onChange={(e) => handleUpdateQuestion(qIdx, 'explanation', e.target.value)}
                        placeholder="Giải thích vì sao phương án đúng..."
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#1E3A8A] focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Lời khen ngợi (khi HS chọn đúng)
                      </label>
                      <input
                        type="text"
                        value={q.praiseMessage}
                        onChange={(e) => handleUpdateQuestion(qIdx, 'praiseMessage', e.target.value)}
                        placeholder="Ví dụ: Rất xuất sắc! Bạn nhận diện rất chính xác."
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#1E3A8A] focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-blue-900 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A]" />
                      Lý thuyết vận dụng / Kiến thức trọng tâm của câu hỏi
                    </label>
                    <input
                      type="text"
                      value={q.appliedTheory}
                      onChange={(e) => handleUpdateQuestion(qIdx, 'appliedTheory', e.target.value)}
                      placeholder="Ví dụ: 📖 Lý thuyết vận dụng: Biện pháp tu từ Ẩn dụ dùng nét tương đồng ngầm..."
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:border-[#1E3A8A] focus:outline-hidden"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: ESSAY PROMPT */}
          {activeTab === 'essay' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 space-y-1">
                <h3 className="text-xs font-black text-orange-950 uppercase flex items-center gap-1.5">
                  <Feather className="w-4 h-4 text-[#EA580C]" /> Phần II: Viết Đoạn Văn Nghị Luận (3.0 Điểm)
                </h3>
                <p className="text-[11px] text-orange-800">
                  Học sinh sẽ làm bài viết đoạn văn trực tiếp trên hệ thống. Sau khi nộp, phần này sẽ ở trạng thái chờ Giáo viên chấm và gửi phản hồi điểm số.
                </p>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Đề Bài Viết Đoạn Văn (~200 chữ) <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={essayPrompt}
                  onChange={(e) => setEssayPrompt(e.target.value)}
                  placeholder="Ví dụ: Từ nội dung đoạn trích ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Gợi Ý Dàn Ý / Hướng Dẫn Chấm Của Giáo Viên
                </label>
                <textarea
                  rows={4}
                  value={essaySampleGuide}
                  onChange={(e) => setEssaySampleGuide(e.target.value)}
                  placeholder="Gợi ý mở đoạn, thân đoạn, kết đoạn và các luận điểm chính..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:bg-white focus:border-[#1E3A8A] focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Hủy
              </button>

              {initialExam && onDelete && (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa Đề Này</span>
                </button>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span>{initialExam ? 'Cập Nhật Đề Thi' : 'Lưu & Phát Hành Đề Ngữ Văn'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Delete Confirmation in Modal */}
      {showDeleteConfirm && initialExam && onDelete && (
        <div className="fixed inset-0 z-60 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-slate-200 shadow-2xl space-y-4 animate-in fade-in">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-slate-900">Xóa Đề Thi</h3>
              <p className="text-xs text-slate-500">
                Xác nhận xóa đề thi <strong>"{initialExam.title}"</strong> ({initialExam.code})?
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-xs"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(initialExam.id);
                  setShowDeleteConfirm(false);
                  onClose();
                }}
                className="flex-1 py-2 bg-rose-600 text-white rounded-xl font-bold text-xs shadow-md"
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
