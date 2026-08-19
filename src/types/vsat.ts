export type Role = 'ADMIN' | 'TEACHER' | 'STUDENT';

export type Subject = 'Ngữ văn';

export interface LiteratureOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface LiteratureQuestion {
  id: string;
  questionNumber: number;
  stem: string; // Nội dung câu hỏi trắc nghiệm
  options: LiteratureOption[];
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanation: string; // Lời giải thích chi tiết nếu sai
  appliedTheory: string; // Lý thuyết vận dụng / Kiến thức trọng tâm của câu
  praiseMessage: string; // Lời khen ngợi khi HS chọn đúng
  points: number; // Điểm của câu trắc nghiệm (ví dụ: 1.0đ)
}

export interface EssayRubricCriteria {
  id: string;
  criteriaName: string;
  maxScore: number;
  description: string;
}

export interface LiteratureEssayPrompt {
  id: string;
  questionNumber: number;
  prompt: string; // Đề bài viết đoạn văn (khoảng 200 chữ)
  rubric: EssayRubricCriteria[];
  sampleGuide?: string; // Hướng dẫn chấm / Gợi ý dàn ý của GV
  maxScore: number; // Điểm tối đa phần đoạn văn (ví dụ: 3.0 điểm)
  minWords?: number;
  maxWords?: number;
}

export interface LiteratureReadingPassage {
  title?: string;
  author?: string;
  source?: string;
  genre?: 'Thơ' | 'Văn xuôi' | 'Nghị luận xã hội' | 'Văn bản thông tin' | 'Kịch' | string;
  content: string; // Toàn văn ngữ liệu đọc hiểu do giáo viên cung cấp
}

export interface ExamPasscode {
  id: string;
  code: string;
  createdAt: string;
  isUsed: boolean;
  usedByStudentId?: string;
  usedByStudentName?: string;
  usedAt?: string;
  note?: string;
}

export interface Exam {
  id: string;
  code: string;
  title: string;
  subject: Subject;
  description: string;
  durationMinutes: number;
  totalPoints: number;
  mcqPoints: number;
  essayPoints: number;
  createdBy: string;
  teacherCode?: string;
  createdAt: string;
  updatedAt: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  
  readingPassage: LiteratureReadingPassage;
  questions: LiteratureQuestion[];
  essayPrompt: LiteratureEssayPrompt;
  passcodes?: ExamPasscode[];
}

export interface StudentAnswers {
  mcqAnswers: Record<string, string>;
  essayText: string;
  wordCount: number;
}

export interface QuestionGradingDetail {
  questionId: string;
  questionNumber?: number;
  chosenOption?: string;
  userAnswer?: string;
  correctOption?: string;
  correctAnswer?: string;
  isCorrect: boolean;
  pointsEarned?: number;
  pointsAwarded?: number;
  maxPoints?: number;
  explanation: string;
  appliedTheory: string;
  praiseMessage: string;
}

export interface EssayGradingResult {
  status: 'PENDING_TEACHER_REVIEW' | 'GRADED';
  score?: number;
  teacherFeedback?: string;
  gradedAt?: string;
  gradedBy?: string;
  criteriaScores?: Record<string, number>;
}

export interface ExamSubmission {
  id: string;
  examId: string;
  examTitle: string;
  examCode?: string;
  subject?: Subject;
  studentId: string;
  studentName: string;
  studentCode: string;
  studentAvatar?: string;
  className: string;
  startedAt: string;
  submittedAt: string;
  durationSeconds: number;
  flaggedQuestions?: string[];
  gradeRank?: string;
  status: 'SUBMITTED' | 'GRADED' | 'AUTO_GRADED_PENDING_ESSAY';
  
  answers: StudentAnswers;

  scores: {
    mcqScore: number;
    maxMcqScore?: number;
    essayScore?: number;
    maxEssayScore?: number;
    totalScore: number;
    maxTotalScore?: number;
    percentage?: number;
    correctMcqCount?: number;
    totalMcqQuestions?: number;
  };

  mcqDetails: Record<string, QuestionGradingDetail>;
  essayGrading: EssayGradingResult;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  code: string;
  campus?: string;
  department?: string;
  className?: string;
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  action: string;
  actorName: string;
  actorRole: Role;
  category: 'AUTH' | 'EXAM' | 'SECURITY' | 'GRADING' | 'SYSTEM';
  details: string;
}

export interface SystemConfig {
  appName: string;
  standardTotalPoints: number;
  defaultDurationMinutes: number;
  autoAiGrading: boolean;
  enforceOneTimePasscode: boolean;
  allowReviewAfterSubmit: boolean;
  systemVersion: string;
  geminiModel: string;
}

export interface UserAccountItem {
  id: string;
  name: string;
  email: string;
  role: Role;
  code: string;
  departmentOrSchool: string;
  createdAt: string;
  status: 'ACTIVE' | 'LOCKED';
}
