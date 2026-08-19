export type Role = 'ADMIN' | 'TEACHER' | 'STUDENT';

export type Subject = 'Ngữ văn';

export type QuestionType = 'TRUE_FALSE' | 'MATCHING' | 'MCQ_GROUP' | 'SHORT_ANSWER' | 'ESSAY';

// Sub-item for True/False question (Dạng 1)
export interface TrueFalseSubItem {
  id: 'a' | 'b' | 'c' | 'd';
  statement: string; // Nội dung mệnh đề nhận định
  correctValue: boolean; // true = Đúng, false = Sai
  explanation?: string;
  appliedTheory?: string;
  praiseMessage?: string;
}

// Column item for Matching question (Dạng 2)
export interface MatchingItem {
  id: string; // '1', '2', '3', '4' for left; 'A', 'B', 'C', 'D', 'E' for right
  text: string;
}

// 4-choice option for MCQ (Dạng 3)
export interface LiteratureOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

// Universal Question Interface supporting 4 V-SAT Question Formats
export interface LiteratureQuestion {
  id: string;
  questionNumber: number;
  type: QuestionType; // 'TRUE_FALSE' | 'MATCHING' | 'MCQ_GROUP' | 'SHORT_ANSWER'
  
  // Dẫn nhập / Yêu cầu câu hỏi
  stem: string; 
  points: number; // Điểm tối đa của câu (chuẩn 6.0đ cho mỗi câu)
  
  // Dạng 1: Đúng/Sai (4 tiểu mục a, b, c, d)
  trueFalseItems?: TrueFalseSubItem[];
  
  // Dạng 2: Ghép hợp (Cột trái 1,2,3,4 và Cột phải A,B,C,D,E...)
  leftColumn?: MatchingItem[];
  rightColumn?: MatchingItem[];
  correctPairs?: Record<string, string>; // e.g. { "1": "B", "2": "A", "3": "D", "4": "C" }
  
  // Dạng 3: MCQ 4 lựa chọn (Nhóm)
  options?: LiteratureOption[];
  correctOption?: 'A' | 'B' | 'C' | 'D';
  groupContext?: string; // Đoạn trích / Ngữ cảnh nhóm
  
  // Dạng 4 (Ngắn): Trả lời ngắn
  shortAnswerKeywords?: string[];
  sampleShortAnswer?: string;

  // Sư phạm: Lời giải thích, lý thuyết vận dụng, lời khen
  explanation: string;
  appliedTheory: string;
  praiseMessage: string;
}

export interface EssayRubricCriteria {
  id: string;
  criteriaName: string;
  maxScore: number;
  description: string;
}

// Dạng 4: Viết luận môn Ngữ văn (30 điểm / 150 điểm)
export interface LiteratureEssayPrompt {
  id: string;
  questionNumber: number;
  prompt: string; // Đề bài viết luận chi tiết
  rubric: EssayRubricCriteria[]; // 4 tiêu chí chuẩn (Tổng 30.0 điểm)
  sampleGuide?: string; // Hướng dẫn dàn ý & thang chấm
  maxScore: number; // 30.0 điểm
  minWords?: number; // 200 - 400 từ
  maxWords?: number;
}

export interface LiteratureReadingPassage {
  title?: string;
  author?: string;
  source?: string;
  genre?: 'Thơ' | 'Văn xuôi' | 'Nghị luận xã hội' | 'Văn bản thông tin' | 'Kịch' | string;
  content: string; // Toàn văn ngữ liệu đọc hiểu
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
  durationMinutes: number; // Chuẩn 60 - 90 phút
  totalPoints: number; // Chuẩn 150 điểm
  mcqPoints: number; // 120 điểm trắc nghiệm (Dạng 1: 54đ + Dạng 2: 30đ + Dạng 3: 36đ)
  essayPoints: number; // 30 điểm viết luận (Dạng 4)
  createdBy: string;
  teacherCode?: string;
  createdAt: string;
  updatedAt: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  
  readingPassage: LiteratureReadingPassage;
  questions: LiteratureQuestion[]; // Danh sách các câu hỏi thuộc Dạng 1, 2, 3
  essayPrompt: LiteratureEssayPrompt; // Dạng 4: Viết luận Ngữ văn (30đ)
  passcodes?: ExamPasscode[];
}

export interface StudentAnswers {
  // Dạng 1: true/false answers -> e.g. { "q1_a": true, "q1_b": false, ... }
  trueFalseAnswers?: Record<string, boolean>;
  // Dạng 2: matching pairs -> e.g. { "q2": { "1": "B", "2": "A", "3": "D", "4": "C" } }
  matchingAnswers?: Record<string, Record<string, string>>;
  // Dạng 3: MCQ single choice -> e.g. { "q3": "C" }
  mcqAnswers: Record<string, string>;
  // Dạng 4 (Ngắn): Short answers
  shortAnswers?: Record<string, string>;
  // Dạng 4 (Luận): Essay text
  essayText: string;
  wordCount: number;
}

export interface QuestionGradingDetail {
  questionId: string;
  questionNumber?: number;
  questionType: QuestionType;
  
  // MCQ
  chosenOption?: string;
  correctOption?: string;
  
  // True/False Details
  trueFalseResults?: Array<{
    subId: 'a' | 'b' | 'c' | 'd';
    statement: string;
    studentAnswer?: boolean;
    correctValue: boolean;
    isCorrect: boolean;
  }>;
  correctSubItemsCount?: number;
  
  // Matching Details
  matchingResults?: Array<{
    leftId: string;
    leftText: string;
    studentRightId?: string;
    correctRightId: string;
    isCorrect: boolean;
  }>;
  correctPairsCount?: number;

  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
  explanation: string;
  appliedTheory: string;
  praiseMessage: string;
}

export interface EssayGradingResult {
  status: 'PENDING_TEACHER_REVIEW' | 'GRADED';
  score?: number; // 0.0 -> 30.0 điểm
  teacherFeedback?: string;
  gradedAt?: string;
  gradedBy?: string;
  criteriaScores?: Record<string, number>; // c1 (5đ), c2 (5đ), c3 (12.5đ), c4 (7.5đ)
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
    // 150-Point Standard Breakdown:
    trueFalseScore: number; // Max 54đ
    matchingScore: number; // Max 30đ
    groupMcqScore: number; // Max 36đ
    autoGradedScore: number; // Tổng trắc nghiệm (Max 120đ)
    
    essayScore: number; // Max 30đ
    totalScore: number; // Max 150.0đ
    
    maxAutoGradedScore: number; // 120đ
    maxEssayScore: number; // 30đ
    maxTotalScore: number; // 150đ
    percentage: number; // (totalScore / 150) * 100

    // Legacy fields compatibility
    mcqScore: number;
    correctMcqCount?: number;
    totalMcqQuestions?: number;
  };

  questionDetails: Record<string, QuestionGradingDetail>;
  mcqDetails?: Record<string, QuestionGradingDetail>; // compatibility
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
  standardTotalPoints: number; // 150.0
  defaultDurationMinutes: number; // 60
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
