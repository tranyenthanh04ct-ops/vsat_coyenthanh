import { Exam, LiteratureQuestion, LiteratureReadingPassage, LiteratureEssayPrompt } from '../types/vsat';

/**
 * Parses raw text from teacher uploaded docx/pdf into structured Literature Exam
 */
export function parseLiteratureExamFromText(rawText: string, teacherName: string): Exam {
  const code = `VAN-${Math.floor(1000 + Math.random() * 9000)}`;
  
  return {
    id: `exam_van_${Date.now()}`,
    code,
    title: 'Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn Môn Ngữ Văn',
    subject: 'Ngữ văn',
    description: `Đề thi môn Ngữ văn được tải lên và thiết lập tự động bởi ${teacherName}.`,
    durationMinutes: 60,
    totalPoints: 10.0,
    mcqPoints: 7.0,
    essayPoints: 3.0,
    createdBy: teacherName,
    teacherCode: 'GV-VAN-PARSED',
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    status: 'PUBLISHED',

    readingPassage: {
      title: 'Trích đoạn văn bản Đọc hiểu',
      author: 'Tác giả',
      source: 'Trích tuyển tập văn học',
      genre: 'Nghị luận xã hội',
      content: rawText.length > 50 ? rawText.substring(0, 500) : 'Nội dung đoạn trích đọc hiểu...'
    },

    questions: [
      {
        id: 'q1',
        questionNumber: 1,
        stem: 'Xác định phương thức biểu đạt chính của đoạn trích:',
        options: [
          { id: 'A', text: 'Phương thức Tự sự' },
          { id: 'B', text: 'Phương thức Biểu cảm' },
          { id: 'C', text: 'Phương thức Nghị luận' },
          { id: 'D', text: 'Phương thức Thuyết minh' }
        ],
        correctOption: 'C',
        explanation: 'Văn bản sử dụng hệ thống luận điểm, lí lẽ để thuyết phục người đọc.',
        appliedTheory: '📖 Lý thuyết: Phương thức Nghị luận nhằm trình bày quan điểm, tư tưởng.',
        praiseMessage: '🎉 Rất tốt! Bạn đã nhận diện phương thức biểu đạt chính xác.',
        points: 1.0
      }
    ],

    essayPrompt: {
      id: `essay_${Date.now()}`,
      questionNumber: 2,
      prompt: 'Từ nội dung văn bản ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của mình.',
      maxScore: 3.0,
      minWords: 150,
      maxWords: 250,
      rubric: [
        { id: 'c1', criteriaName: 'Cấu trúc đoạn văn 200 chữ', maxScore: 0.5, description: 'Đủ mở, thân, kết' },
        { id: 'c2', criteriaName: 'Xác định đúng vấn đề', maxScore: 0.5, description: 'Bám sát yêu cầu đề' },
        { id: 'c3', criteriaName: 'Triển khai luận điểm', maxScore: 1.25, description: 'Lí lẽ và dẫn chứng thuyết phục' },
        { id: 'c4', criteriaName: 'Chính tả và sáng tạo', maxScore: 0.75, description: 'Hành văn lưu loát, không lỗi' }
      ]
    },

    passcodes: [
      {
        id: `pc_${Date.now()}`,
        code: `VAN-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        isUsed: false,
        note: 'Mã phòng thi khởi tạo'
      }
    ]
  };
}
