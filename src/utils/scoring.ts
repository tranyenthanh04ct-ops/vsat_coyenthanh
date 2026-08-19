import {
  Exam,
  StudentAnswers,
  ExamSubmission,
  QuestionGradingDetail,
  TrueFalseQuestion,
  MatchingQuestion,
  GroupedMcqQuestion,
  ShortOrEssayQuestion,
} from '../types/vsat';

/**
 * Exact V-SAT True/False Scoring Rule:
 * 1/4 correct = 1 pt
 * 2/4 correct = 2 pts
 * 3/4 correct = 3 pts
 * 4/4 correct = 6 pts
 */
export function calculateTrueFalseScore(correctCount: number): number {
  switch (correctCount) {
    case 4:
      return 6;
    case 3:
      return 3;
    case 2:
      return 2;
    case 1:
      return 1;
    default:
      return 0;
  }
}

/**
 * Normalizes text for short answer comparison (removes whitespace, ignores casing, handles comma/dot decimals)
 */
export function normalizeAnswerText(str: string): string {
  if (!str) return '';
  return str
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/,/g, '.');
}

/**
 * Grades an entire V-SAT exam submission based on exact rules
 */
export function gradeExamSubmission(
  exam: Exam,
  answers: StudentAnswers,
  studentInfo: {
    studentId: string;
    studentName: string;
    studentCode: string;
    className: string;
    studentAvatar?: string;
  },
  startedAt: string,
  submittedAt: string,
  durationSeconds: number,
  flaggedQuestions: string[] = []
): ExamSubmission {
  const details: Record<string, QuestionGradingDetail> = {};
  let part1Score = 0;
  let part2Score = 0;
  let part3Score = 0;
  let part4Score = 0;
  let hasPendingEssay = false;

  for (const q of exam.questions) {
    if (q.type === 'TRUE_FALSE') {
      const tfQ = q as TrueFalseQuestion;
      const studentQAnswers = answers.part1[tfQ.id] || {};
      let correctSubCount = 0;

      tfQ.items.forEach((item) => {
        const studentAns = studentQAnswers[item.id];
        if (studentAns !== undefined && studentAns !== null && studentAns === item.correctAnswer) {
          correctSubCount++;
        }
      });

      const earned = calculateTrueFalseScore(correctSubCount);
      part1Score += earned;

      details[tfQ.id] = {
        questionNumber: tfQ.questionNumber,
        type: 'TRUE_FALSE',
        earnedPoints: earned,
        maxPoints: 6,
        correctSubCount,
        totalSubCount: 4,
        isFullyCorrect: correctSubCount === 4,
        studentAnswer: studentQAnswers,
        correctAnswer: tfQ.items.reduce((acc, it) => ({ ...acc, [it.id]: it.correctAnswer }), {}),
      };
    } else if (q.type === 'MATCHING') {
      const matchQ = q as MatchingQuestion;
      const studentMatches = answers.part2[matchQ.id] || {};
      let correctCount = 0;

      matchQ.leftItems.forEach((leftItem) => {
        const studentRightId = studentMatches[leftItem.id];
        const correctRightId = matchQ.correctMatches[leftItem.id];
        if (studentRightId && correctRightId && studentRightId === correctRightId) {
          correctCount++;
        }
      });

      // 1.5 pts per correct match item
      const earned = Number((correctCount * 1.5).toFixed(1));
      part2Score += earned;

      details[matchQ.id] = {
        questionNumber: matchQ.questionNumber,
        type: 'MATCHING',
        earnedPoints: earned,
        maxPoints: 6,
        correctSubCount: correctCount,
        totalSubCount: matchQ.leftItems.length,
        isFullyCorrect: correctCount === matchQ.leftItems.length,
        studentAnswer: studentMatches,
        correctAnswer: matchQ.correctMatches,
      };
    } else if (q.type === 'GROUPED_MCQ') {
      const mcqQ = q as GroupedMcqQuestion;
      const studentChoice = answers.part3[mcqQ.id];
      const isCorrect = studentChoice === mcqQ.correctOptionId;
      const earned = isCorrect ? 6 : 0;
      part3Score += earned;

      details[mcqQ.id] = {
        questionNumber: mcqQ.questionNumber,
        type: 'GROUPED_MCQ',
        earnedPoints: earned,
        maxPoints: 6,
        isFullyCorrect: isCorrect,
        studentAnswer: studentChoice || null,
        correctAnswer: mcqQ.correctOptionId,
      };
    } else if (q.type === 'SHORT_ANSWER' || q.type === 'ESSAY') {
      const shortOrEssayQ = q as ShortOrEssayQuestion;

      if (shortOrEssayQ.type === 'SHORT_ANSWER' && shortOrEssayQ.shortAnswerItems) {
        let earnedForPart4 = 0;
        const subDetails: any = {};

        shortOrEssayQ.shortAnswerItems.forEach((item) => {
          const studentAns = answers.part4[item.id] || '';
          const normalizedStudent = normalizeAnswerText(studentAns);
          const isCorrect = item.acceptedAnswers.some(
            (acc) => normalizeAnswerText(acc) === normalizedStudent
          );
          const itemEarned = isCorrect ? (item.maxPoints || 6) : 0;
          earnedForPart4 += itemEarned;

          subDetails[item.id] = {
            studentAnswer: studentAns,
            acceptedAnswers: item.acceptedAnswers,
            isCorrect,
            earned: itemEarned,
          };
        });

        part4Score += earnedForPart4;

        details[shortOrEssayQ.id] = {
          questionNumber: shortOrEssayQ.questionNumber,
          type: 'SHORT_ANSWER',
          earnedPoints: earnedForPart4,
          maxPoints: 30,
          isFullyCorrect: earnedForPart4 === 30,
          studentAnswer: answers.part4,
          correctAnswer: shortOrEssayQ.shortAnswerItems.map((i) => ({ id: i.id, answers: i.acceptedAnswers })),
          feedback: 'Tự động chấm bằng từ khóa / giá trị số chuẩn.',
        };
      } else {
        // Essay question requires teacher grading
        hasPendingEssay = true;
        details[shortOrEssayQ.id] = {
          questionNumber: shortOrEssayQ.questionNumber,
          type: 'ESSAY',
          earnedPoints: 0,
          maxPoints: 30,
          isFullyCorrect: false,
          studentAnswer: answers.part4,
          correctAnswer: 'Theo hướng dẫn chấm Rubric của Giáo viên',
          feedback: 'Đang chờ Giáo viên chấm theo barem rubric...',
        };
      }
    }
  }

  const totalScore = Number((part1Score + part2Score + part3Score + part4Score).toFixed(1));
  const percentage = Number(((totalScore / exam.totalPoints) * 100).toFixed(1));

  let gradeRank: ExamSubmission['gradeRank'] = 'Yếu';
  if (totalScore >= 135) gradeRank = 'Xuất sắc';
  else if (totalScore >= 115) gradeRank = 'Giỏi';
  else if (totalScore >= 90) gradeRank = 'Khá';
  else if (totalScore >= 60) gradeRank = 'Trung bình';

  return {
    id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    examId: exam.id,
    examTitle: exam.title,
    subject: exam.subject,
    studentId: studentInfo.studentId,
    studentName: studentInfo.studentName,
    studentCode: studentInfo.studentCode,
    studentAvatar: studentInfo.studentAvatar,
    className: studentInfo.className,
    startedAt,
    submittedAt,
    durationSeconds,
    answers,
    flaggedQuestions,
    scores: {
      part1Score,
      part2Score,
      part3Score,
      part4Score,
      totalScore,
      percentage,
    },
    details,
    status: hasPendingEssay ? 'PENDING_ESSAY_REVIEW' : 'AUTO_GRADED',
    gradeRank,
  };
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
