import { ExamSubmission } from '../types/vsat';

export const MOCK_SUBMISSIONS: ExamSubmission[] = [
  {
    id: 'sub_van_01',
    examId: 'exam_van_01',
    examTitle: 'Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn: Lòng Thấu Cảm & Tình Yêu Quê Hương',
    subject: 'Ngữ văn',
    studentId: 'usr_student_01',
    studentName: 'Trần Quốc Tuấn',
    studentCode: 'HS2026-SE180234',
    studentAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=TranQuocTuan',
    className: 'THPT Chuyên - Lớp 12 Văn',
    startedAt: '2026-08-18 10:15:00',
    submittedAt: '2026-08-18 10:55:30',
    durationSeconds: 2430, // ~40 mins
    flaggedQuestions: ['q4'],
    
    answers: {
      mcqAnswers: {
        q1: 'A',
        q2: 'B',
        q3: 'A',
        q4: 'B',
        q5: 'C',
        q6: 'B',
        q7: 'C'
      },
      essayText: `Trong nhịp sống hiện đại hối hả, sự thấu cảm chính là ngọn lửa ấm áp sưởi lành những vết thương tâm hồn và gắn kết con người lại gần nhau hơn. Thấu cảm không chỉ đơn thuần là sự thương hại nhất thời, mà là khả năng lắng nghe bằng cả trái tim, đặt mình vào vị trí của người khác để cảm nhận nỗi đau, niềm vui và những trăn trở của họ. Khi biết thấu cảm, ta sẽ bớt đi những phán xét cay nghiệt, biết bao dung trước những lầm lỡ và sẵn sàng đưa bàn tay nâng đỡ những mảnh đời bất hạnh. Sự thấu cảm giúp người cho đi thấy tâm hồn mình rộng mở, thanh thản và giúp người nhận có thêm điểm tựa niềm tin để vượt qua giông bão cuộc đời. Hãy nhìn vào những y bác sĩ hết lòng vì bệnh nhân hay những người trẻ tình nguyện nơi vùng cao xa xôi, ta sẽ thấy sự thấu cảm đang tỏa sáng rực rỡ như thế nào. Ngược lại, một xã hội thiếu vắng sự thấu cảm sẽ trở nên lạnh lẽo, đầy rẫy sự vô cảm và ích kỷ. Là một học sinh, em tự nhắc nhở mình phải học cách lắng nghe cha mẹ, thấu hiểu bạn bè và mở rộng lòng mình sẻ chia với cộng đồng từ những hành động nhỏ bé nhất mỗi ngày.`,
      wordCount: 215
    },

    scores: {
      mcqScore: 7.0, // Đạt 7.0 / 7.0
      maxMcqScore: 7.0,
      essayScore: 2.75, // Giáo viên đã chấm 2.75 / 3.0
      maxEssayScore: 3.0,
      totalScore: 9.75,
      maxTotalScore: 10.0,
      percentage: 97.5
    },

    mcqDetails: {
      q1: {
        questionId: 'q1',
        questionNumber: 1,
        isCorrect: true,
        userAnswer: 'A',
        correctAnswer: 'A',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Đoạn trích có số tiếng trong mỗi dòng không cố định, nhịp điệu linh hoạt, thuộc thể thơ tự do.',
        appliedTheory: '📖 Lý thuyết vận dụng: Thể thơ tự do là thể thơ không bị ràng buộc bởi số câu, số chữ trong dòng và quy tắc gieo vần, ngắt nhịp cố định; giúp người viết bộc lộ cảm xúc một cách tự nhiên, phóng khoáng.',
        praiseMessage: '🎉 Xuất sắc! Bạn đã nhận diện rất chính xác đặc điểm hình thức của thể thơ tự do.'
      },
      q2: {
        questionId: 'q2',
        questionNumber: 2,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Văn bản mượn hình tượng cây và đất để trực tiếp và gián tiếp bộc lộ tình cảm, suy ngẫm sâu sắc về lòng thấu cảm, nên phương thức chính là Biểu cảm.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phương thức biểu cảm bộc lộ tình cảm, cảm xúc, rung động của người viết trước thế giới xung quanh qua hệ thống từ ngữ giàu hình ảnh và sắc thái cảm xúc.',
        praiseMessage: '✨ Rất tốt! Bạn nắm rất vững kiến thức về các phương thức biểu đạt trong văn học.'
      },
      q3: {
        questionId: 'q3',
        questionNumber: 3,
        isCorrect: true,
        userAnswer: 'A',
        correctAnswer: 'A',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Tác giả nhân hóa cây và đất ("chẳng hỏi", "chẳng trách") kết hợp phép đối xứng hài hòa giữa 2 câu thơ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp Nhân hóa gán thuộc tính của con người cho sự vật vô tri, làm cho sự vật trở nên sống động, gần gũi. Phép Đối tạo sự cân xứng, nhịp nhàng cho câu thơ.',
        praiseMessage: '🌟 Tuyệt vời! Bạn phân tích cấu trúc tu từ đa tầng vô cùng nhạy bén.'
      },
      q4: {
        questionId: 'q4',
        questionNumber: 4,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Luồn sâu vào lòng sỏi" là hành động kiên trì đối mặt nghịch cảnh, âm thầm nhẫn nại vươn lên sự sống.',
        appliedTheory: '📖 Lý thuyết vận dụng: Giải mã hình ảnh biểu tượng trong thơ ca đòi hỏi kết hợp giữa nghĩa đen (hiện thực sinh học) và nghĩa hàm ẩn (phẩm chất, ý chí con người trong cuộc sống).',
        praiseMessage: '💡 Quá xuất sắc! Cảm thụ văn học và tư duy liên tưởng của bạn rất sâu sắc.'
      },
      q5: {
        questionId: 'q5',
        questionNumber: 5,
        isCorrect: true,
        userAnswer: 'C',
        correctAnswer: 'C',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Màu mỡ" là từ láy âm đầu m, gợi sự phì nhiêu tươi tốt của đất mẹ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Từ láy là từ phức gồm hai hay nhiều tiếng kết hợp với nhau dựa trên sự hòa phối ngữ âm để tăng sức gợi hình, gợi cảm.',
        praiseMessage: '👏 Chính xác! Bạn vận dụng kiến thức Tiếng Việt về cấu tạo từ rất vững chắc.'
      },
      q6: {
        questionId: 'q6',
        questionNumber: 6,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Cùng sống trong một vòng hơi thở" biểu thị sự hòa hợp mật thiết và cùng nhau cống hiến cho đời.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích nội dung và tư tưởng chủ đề của câu thơ cần bám sát mối quan hệ giữa các chủ thể trữ tình và hành động hướng thượng vì cộng đồng.',
        praiseMessage: '💎 Tuyệt vời! Bạn đã thấu suốt thông điệp nhân văn mà tác giả gửi gắm.'
      },
      q7: {
        questionId: 'q7',
        questionNumber: 7,
        isCorrect: true,
        userAnswer: 'C',
        correctAnswer: 'C',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Khổ thơ cuối đúc kết bài học về sự lắng nghe, thấu cảm và cống hiến không vụ lợi vì bình yên của đất nước.',
        appliedTheory: '📖 Lý thuyết vận dụng: Khái quát thông điệp/bài học nhân sinh từ tác phẩm văn học là bước nâng cao năng lực đọc hiểu, chuyển hóa nhận thức thẩm mỹ thành hành động thực tiễn tích cực.',
        praiseMessage: '🌈 Hoàn hảo! Bạn đạt điểm tối đa ở phần câu hỏi tư tưởng đọc hiểu!'
      }
    },

    essayGrading: {
      status: 'GRADED',
      score: 2.75,
      gradedBy: 'ThS. Nguyễn Thị Thu Hà',
      gradedAt: '2026-08-18 11:20:00',
      teacherFeedback: 'Đoạn văn viết rất sâu sắc, cảm xúc chân thành, bố cục chuẩn 200 chữ chặt chẽ. Lập luận mạch lạc, có dẫn chứng thực tế giàu sức gợi và liên hệ bản thân ý nghĩa. Chú ý giữ vững phong độ hành văn này ở các kỳ thi lớn!',
      criteriaScores: {
        crit_1: 0.5,
        crit_2: 0.5,
        crit_3: 1.0,
        crit_4: 0.75
      }
    },

    status: 'GRADED',
    gradeRank: 'Xuất sắc'
  },

  {
    id: 'sub_van_02',
    examId: 'exam_van_01',
    examTitle: 'Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn: Lòng Thấu Cảm & Tình Yêu Quê Hương',
    subject: 'Ngữ văn',
    studentId: 'usr_student_02',
    studentName: 'Lê Hoàng Long',
    studentCode: 'HS2026-SE180999',
    studentAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=LeHoangLong',
    className: 'THPT Chuyên Bến Tre - Lớp 12 Văn',
    startedAt: '2026-08-18 11:00:00',
    submittedAt: '2026-08-18 11:42:15',
    durationSeconds: 2535,
    flaggedQuestions: [],
    
    answers: {
      mcqAnswers: {
        q1: 'A',
        q2: 'B',
        q3: 'B', // Sai (Chọn B thay vì A)
        q4: 'B',
        q5: 'C',
        q6: 'B',
        q7: 'C'
      },
      essayText: `Sự thấu cảm là một trong những giá trị cốt lõi làm nên nhân cách cao đẹp của con người trong cuộc sống. Thấu cảm là khả năng hiểu và cảm nhận được những gì người khác đang trải qua mà không hề có sự phán xét. Khi chúng ta mở lòng thấu cảm, các mối quan hệ gia đình và xã hội sẽ trở nên bền chặt, bớt đi những xung đột không đáng có. Một lời động viên kịp thời hay một ánh nhìn cảm thông cũng đủ tiếp thêm sức mạnh cho một người đang tuyệt vọng. Ngược lại, nếu sống vô cảm, con người sẽ dần trở nên cô độc trong chính ốc đảo của mình. Vì vậy, mỗi bạn trẻ chúng ta hãy rèn luyện đức tính biết lắng nghe và sẻ chia mỗi ngày.`,
      wordCount: 168
    },

    scores: {
      mcqScore: 6.0,
      maxMcqScore: 7.0,
      essayScore: undefined, // Đang chờ giáo viên chấm
      maxEssayScore: 3.0,
      totalScore: 6.0, // Tạm thời là điểm trắc nghiệm
      maxTotalScore: 10.0,
      percentage: 60.0
    },

    mcqDetails: {
      q1: {
        questionId: 'q1',
        questionNumber: 1,
        isCorrect: true,
        userAnswer: 'A',
        correctAnswer: 'A',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Đoạn trích có số tiếng trong mỗi dòng không cố định, nhịp điệu linh hoạt, thuộc thể thơ tự do.',
        appliedTheory: '📖 Lý thuyết vận dụng: Thể thơ tự do là thể thơ không bị ràng buộc bởi số câu, số chữ trong dòng và quy tắc gieo vần, ngắt nhịp cố định; giúp người viết bộc lộ cảm xúc một cách tự nhiên, phóng khoáng.',
        praiseMessage: '🎉 Xuất sắc! Bạn đã nhận diện rất chính xác đặc điểm hình thức của thể thơ tự do.'
      },
      q2: {
        questionId: 'q2',
        questionNumber: 2,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Văn bản mượn hình tượng cây và đất để trực tiếp và gián tiếp bộc lộ tình cảm, suy ngẫm sâu sắc về lòng thấu cảm, nên phương thức chính là Biểu cảm.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phương thức biểu cảm bộc lộ tình cảm, cảm xúc, rung động của người viết trước thế giới xung quanh qua hệ thống từ ngữ giàu hình ảnh và sắc thái cảm xúc.',
        praiseMessage: '✨ Rất tốt! Bạn nắm rất vững kiến thức về các phương thức biểu đạt trong văn học.'
      },
      q3: {
        questionId: 'q3',
        questionNumber: 3,
        isCorrect: false,
        userAnswer: 'B',
        correctAnswer: 'A',
        pointsAwarded: 0,
        maxPoints: 1.0,
        explanation: 'Bạn chọn phương án B (So sánh và Nói quá) chưa chính xác. Câu thơ không có từ so sánh và không phóng đại quy mô sự việc, mà tác giả đã dùng biện pháp Nhân hóa ("chẳng hỏi", "chẳng trách") kết hợp phép Đối tương xứng giữa "cây" và "đất".',
        appliedTheory: '📖 Lý thuyết vận dụng cần nhớ: Biện pháp Nhân hóa gán thuộc tính, tâm tư của con người cho sự vật vô tri (cây, đất). Phép Đối tạo sự cân xứng giữa các vế câu. Khi đọc thơ, hãy chú ý các hành động mang tính người của đồ vật/thiên nhiên.',
        praiseMessage: ''
      },
      q4: {
        questionId: 'q4',
        questionNumber: 4,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Luồn sâu vào lòng sỏi" là hành động kiên trì đối mặt nghịch cảnh, âm thầm nhẫn nại vươn lên sự sống.',
        appliedTheory: '📖 Lý thuyết vận dụng: Giải mã hình ảnh biểu tượng trong thơ ca đòi hỏi kết hợp giữa nghĩa đen (hiện thực sinh học) và nghĩa hàm ẩn (phẩm chất, ý chí con người trong cuộc sống).',
        praiseMessage: '💡 Quá xuất sắc! Cảm thụ văn học và tư duy liên tưởng của bạn rất sâu sắc.'
      },
      q5: {
        questionId: 'q5',
        questionNumber: 5,
        isCorrect: true,
        userAnswer: 'C',
        correctAnswer: 'C',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Màu mỡ" là từ láy âm đầu m, gợi sự phì nhiêu tươi tốt của đất mẹ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Từ láy là từ phức gồm hai hay nhiều tiếng kết hợp với nhau dựa trên sự hòa phối ngữ âm để tăng sức gợi hình, gợi cảm.',
        praiseMessage: '👏 Chính xác! Bạn vận dụng kiến thức Tiếng Việt về cấu tạo từ rất vững chắc.'
      },
      q6: {
        questionId: 'q6',
        questionNumber: 6,
        isCorrect: true,
        userAnswer: 'B',
        correctAnswer: 'B',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: '"Cùng sống trong một vòng hơi thở" biểu thị sự hòa hợp mật thiết và cùng nhau cống hiến cho đời.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích nội dung và tư tưởng chủ đề của câu thơ cần bám sát mối quan hệ giữa các chủ thể trữ tình và hành động hướng thượng vì cộng đồng.',
        praiseMessage: '💎 Tuyệt vời! Bạn đã thấu suốt thông điệp nhân văn mà tác giả gửi gắm.'
      },
      q7: {
        questionId: 'q7',
        questionNumber: 7,
        isCorrect: true,
        userAnswer: 'C',
        correctAnswer: 'C',
        pointsAwarded: 1.0,
        maxPoints: 1.0,
        explanation: 'Khổ thơ cuối đúc kết bài học về sự lắng nghe, thấu cảm và cống hiến không vụ lợi vì bình yên của đất nước.',
        appliedTheory: '📖 Lý thuyết vận dụng: Khái quát thông điệp/bài học nhân sinh từ tác phẩm văn học là bước nâng cao năng lực đọc hiểu, chuyển hóa nhận thức thẩm mỹ thành hành động thực tiễn tích cực.',
        praiseMessage: '🌈 Hoàn hảo! Bạn đạt điểm tối đa ở phần câu hỏi tư tưởng đọc hiểu!'
      }
    },

    essayGrading: {
      status: 'PENDING_TEACHER_REVIEW'
    },

    status: 'AUTO_GRADED_PENDING_ESSAY',
    gradeRank: 'Khá'
  }
];
