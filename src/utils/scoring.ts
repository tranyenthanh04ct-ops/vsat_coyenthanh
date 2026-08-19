import { Exam, ExamSubmission, LiteratureQuestion, QuestionGradingDetail } from '../types/vsat';

/**
 * Calculates instant MCQ scoring for Literature Reading section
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
    const maxPts = q.points || 6.0;
    const pts = isCorrect ? maxPts : 0;

    if (isCorrect) {
      correctCount += 1;
      earnedPoints += pts;
    }

    mcqDetails[q.id] = {
      questionId: q.id,
      questionType: q.type,
      chosenOption: studentChoice,
      correctOption: q.correctOption,
      isCorrect: isCorrect,
      pointsEarned: pts,
      maxPoints: maxPts,
      explanation: q.explanation,
      appliedTheory: q.appliedTheory,
      praiseMessage: q.praiseMessage,
    };
  });

  return {
    mcqScore: Number(earnedPoints.toFixed(1)),
    correctCount,
    totalQuestions: exam.questions.length,
    mcqDetails,
  };
}
