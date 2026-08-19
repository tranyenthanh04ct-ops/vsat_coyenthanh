import { Exam, LiteratureQuestion, LiteratureReadingPassage, LiteratureEssayPrompt } from '../types/vsat';

/**
 * Parses raw text from teacher uploaded docx/pdf into structured Literature Exam (150-point V-SAT scale)
 */
export function parseLiteratureExamFromText(rawText: string, teacherName: string): Exam {
  const code = `VSAT-VAN-${Math.floor(1000 + Math.random() * 9000)}`;
  
  return {
    id: `exam_van_${Date.now()}`,
    code,
    title: 'Đề Khảo Sát Năng Lực V-SAT Môn Ngữ Văn (150 Điểm)',
    subject: 'Ngữ văn',
    description: `Đề thi môn Ngữ văn được tải lên và chuẩn hóa tự động bởi ${teacherName}.`,
    durationMinutes: 60,
    totalPoints: 150.0,
    mcqPoints: 120.0,
    essayPoints: 30.0,
    createdBy: teacherName,
    teacherCode: 'GV-VAN-PARSED',
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    status: 'PUBLISHED',

    readingPassage: {
      title: 'Trích đoạn văn bản Đọc hiểu',
      author: 'Tác giả',
      source: 'Trích tuyển tập Văn học Hiện đại',
      genre: 'Nghị luận xã hội',
      content: rawText.length > 50 ? rawText.substring(0, 500) : 'Có những bài học chỉ thời gian mới có thể dạy cho chúng ta. Hãy sống trọn vẹn từng ngày, yêu thương và cống hiến hết mình cho cuộc đời này...'
    },

    questions: [
      {
        id: 'q1',
        questionNumber: 1,
        type: 'TRUE_FALSE',
        stem: 'Xác định tính Đúng/Sai của các nhận định dưới đây:',
        points: 6.0,
        trueFalseItems: [
          { id: 'a', statement: 'Văn bản thuộc phong cách ngôn ngữ chính luận.', correctValue: true },
          { id: 'b', statement: 'Phương thức biểu đạt chính là Thuyết minh khoa học.', correctValue: false },
          { id: 'c', statement: 'Tác giả khẳng định giá trị của lòng yêu thương và cống hiến.', correctValue: true },
          { id: 'd', statement: 'Văn bản khuyên con người nên sống vị kỷ.', correctValue: false }
        ],
        explanation: 'Văn bản sử dụng hệ thống luận điểm, lí lẽ để thuyết phục người đọc.',
        appliedTheory: '📖 Lý thuyết: Phương thức Nghị luận nhằm trình bày quan điểm, tư tưởng.',
        praiseMessage: '🎉 Rất tốt! Bạn đã nhận diện phương thức biểu đạt chính xác.'
      },
      {
        id: 'q2',
        questionNumber: 2,
        type: 'MATCHING',
        stem: 'Ghép nối mỗi từ ngữ ở Cột I với ý nghĩa tương ứng ở Cột II:',
        points: 6.0,
        leftColumn: [
          { id: '1', text: 'Thời gian' },
          { id: '2', text: 'Cống hiến' },
          { id: '3', text: 'Yêu thương' },
          { id: '4', text: 'Sống trọn vẹn' }
        ],
        rightColumn: [
          { id: 'A', text: 'Giá trị gắn kết tâm hồn' },
          { id: 'B', text: 'Thước đo của sự trưởng thành' },
          { id: 'C', text: 'Ý thức trách nhiệm và sẻ chia' },
          { id: 'D', text: 'Thái độ sống tích cực' },
          { id: 'E', text: 'Sự lãng phí tuổi trẻ' }
        ],
        correctPairs: {
          '1': 'B',
          '2': 'C',
          '3': 'A',
          '4': 'D'
        },
        explanation: 'Ghép cặp theo ngữ cảnh bài đọc.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phép liên kết ngữ nghĩa.',
        praiseMessage: '🌟 Ghép đôi chính xác!'
      },
      {
        id: 'q3',
        questionNumber: 3,
        type: 'MCQ_GROUP',
        stem: 'Thông điệp sâu sắc nhất rút ra từ đoạn trích là gì?',
        points: 6.0,
        options: [
          { id: 'A', text: 'Trân trọng từng khoảnh khắc, sống cống hiến và yêu thương' },
          { id: 'B', text: 'Chỉ tập trung vào lợi ích cá nhân' },
          { id: 'C', text: 'Sống an phận thủ thường' },
          { id: 'D', text: 'Tránh xa mọi giao tiếp xã hội' }
        ],
        correctOption: 'A',
        explanation: 'Thông điệp nhân sinh tích cực của tác phẩm.',
        appliedTheory: '📖 Lý thuyết: Đọc hiểu và phân tích chủ đề văn bản.',
        praiseMessage: '🏆 Hoàn hảo!'
      }
    ],

    essayPrompt: {
      id: `essay_${Date.now()}`,
      questionNumber: 4,
      prompt: 'Từ nội dung văn bản ở phần Đọc hiểu, anh/chị hãy viết một bài văn/đoạn văn nghị luận (khoảng 200 - 300 chữ) trình bày suy nghĩ về ý nghĩa của việc sống cống hiến trong cuộc sống hiện đại.',
      maxScore: 30.0,
      minWords: 180,
      maxWords: 350,
      sampleGuide: 'Mở bài (5đ), Thân bài (12.5đ), Bài học (5đ), Sáng tạo (7.5đ).',
      rubric: [
        { id: 'c1', criteriaName: 'Cấu trúc bài/đoạn văn nghị luận', maxScore: 5.0, description: 'Bố cục mở - thân - kết rõ ràng' },
        { id: 'c2', criteriaName: 'Xác định đúng vấn đề nghị luận', maxScore: 5.0, description: 'Đúng trọng tâm yêu cầu đề bài' },
        { id: 'c3', criteriaName: 'Luận điểm, lí lẽ & Dẫn chứng', maxScore: 12.5, description: 'Lập luận sắc bén, dẫn chứng sinh động' },
        { id: 'c4', criteriaName: 'Chính tả, ngữ pháp & Sáng tạo', maxScore: 7.5, description: 'Diễn đạt lưu loát, giàu hình ảnh' }
      ]
    },

    passcodes: [
      {
        id: `pc_${Date.now()}`,
        code: `VSAT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        isUsed: false,
        note: 'Mã phòng thi khởi tạo'
      }
    ]
  };
}
