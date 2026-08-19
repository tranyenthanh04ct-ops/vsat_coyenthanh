import { ExamSubmission } from '../types/vsat';

export const MOCK_SUBMISSIONS: ExamSubmission[] = [
  {
    id: 'sub_van_01',
    examId: 'exam_vsat_van_01',
    examTitle: 'Đề Thi Đánh Giá Năng Lực V-SAT Môn Ngữ Văn: Thấu Cảm Cuộc Sống & Tình Yêu Quê Hương',
    examCode: 'VSAT-VAN-2026-01',
    subject: 'Ngữ văn',
    studentId: 'usr_student_01',
    studentName: 'Trần Quốc Tuấn',
    studentCode: 'HS2026-SE180234',
    studentAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=TranQuocTuan',
    className: 'THPT Chuyên - Lớp 12 Văn',
    startedAt: '2026-08-18 10:15:00',
    submittedAt: '2026-08-18 10:55:30',
    durationSeconds: 2430, // ~40 mins
    flaggedQuestions: [],
    gradeRank: 'Xuất Sắc (Cấp Độ Năng Lực Cao)',
    status: 'GRADED',
    
    answers: {
      trueFalseAnswers: {
        'q_tf_1_a': true,
        'q_tf_1_b': false,
        'q_tf_1_c': true,
        'q_tf_1_d': false,
        'q_tf_2_a': true,
        'q_tf_2_b': false,
        'q_tf_2_c': true,
        'q_tf_2_d': true,
      },
      matchingAnswers: {
        'q_match_1': {
          '1': 'B',
          '2': 'D',
          '3': 'A',
          '4': 'C'
        },
        'q_match_2': {
          '1': 'A',
          '2': 'C',
          '3': 'D',
          '4': 'B'
        }
      },
      mcqAnswers: {
        'q_mcq_1': 'B',
        'q_mcq_2': 'B'
      },
      essayText: `Trong dòng chảy hối hả của cuộc sống hiện đại, lối sống cống hiến thầm lặng và lòng thấu cảm của thế hệ trẻ chính là ngọn lửa ấm áp sưởi lành những vết thương tâm hồn và kiến tạo nên một xã hội văn minh, nhân ái.

Thấu cảm là năng lực mở rộng lòng mình để lắng nghe, thấu suốt niềm vui cũng như nỗi đau của người khác. Cống hiến thầm lặng là việc sẵn sàng trao đi những giá trị tốt đẹp cho cộng đồng mà không màng danh lợi hay toan tính thiệt hơn. Giống như hình tượng "cây và đất" cùng sống trong một vòng hơi thở lặng lẽ dâng đời vị ngọt của mùa hoa, tuổi trẻ khi biết thấu cảm sẽ xóa nhòa đi khoảng cách ích kỷ và sự vô cảm. Hãy nhìn vào những bạn trẻ tình nguyện mang con chữ lên vùng cao, những y bác sĩ trẻ kiên trì trong phòng cấp cứu xuyên đêm, ta sẽ thấy vẻ đẹp của sự hi sinh thầm lặng tỏa sáng rực rỡ biết bao.

Ngược lại, lối sống thực dụng và ích kỷ sẽ biến con người thành những "ốc đảo" cô đơn. Nhận thức được điều đó, mỗi học sinh hôm nay cần bắt đầu rèn luyện từ những hành động nhỏ bé: biết sẻ chia cùng bạn bè, trân trọng lao động và nuôi dưỡng lý tưởng sống vì cộng đồng để đất nước mãi mãi bình yên.`,
      wordCount: 238
    },

    scores: {
      trueFalseScore: 12.0, // 2 câu x 6đ
      matchingScore: 12.0, // 2 câu x 6đ
      groupMcqScore: 12.0, // 2 câu x 6đ
      autoGradedScore: 36.0, // Tổng trắc nghiệm
      essayScore: 28.5, // GV chấm 28.5 / 30.0đ
      totalScore: 64.5,
      maxAutoGradedScore: 120.0,
      maxEssayScore: 30.0,
      maxTotalScore: 150.0,
      percentage: 92.5,
      mcqScore: 36.0,
      correctMcqCount: 6,
      totalMcqQuestions: 6
    },

    questionDetails: {
      'q_tf_1': {
        questionId: 'q_tf_1',
        questionNumber: 1,
        questionType: 'TRUE_FALSE',
        trueFalseResults: [
          { subId: 'a', statement: 'Đoạn trích được sáng tác theo thể thơ tự do.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'b', statement: 'Phương thức biểu đạt chính là Thuyết minh.', studentAnswer: false, correctValue: false, isCorrect: true },
          { subId: 'c', statement: 'Hình ảnh rễ luồn sỏi biểu trưng cho ý chí bền bỉ.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'd', statement: 'Tác giả phê phán mối quan hệ đối đầu cây và đất.', studentAnswer: false, correctValue: false, isCorrect: true },
        ],
        correctSubItemsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Đoạn trích sử dụng thể thơ tự do, phương thức biểu cảm ngợi ca sự gắn bó hài hòa, kiên cường của thiên nhiên.',
        appliedTheory: '📖 Lý thuyết vận dụng: Đọc kỹ từng mệnh đề, đối chiếu trực tiếp với chi tiết trong ngữ liệu và kiến thức thể loại.',
        praiseMessage: '🏆 Chúc mừng bạn đã hoàn thành xuất sắc câu trắc nghiệm Đúng/Sai!'
      },
      'q_tf_2': {
        questionId: 'q_tf_2',
        questionNumber: 2,
        questionType: 'TRUE_FALSE',
        trueFalseResults: [
          { subId: 'a', statement: 'Sử dụng đồng thời Nhân hóa và Phép đối.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'b', statement: 'Điệp từ Đất nước lặp 5 lần.', studentAnswer: false, correctValue: false, isCorrect: true },
          { subId: 'c', statement: 'Bài ca thấu cảm là ẩn dụ chuyển đổi cảm giác.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'd', statement: 'Kêu gọi con người sống vị tha, biết cho đi.', studentAnswer: true, correctValue: true, isCorrect: true },
        ],
        correctSubItemsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khổ thơ vận dụng linh hoạt nhân hóa, phép đối và ẩn dụ để khơi gợi thông điệp sống đẹp.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp tu từ làm tăng sức biểu cảm và chiều sâu tư tưởng.',
        praiseMessage: '🎉 Tuyệt vời! Bạn đạt điểm tối đa ở câu trắc nghiệm Đúng/Sai thứ 2.'
      },
      'q_match_1': {
        questionId: 'q_match_1',
        questionNumber: 3,
        questionType: 'MATCHING',
        matchingResults: [
          { leftId: '1', leftText: 'Hạt mầm cựa mình', studentRightId: 'B', correctRightId: 'B', isCorrect: true },
          { leftId: '2', leftText: 'Rễ luồn sâu lòng sỏi', studentRightId: 'D', correctRightId: 'D', isCorrect: true },
          { leftId: '3', leftText: 'Cùng sống vòng hơi thở', studentRightId: 'A', correctRightId: 'A', isCorrect: true },
          { leftId: '4', leftText: 'Vị ngọt của mùa hoa', studentRightId: 'C', correctRightId: 'C', isCorrect: true },
        ],
        correctPairsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khởi đầu = hạt mầm (B); Bền bỉ = rễ luồn sỏi (D); Hòa hợp = vòng hơi thở (A); Kết quả = vị ngọt (C).',
        appliedTheory: '📖 Lý thuyết vận dụng: Đọc toàn bộ các lựa chọn ở cột phải trước, sau đó tìm từ khóa logic tương ứng.',
        praiseMessage: '🎉 Hoàn hảo! Bạn đã ghép đúng toàn bộ 4 cặp hình ảnh với ý nghĩa biểu tượng.'
      },
      'q_match_2': {
        questionId: 'q_match_2',
        questionNumber: 4,
        questionType: 'MATCHING',
        matchingResults: [
          { leftId: '1', leftText: 'Phép Nhân hóa', studentRightId: 'A', correctRightId: 'A', isCorrect: true },
          { leftId: '2', leftText: 'Phép Đối', studentRightId: 'C', correctRightId: 'C', isCorrect: true },
          { leftId: '3', leftText: 'Ẩn dụ', studentRightId: 'D', correctRightId: 'D', isCorrect: true },
          { leftId: '4', leftText: 'Từ ngữ biểu cảm cao', studentRightId: 'B', correctRightId: 'B', isCorrect: true },
        ],
        correctPairsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Nhân hóa (A), Phép đối sóng đôi (C), Ẩn dụ ý niệm (D), Từ gợi cảm (B).',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân biệt rõ các thao tác tu từ ngữ nghĩa và tu từ cấu trúc cú pháp.',
        praiseMessage: '🌟 Rất xuất sắc! Kiến thức Tiếng Việt của bạn rất vững vàng.'
      },
      'q_mcq_1': {
        questionId: 'q_mcq_1',
        questionNumber: 5,
        questionType: 'MCQ_GROUP',
        chosenOption: 'B',
        correctOption: 'B',
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khẳng định lối sống cống hiến âm thầm, vị tha ("Lặng lẽ dâng đời vị ngọt của mùa hoa").',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích từ ngữ then chốt thể hiện phẩm chất và thái độ sống của chủ thể.',
        praiseMessage: '🎉 Chính xác! Lối sống cống hiến thầm lặng là vẻ đẹp xuyên suốt bài thơ.'
      },
      'q_mcq_2': {
        questionId: 'q_mcq_2',
        questionNumber: 6,
        questionType: 'MCQ_GROUP',
        chosenOption: 'B',
        correctOption: 'B',
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Hình tượng thiên nhiên là bài học nhân sinh: thấu cảm và cống hiến vì cộng đồng giúp đất nước bình yên.',
        appliedTheory: '📖 Lý thuyết vận dụng: Khái quát ý nghĩa biểu tượng từ tự nhiên sang quy luật xã hội và đạo đức con người.',
        praiseMessage: '🌟 Tuyệt vời! Bạn có tư duy khái quát triết lý nhân sinh vô cùng sâu sắc.'
      }
    },

    essayGrading: {
      status: 'GRADED',
      score: 28.5,
      gradedAt: '2026-08-18 14:20',
      gradedBy: 'ThS. Nguyễn Thị Thu Hà',
      teacherFeedback: 'Bài viết lập luận rất sắc sảo, cấu trúc mạch lạc, vốn từ ngữ phong phú và biết liên hệ thực tế giàu tính thuyết phục. Khả năng cảm thụ văn học và tư duy nghị luận rất xuất sắc.',
      criteriaScores: {
        c1: 5.0, // Cấu trúc 5.0 / 5.0
        c2: 5.0, // Vấn đề 5.0 / 5.0
        c3: 11.5, // Luận điểm 11.5 / 12.5
        c4: 7.0 // Sáng tạo & chính tả 7.0 / 7.5
      }
    }
  },
  {
    id: 'sub_van_02',
    examId: 'exam_vsat_van_01',
    examTitle: 'Đề Thi Đánh Giá Năng Lực V-SAT Môn Ngữ Văn: Thấu Cảm Cuộc Sống & Tình Yêu Quê Hương',
    examCode: 'VSAT-VAN-2026-01',
    subject: 'Ngữ văn',
    studentId: 'usr_student_02',
    studentName: 'Lê Minh Anh',
    studentCode: 'HS2026-HS190455',
    studentAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=LeMinhAnh',
    className: 'THPT - Lớp 12A2',
    startedAt: '2026-08-18 14:00:00',
    submittedAt: '2026-08-18 14:52:10',
    durationSeconds: 3130,
    flaggedQuestions: [],
    gradeRank: 'Đang Chờ GV Chấm Đoạn Văn',
    status: 'AUTO_GRADED_PENDING_ESSAY',

    answers: {
      trueFalseAnswers: {
        'q_tf_1_a': true,
        'q_tf_1_b': false,
        'q_tf_1_c': true,
        'q_tf_1_d': true, // Sai mục d
        'q_tf_2_a': true,
        'q_tf_2_b': false,
        'q_tf_2_c': true,
        'q_tf_2_d': true,
      },
      matchingAnswers: {
        'q_match_1': {
          '1': 'B',
          '2': 'D',
          '3': 'A',
          '4': 'C'
        },
        'q_match_2': {
          '1': 'A',
          '2': 'C',
          '3': 'D',
          '4': 'B'
        }
      },
      mcqAnswers: {
        'q_mcq_1': 'B',
        'q_mcq_2': 'A' // Sai câu 6
      },
      essayText: `Lòng thấu cảm và sự cống hiến thầm lặng là những phẩm chất vô cùng cao quý của con người. Trong xã hội hiện nay, khi mà ai cũng bận rộn với công việc riêng thì việc dừng lại để lắng nghe và thấu hiểu người khác là điều rất đáng quý. Thấu cảm giúp chúng ta biết quan tâm, sẻ chia với những người xung quanh. Khi cống hiến thầm lặng, chúng ta không cần ai tán dương nhưng tâm hồn luôn cảm thấy nhẹ nhõm và vui vẻ. Học sinh chúng em cần noi gương những tấm gương tốt để sống có trách nhiệm hơn với cộng đồng.`,
      wordCount: 125
    },

    scores: {
      trueFalseScore: 9.0, // 1 câu đúng 3 mục (3đ) + 1 câu đúng 4 mục (6đ) = 9.0đ
      matchingScore: 12.0, // 2 câu x 6đ
      groupMcqScore: 6.0, // 1 câu đúng x 6đ
      autoGradedScore: 27.0, // Tổng trắc nghiệm
      essayScore: 0,
      totalScore: 27.0,
      maxAutoGradedScore: 120.0,
      maxEssayScore: 30.0,
      maxTotalScore: 150.0,
      percentage: 45.0,
      mcqScore: 27.0,
      correctMcqCount: 4,
      totalMcqQuestions: 6
    },

    questionDetails: {
      'q_tf_1': {
        questionId: 'q_tf_1',
        questionNumber: 1,
        questionType: 'TRUE_FALSE',
        trueFalseResults: [
          { subId: 'a', statement: 'Đoạn trích sáng tác thể thơ tự do.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'b', statement: 'Phương thức biểu đạt là Thuyết minh.', studentAnswer: false, correctValue: false, isCorrect: true },
          { subId: 'c', statement: 'Hình ảnh rễ luồn sỏi biểu trưng cho ý chí bền bỉ.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'd', statement: 'Tác giả phê phán mối quan hệ đối đầu.', studentAnswer: true, correctValue: false, isCorrect: false },
        ],
        correctSubItemsCount: 3,
        isCorrect: false,
        pointsEarned: 3.0, // 3/4 mục = 3.0đ
        maxPoints: 6.0,
        explanation: 'Mục d sai: Cây và đất sống hòa hợp, sẻ chia chứ không hề đối đầu.',
        appliedTheory: '📖 Lý thuyết vận dụng: Cần đọc kỹ ngữ cảnh biểu đạt tình cảm trân trọng của tác giả.',
        praiseMessage: '💡 Bạn đã làm đúng 3/4 nhận định của câu này, rất đáng khen!'
      },
      'q_tf_2': {
        questionId: 'q_tf_2',
        questionNumber: 2,
        questionType: 'TRUE_FALSE',
        trueFalseResults: [
          { subId: 'a', statement: 'Nhân hóa và Phép đối.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'b', statement: 'Điệp từ Đất nước lặp 5 lần.', studentAnswer: false, correctValue: false, isCorrect: true },
          { subId: 'c', statement: 'Ẩn dụ chuyển đổi cảm giác.', studentAnswer: true, correctValue: true, isCorrect: true },
          { subId: 'd', statement: 'Kêu gọi sống vị tha.', studentAnswer: true, correctValue: true, isCorrect: true },
        ],
        correctSubItemsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khổ thơ vận dụng linh hoạt nhân hóa, phép đối và ẩn dụ để khơi gợi thông điệp sống đẹp.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp tu từ làm tăng sức biểu cảm và chiều sâu tư tưởng.',
        praiseMessage: '🎉 Tuyệt vời! Bạn đạt điểm tối đa ở câu trắc nghiệm Đúng/Sai thứ 2.'
      },
      'q_match_1': {
        questionId: 'q_match_1',
        questionNumber: 3,
        questionType: 'MATCHING',
        matchingResults: [
          { leftId: '1', leftText: 'Hạt mầm cựa mình', studentRightId: 'B', correctRightId: 'B', isCorrect: true },
          { leftId: '2', leftText: 'Rễ luồn sâu lòng sỏi', studentRightId: 'D', correctRightId: 'D', isCorrect: true },
          { leftId: '3', leftText: 'Cùng sống vòng hơi thở', studentRightId: 'A', correctRightId: 'A', isCorrect: true },
          { leftId: '4', leftText: 'Vị ngọt của mùa hoa', studentRightId: 'C', correctRightId: 'C', isCorrect: true },
        ],
        correctPairsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khởi đầu = hạt mầm (B); Bền bỉ = rễ luồn sỏi (D); Hòa hợp = vòng hơi thở (A); Kết quả = vị ngọt (C).',
        appliedTheory: '📖 Lý thuyết vận dụng: Đọc toàn bộ các lựa chọn ở cột phải trước, sau đó tìm từ khóa logic tương ứng.',
        praiseMessage: '🎉 Hoàn hảo! Bạn đã ghép đúng toàn bộ 4 cặp hình ảnh với ý nghĩa biểu tượng.'
      },
      'q_match_2': {
        questionId: 'q_match_2',
        questionNumber: 4,
        questionType: 'MATCHING',
        matchingResults: [
          { leftId: '1', leftText: 'Phép Nhân hóa', studentRightId: 'A', correctRightId: 'A', isCorrect: true },
          { leftId: '2', leftText: 'Phép Đối', studentRightId: 'C', correctRightId: 'C', isCorrect: true },
          { leftId: '3', leftText: 'Ẩn dụ', studentRightId: 'D', correctRightId: 'D', isCorrect: true },
          { leftId: '4', leftText: 'Từ ngữ biểu cảm cao', studentRightId: 'B', correctRightId: 'B', isCorrect: true },
        ],
        correctPairsCount: 4,
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Nhân hóa (A), Phép đối sóng đôi (C), Ẩn dụ ý niệm (D), Từ gợi cảm (B).',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân biệt rõ các thao tác tu từ ngữ nghĩa và tu từ cấu trúc cú pháp.',
        praiseMessage: '🌟 Rất xuất sắc! Kiến thức Tiếng Việt của bạn rất vững vàng.'
      },
      'q_mcq_1': {
        questionId: 'q_mcq_1',
        questionNumber: 5,
        questionType: 'MCQ_GROUP',
        chosenOption: 'B',
        correctOption: 'B',
        isCorrect: true,
        pointsEarned: 6.0,
        maxPoints: 6.0,
        explanation: 'Khẳng định lối sống cống hiến âm thầm, vị tha.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích từ ngữ then chốt thể hiện phẩm chất và thái độ sống của chủ thể.',
        praiseMessage: '🎉 Chính xác!'
      },
      'q_mcq_2': {
        questionId: 'q_mcq_2',
        questionNumber: 6,
        questionType: 'MCQ_GROUP',
        chosenOption: 'A',
        correctOption: 'B',
        isCorrect: false,
        pointsEarned: 0,
        maxPoints: 6.0,
        explanation: 'Đáp án đúng là B: Tác giả muốn khẳng định quy luật nhân sinh về sự sẻ chia và lòng nhân ái để xây dựng xã hội bình yên, chứ không khuyên con người sống ẩn dật xa lánh xã hội.',
        appliedTheory: '📖 Lý thuyết vận dụng: Chú ý phân biệt thông điệp nhân văn tích cực của tác phẩm với những suy diễn bi quan tiêu cực.',
        praiseMessage: '💪 Đừng nản lòng, hãy đọc kỹ thông điệp tư tưởng ở khổ kết nhé!'
      }
    },

    essayGrading: {
      status: 'PENDING_TEACHER_REVIEW'
    }
  }
];
