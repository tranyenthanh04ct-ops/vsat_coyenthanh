import { Exam, ExamSubmission, LiteratureQuestion, QuestionGradingDetail } from '../types/vsat';

/**
 * Calculates instant MCQ scoring for Literature Reading section (7.0 points)
 */
export function calculateInstantMcqScore(
  exam: Exam,
  userMcqAnswers: Record<string, string>
): {
  mcqScore: number;
  correctCount: number;
  totalQuestions: number;
  mcqDetails: Record<string, QuestionGradingDetail>;
} {
  let earnedPoints = 0;
  let correctCount = 0;
  const mcqDetails: Record<string, QuestionGradingDetail> = {};

  exam.questions.forEach((q) => {
    const studentChoice = userMcqAnswers[q.id] || '';
    const isCorrect = studentChoice === q.correctOption;
    const pts = isCorrect ? (q.points || 1.0) : 0;

    if (isCorrect) {
      correctCount += 1;
      earnedPoints += pts;
    }

    mcqDetails[q.id] = {
      questionId: q.id,
      chosenOption: studentChoice,
      correctOption: q.correctOption,
      isCorrect: isCorrect,
      pointsEarned: pts,
      explanation: q.explanation,
      appliedTheory: q.appliedTheory,
      praiseMessage: q.praiseMessage,
    };
  });

  return {
    mcqScore: Number(earnedPoints.toFixed(2)),
    correctCount,
    totalQuestions: exam.questions.length,
    mcqDetails,
  };
}
