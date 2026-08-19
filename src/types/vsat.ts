export type Role = 'ADMIN' | 'TEACHER' | 'STUDENT';

export type Subject = 
  | 'Toán học'
  | 'Vật lý'
  | 'Hóa học'
  | 'Sinh học'
  | 'Tiếng Anh'
  | 'Lịch sử'
  | 'Địa lí'
  | 'GD Kinh tế & Pháp luật'
  | 'Tin học';

export type QuestionType = 'TRUE_FALSE' | 'MATCHING' | 'GROUPED_MCQ' | 'SHORT_ANSWER' | 'ESSAY';

export interface TrueFalseSubItem {
  id: string;
  label: 'a' | 'b' | 'c' | 'd';
  text: string;
  correctAnswer: boolean; // true = Đúng, false = Sai
  explanation?: string;
}

export interface TrueFalseQuestion {
  id: string; // "q1" .. "q9"
  questionNumber: number; // 1 .. 9
  type: 'TRUE_FALSE';
  stem: string;
  items: TrueFalseSubItem[]; // exactly 4 items
  imageOrDiagram?: string;
  totalPoints: number; // 6 points max per question (1/4 = 1pt, 2/4 = 2pt, 3/4 = 3pt, 4/4 = 6pt)
}

export interface MatchingLeftItem {
  id: string;
  label: string; // "1", "2", "3", "4"
  text: string;
}

export interface MatchingRightOption {
  id: string;
  label: string; // "A", "B", "C", "D", "E"
  text: string;
}

export interface MatchingQuestion {
  id: string; // "q10" .. "q14"
  questionNumber: number; // 10 .. 14
  type: 'MATCHING';
  stem: string;
  leftItems: MatchingLeftItem[]; // 4 items
  rightOptions: MatchingRightOption[]; // 4-5 options
  correctMatches: Record<string, string>; // leftId -> rightId
  explanations?: Record<string, string>;
  totalPoints: number; // 6 points (1.5 pts per matched item)
}

export interface McqOption {
  id: string;
  label: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface GroupedMcqQuestion {
  id: string; // "q15" .. "q20"
  questionNumber: number; // 15 .. 20
  type: 'GROUPED_MCQ';
  groupId: string; // "group_1", "group_2"
  groupTitle: string;
  groupContext: string; // Paragraph / table / chart info
  groupImage?: string;
  stem: string;
  options: McqOption[]; // 4 options
  correctOptionId: string;
  explanation?: string;
  totalPoints: number; // 6 points per question
}

export interface ShortAnswerSubItem {
  id: string; // "q21_1" .. "q21_5"
  subNumber: number; // 1 .. 5
  prompt: string;
  acceptedAnswers: string[]; // for auto grading: exact strings or numeric values
  sampleAnswer: string;
  explanation?: string;
  rubricGuide?: string;
  maxPoints: number; // 6 points each
}

export interface EssayPromptItem {
  id: string;
  subNumber: number;
  prompt: string;
  guidelines: string;
  rubricCriteria: {
    name: string;
    maxPoints: number;
    description: string;
  }[];
  maxPoints: number;
}

export interface ShortOrEssayQuestion {
  id: string; // "q21"
  questionNumber: number; // 21
  type: 'SHORT_ANSWER' | 'ESSAY';
  stem: string;
  shortAnswerItems?: ShortAnswerSubItem[]; // 5 sub-questions, 6 pts each = 30 pts
  essayItems?: EssayPromptItem[]; // Or essay tasks totaling 30 pts
  totalPoints: number; // 30 points
}

export type VsatQuestion = TrueFalseQuestion | MatchingQuestion | GroupedMcqQuestion | ShortOrEssayQuestion;

export interface ExamPasscode {
  code: string; // e.g. "FPT-9281"
  createdAt: string;
  isUsed: boolean;
  usedByStudentId?: string;
  usedByStudentName?: string;
  usedAt?: string;
}

export interface Exam {
  id: string;
  title: string;
  code: string;
  subject: Subject;
  description: string;
  targetYear: string;
  durationMinutes: number;
  totalQuestions: number; // 21
  totalPoints: number; // 150
  passingScore: number;
  author: string;
  createdAt: string;
  isPublished: boolean;
  shuffleQuestions?: boolean;
  passcodes?: ExamPasscode[];
  questions: VsatQuestion[];
  stats?: {
    totalTakers: number;
    averageScore: number;
    highestScore: number;
    lowestScore: number;
    passRate: number;
  };
}

export interface StudentAnswers {
  // Part 1: qId -> { itemId -> boolean (true/false/null) }
  part1: Record<string, Record<string, boolean | null>>;
  // Part 2: qId -> { leftId -> rightId }
  part2: Record<string, Record<string, string>>;
  // Part 3: qId -> selectedOptionId ("A"|"B"|"C"|"D")
  part3: Record<string, string>;
  // Part 4: itemId -> text answer
  part4: Record<string, string>;
}

export interface QuestionGradingDetail {
  questionNumber: number;
  type: QuestionType;
  earnedPoints: number;
  maxPoints: number;
  correctSubCount?: number;
  totalSubCount?: number;
  isFullyCorrect: boolean;
  studentAnswer: any;
  correctAnswer: any;
  feedback?: string;
}

export interface ExamSubmission {
  id: string;
  examId: string;
  examTitle: string;
  subject: Subject;
  studentId: string;
  studentName: string;
  studentCode: string;
  studentAvatar?: string;
  className: string;
  startedAt: string;
  submittedAt: string;
  durationSeconds: number;
  answers: StudentAnswers;
  flaggedQuestions: string[]; // List of question IDs marked for review
  scores: {
    part1Score: number; // Max 54
    part2Score: number; // Max 30
    part3Score: number; // Max 36
    part4Score: number; // Max 30
    totalScore: number; // Max 150
    percentage: number;
  };
  details: Record<string, QuestionGradingDetail>;
  essayManualScores?: Record<string, { score: number; comment: string }>;
  teacherFeedback?: string;
  status: 'AUTO_GRADED' | 'PENDING_ESSAY_REVIEW' | 'GRADED';
  gradeRank: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Trung bình' | 'Yếu';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  code: string; // e.g. GV-FPT-042 or SE180234
  campus?: string; // e.g. "FPT University Quy Nhon", "FPT University Hanoi", "FPT University Da Nang", "FPT University Can Tho", "FPT University HCMC"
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

