import { ExamSubmission, UserProfile } from '../types/vsat';

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'teacher_01',
    name: 'TS. Nguyễn Văn Khoa',
    email: 'khoanv@fpt.edu.vn',
    role: 'TEACHER',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    code: 'GV-FPT-042',
    campus: 'FPT University Hà Nội (Hòa Lạc)',
  },
  {
    id: 'student_01',
    name: 'Trần Quốc Tuấn',
    email: 'tuantqse180234@fpt.edu.vn',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    code: 'SE180234',
    campus: 'FPT University TP. Hồ Chí Minh',
    className: 'K19 - Kỹ thuật Phần mềm (SE1901)',
  },
  {
    id: 'student_02',
    name: 'Lê Mai Anh',
    email: 'anhlmia180122@fpt.edu.vn',
    role: 'STUDENT',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    code: 'IA180122',
    campus: 'FPT University Đà Nẵng',
    className: 'K19 - Trí tuệ Nhân tạo (AI1902)',
  },
];

export const MOCK_SUBMISSIONS: ExamSubmission[] = [
  {
    id: 'sub_demo_01',
    examId: 'exam_vsat_math_2026_01',
    examTitle: 'Đề thi V-SAT Toán học & Tư duy Định lượng 2026 - Chuẩn FPT',
    subject: 'Toán học',
    studentId: 'student_01',
    studentName: 'Trần Quốc Tuấn',
    studentCode: 'SE180234',
    studentAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    className: 'SE1901',
    startedAt: '2026-08-16 08:30:00',
    submittedAt: '2026-08-16 09:22:15',
    durationSeconds: 3135, // 52m 15s
    flaggedQuestions: ['q4', 'q18'],
    answers: {
      part1: {
        q1: { q1_a: true, q1_b: true, q1_c: false, q1_d: true }, // 4/4 = 6 pts
        q2: { q2_a: true, q2_b: false, q2_c: false, q2_d: true }, // 4/4 = 6 pts
        q3: { q3_a: true, q3_b: true, q3_c: true, q3_d: false }, // 4/4 = 6 pts
        q4: { q4_a: true, q4_b: true, q4_c: false, q4_d: false }, // 3/4 = 3 pts
        q5: { q5_a: true, q5_b: true, q5_c: true, q5_d: false }, // 4/4 = 6 pts
        q6: { q6_a: true, q6_b: true, q6_c: true, q6_d: true }, // 4/4 = 6 pts
        q7: { q7_a: true, q7_b: false, q7_c: true, q7_d: true }, // 4/4 = 6 pts
        q8: { q8_a: true, q8_b: true, q8_c: true, q8_d: false }, // 4/4 = 6 pts
        q9: { q9_a: true, q9_b: true, q9_c: true, q9_d: false }, // 4/4 = 6 pts
      },
      part2: {
        q10: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' }, // 4/4 = 6 pts
        q11: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' }, // 4/4 = 6 pts
        q12: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' }, // 4/4 = 6 pts
        q13: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' }, // 4/4 = 6 pts
        q14: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' }, // 4/4 = 6 pts
      },
      part3: {
        q15: 'A', // 6 pts
        q16: 'A', // 6 pts
        q17: 'A', // 6 pts
        q18: 'A', // 6 pts
        q19: 'A', // 6 pts
        q20: 'A', // 6 pts
      },
      part4: {
        q21_1: '4', // 6 pts
        q21_2: '74', // 6 pts
        q21_3: '4/3', // 6 pts
        q21_4: '133.8', // 6 pts
        q21_5: '-4', // 6 pts
      },
    },
    scores: {
      part1Score: 51, // 8 * 6 + 3 = 51 / 54
      part2Score: 30, // 30 / 30
      part3Score: 36, // 36 / 36
      part4Score: 30, // 30 / 30
      totalScore: 147.0,
      percentage: 98.0,
    },
    details: {
      q1: { questionNumber: 1, type: 'TRUE_FALSE', earnedPoints: 6, maxPoints: 6, correctSubCount: 4, totalSubCount: 4, isFullyCorrect: true, studentAnswer: {}, correctAnswer: {} },
      q4: { questionNumber: 4, type: 'TRUE_FALSE', earnedPoints: 3, maxPoints: 6, correctSubCount: 3, totalSubCount: 4, isFullyCorrect: false, studentAnswer: {}, correctAnswer: {} },
    },
    status: 'AUTO_GRADED',
    gradeRank: 'Xuất sắc',
  },
  {
    id: 'sub_demo_02',
    examId: 'exam_vsat_math_2026_01',
    examTitle: 'Đề thi V-SAT Toán học & Tư duy Định lượng 2026 - Chuẩn FPT',
    subject: 'Toán học',
    studentId: 'student_02',
    studentName: 'Lê Mai Anh',
    studentCode: 'IA180122',
    studentAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    className: 'AI1902',
    startedAt: '2026-08-16 14:00:00',
    submittedAt: '2026-08-16 14:58:30',
    durationSeconds: 3510,
    flaggedQuestions: ['q7', 'q21_4'],
    answers: {
      part1: {
        q1: { q1_a: true, q1_b: true, q1_c: false, q1_d: true },
        q2: { q2_a: true, q2_b: true, q2_c: false, q2_d: true },
        q3: { q3_a: true, q3_b: true, q3_c: true, q3_d: false },
        q4: { q4_a: true, q4_b: true, q4_c: true, q4_d: false },
        q5: { q5_a: true, q5_b: true, q5_c: true, q5_d: false },
        q6: { q6_a: true, q6_b: true, q6_c: true, q6_d: true },
        q7: { q7_a: true, q7_b: true, q7_c: false, q7_d: true },
        q8: { q8_a: true, q8_b: true, q8_c: true, q8_d: false },
        q9: { q9_a: true, q9_b: true, q9_c: true, q9_d: false },
      },
      part2: {
        q10: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        q11: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        q12: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        q13: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        q14: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
      },
      part3: {
        q15: 'A',
        q16: 'A',
        q17: 'B',
        q18: 'A',
        q19: 'A',
        q20: 'A',
      },
      part4: {
        q21_1: '4',
        q21_2: '74',
        q21_3: '1.33',
        q21_4: '133.8',
        q21_5: '0',
      },
    },
    scores: {
      part1Score: 48,
      part2Score: 30,
      part3Score: 30,
      part4Score: 24,
      totalScore: 132.0,
      percentage: 88.0,
    },
    details: {},
    status: 'AUTO_GRADED',
    gradeRank: 'Giỏi',
  },
  {
    id: 'sub_demo_03',
    examId: 'exam_vsat_english_2026_03',
    examTitle: 'Đề thi V-SAT Tiếng Anh Học thuật & Đọc hiểu Chuyên sâu 2026',
    subject: 'Tiếng Anh',
    studentId: 'student_01',
    studentName: 'Trần Quốc Tuấn',
    studentCode: 'SE180234',
    className: 'SE1901',
    startedAt: '2026-08-17 10:00:00',
    submittedAt: '2026-08-17 10:55:00',
    durationSeconds: 3300,
    flaggedQuestions: [],
    answers: {
      part1: {
        e_q1: { e_q1_a: true, e_q1_b: false, e_q1_c: true, e_q1_d: true },
        e_q2: { e_q2_a: true, e_q2_b: false, e_q2_c: true, e_q2_d: true },
        e_q3: { e_q3_a: true, e_q3_b: true, e_q3_c: false, e_q3_d: true },
        e_q4: { e_q4_a: true, e_q4_b: false, e_q4_c: false, e_q4_d: true },
        e_q5: { e_q5_a: true, e_q5_b: false, e_q5_c: true, e_q5_d: false },
        e_q6: { e_q6_a: false, e_q6_b: true, e_q6_c: true, e_q6_d: true },
        e_q7: { e_q7_a: true, e_q7_b: true, e_q7_c: false, e_q7_d: true },
        e_q8: { e_q8_a: false, e_q8_b: true, e_q8_c: true, e_q8_d: true },
        e_q9: { e_q9_a: false, e_q9_b: true, e_q9_c: true, e_q9_d: false },
      },
      part2: {
        e_q10: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q11: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q12: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q13: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q14: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
      },
      part3: {
        e_q15: 'A',
        e_q16: 'A',
        e_q17: 'A',
        e_q18: 'A',
        e_q19: 'A',
        e_q20: 'A',
      },
      part4: {
        e_q21_essay: `In the contemporary era of accelerated technological evolution, the ascendance of generative AI tutors and remote learning ecosystems has sparked fervent debate regarding the viability of conventional brick-and-mortar universities. While digital platforms undeniably offer unprecedented flexibility and individualized pedagogical pace, I firmly contend that physical university campuses will remain fundamentally indispensable.

From a technological standpoint, AI-driven educational interfaces can indeed curate tailored curricula and deliver instantaneous formative assessment. Nonetheless, tertiary education encompasses far more than the mere dissemination of codified knowledge. The physical campus serves as an essential crucible for holistic human development, fostering spontaneous peer debates, high-stakes hands-on laboratory experimentation, and serendipitous interdisciplinary collaboration that virtual simulations cannot replicate.

Moreover, the socio-emotional dimensions of higher education—such as leadership incubation, empathetic teamwork, and networking with industry mentors—thrive primarily within rich, immersive collegiate environments. In conclusion, rather than rendering physical universities obsolete, technological advancements will coalesce into a symbiotic hybrid model, where AI empowers self-paced foundational mastery while the physical campus cultivates critical thinking, empathy, and innovation.`,
      },
    },
    scores: {
      part1Score: 54,
      part2Score: 30,
      part3Score: 36,
      part4Score: 28, // Graded by teacher
      totalScore: 148.0,
      percentage: 98.7,
    },
    details: {},
    essayManualScores: {
      e_q21_essay: {
        score: 28,
        comment: 'Excellent argumentation, impeccable academic vocabulary and robust thesis structure. Very well done!',
      },
    },
    teacherFeedback: 'Bài làm xuất sắc, cấu trúc luận điểm mạch lạc, từ vựng học thuật phong phú và lập luận sắc sảo.',
    status: 'GRADED',
    gradeRank: 'Xuất sắc',
  },
  {
    id: 'sub_demo_04',
    examId: 'exam_vsat_english_2026_03',
    examTitle: 'Đề thi V-SAT Tiếng Anh Học thuật & Đọc hiểu Chuyên sâu 2026',
    subject: 'Tiếng Anh',
    studentId: 'student_02',
    studentName: 'Lê Mai Anh',
    studentCode: 'IA180122',
    className: 'AI1902',
    startedAt: '2026-08-17 14:00:00',
    submittedAt: '2026-08-17 14:50:12',
    durationSeconds: 3012,
    flaggedQuestions: [],
    answers: {
      part1: {
        e_q1: { e_q1_a: true, e_q1_b: false, e_q1_c: true, e_q1_d: true },
        e_q2: { e_q2_a: true, e_q2_b: true, e_q2_c: true, e_q2_d: true },
        e_q3: { e_q3_a: true, e_q3_b: true, e_q3_c: false, e_q3_d: true },
        e_q4: { e_q4_a: true, e_q4_b: false, e_q4_c: false, e_q4_d: true },
        e_q5: { e_q5_a: true, e_q5_b: false, e_q5_c: true, e_q5_d: false },
        e_q6: { e_q6_a: false, e_q6_b: true, e_q6_c: true, e_q6_d: true },
        e_q7: { e_q7_a: true, e_q7_b: true, e_q7_c: false, e_q7_d: true },
        e_q8: { e_q8_a: false, e_q8_b: true, e_q8_c: true, e_q8_d: true },
        e_q9: { e_q9_a: false, e_q9_b: true, e_q9_c: true, e_q9_d: false },
      },
      part2: {
        e_q10: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q11: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q12: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q13: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
        e_q14: { l1: 'rA', l2: 'rB', l3: 'rC', l4: 'rD' },
      },
      part3: {
        e_q15: 'A',
        e_q16: 'A',
        e_q17: 'A',
        e_q18: 'A',
        e_q19: 'A',
        e_q20: 'A',
      },
      part4: {
        e_q21_essay: `Distance learning technologies and intelligent computer programs are revolutionizing higher education today. Many people believe universities will close down because students can learn everything on internet websites and AI chat assistants at home with lower tuition fees.

However, I believe traditional campuses will still survive. When students study in real classrooms, they can make close friends, talk face-to-face with professors, and do laboratory experiments together. Also, real university degrees give high credibility for top job employment. Therefore, AI will help students learn faster, but real universities will not disappear.`,
      },
    },
    scores: {
      part1Score: 51,
      part2Score: 30,
      part3Score: 36,
      part4Score: 0, // Pending teacher review
      totalScore: 117.0,
      percentage: 78.0,
    },
    details: {},
    status: 'PENDING_ESSAY_REVIEW',
    gradeRank: 'Giỏi',
  },
];
