import { 
  Exam, 
  LiteratureQuestion, 
  StudentAnswers, 
  QuestionGradingDetail, 
  ExamSubmission 
} from '../types/vsat';

export interface ScoreComputationResult {
  trueFalseScore: number; // Max 54đ
  matchingScore: number; // Max 30đ
  groupMcqScore: number; // Max 36đ
  autoGradedScore: number; // Max 120đ
  maxAutoGradedScore: number; // 120đ
  maxTotalScore: number; // 150đ
  questionDetails: Record<string, QuestionGradingDetail>;
  correctMcqCount: number;
  totalMcqQuestions: number;
}

/**
 * Calculates official V-SAT scoring across all question formats (150-point scale)
 */
export function calculateVsatExamScores(
  exam: Exam,
  answers: StudentAnswers
): ScoreComputationResult {
  let trueFalseScore = 0;
  let matchingScore = 0;
  let groupMcqScore = 0;
  let correctCount = 0;
  let totalQuestions = 0;

  const questionDetails: Record<string, QuestionGradingDetail> = {};

  exam.questions.forEach((q) => {
    totalQuestions += 1;

    // DẠNG 1: TRẮC NGHIỆM ĐÚNG / SAI (4 TIỂU MỤC)
    // Quy tắc: 1/4 = 1đ, 2/4 = 2đ, 3/4 = 3đ, 4/4 = 6đ
    if (q.type === 'TRUE_FALSE') {
      const items = q.trueFalseItems || [];
      let correctSubCount = 0;

      const subResults = items.map((item) => {
        const key = `${q.id}_${item.id}`;
        const studentAns = answers.trueFalseAnswers?.[key];
        const isSubCorrect = studentAns === item.correctValue;
        if (isSubCorrect) {
          correctSubCount += 1;
        }
        return {
          subId: item.id,
          statement: item.statement,
          studentAnswer: studentAns,
          correctValue: item.correctValue,
          isCorrect: isSubCorrect,
        };
      });

      let earnedPts = 0;
      if (correctSubCount === 1) earnedPts = 1.0;
      else if (correctSubCount === 2) earnedPts = 2.0;
      else if (correctSubCount === 3) earnedPts = 3.0;
      else if (correctSubCount === 4) earnedPts = 6.0;

      trueFalseScore += earnedPts;
      if (correctSubCount === 4) correctCount += 1;

      questionDetails[q.id] = {
        questionId: q.id,
        questionNumber: q.questionNumber,
        questionType: 'TRUE_FALSE',
        trueFalseResults: subResults,
        correctSubItemsCount: correctSubCount,
        isCorrect: correctSubCount === 4,
        pointsEarned: earnedPts,
        maxPoints: q.points || 6.0,
        explanation: q.explanation,
        appliedTheory: q.appliedTheory,
        praiseMessage: q.praiseMessage,
      };
    }

    // DẠNG 2: TRẮC NGHIỆM GHÉP HỢP (4 TIỂU MỤC NỐI)
    // Quy tắc: Mỗi tiểu mục đúng = 1.5đ (tối đa 4 x 1.5 = 6.0đ)
    else if (q.type === 'MATCHING') {
      const leftItems = q.leftColumn || [];
      const correctPairs = q.correctPairs || {};
      const studentPairs = answers.matchingAnswers?.[q.id] || {};

      let correctPairsCount = 0;
      const matchResults = leftItems.map((left) => {
        const studentChoice = studentPairs[left.id];
        const expectedRight = correctPairs[left.id];
        const isPairCorrect = studentChoice === expectedRight;
        if (isPairCorrect) {
          correctPairsCount += 1;
        }
        return {
          leftId: left.id,
          leftText: left.text,
          studentRightId: studentChoice,
          correctRightId: expectedRight,
          isCorrect: isPairCorrect,
        };
      });

      const earnedPts = Number((correctPairsCount * 1.5).toFixed(1));
      matchingScore += earnedPts;
      if (correctPairsCount === leftItems.length) correctCount += 1;

      questionDetails[q.id] = {
        questionId: q.id,
        questionNumber: q.questionNumber,
        questionType: 'MATCHING',
        matchingResults: matchResults,
        correctPairsCount: correctPairsCount,
        isCorrect: correctPairsCount === leftItems.length,
        pointsEarned: earnedPts,
        maxPoints: q.points || 6.0,
        explanation: q.explanation,
        appliedTheory: q.appliedTheory,
        praiseMessage: q.praiseMessage,
      };
    }

    // DẠNG 3: TRẮC NGHIỆM 4 LỰA CHỌN (MCQ NHÓM)
    // Quy tắc: Trả lời đúng = 6.0đ, sai = 0đ
    else {
      const studentChosen = answers.mcqAnswers[q.id] || '';
      const isCorrect = studentChosen === q.correctOption;
      const earnedPts = isCorrect ? (q.points || 6.0) : 0;

      groupMcqScore += earnedPts;
      if (isCorrect) correctCount += 1;

      questionDetails[q.id] = {
        questionId: q.id,
        questionNumber: q.questionNumber,
        questionType: 'MCQ_GROUP',
        chosenOption: studentChosen,
        correctOption: q.correctOption,
        isCorrect: isCorrect,
        pointsEarned: earnedPts,
        maxPoints: q.points || 6.0,
        explanation: q.explanation,
        appliedTheory: q.appliedTheory,
        praiseMessage: q.praiseMessage,
      };
    }
  });

  const autoGradedScore = Number((trueFalseScore + matchingScore + groupMcqScore).toFixed(1));
  const maxAutoGradedScore = exam.mcqPoints || 120.0;
  const maxTotalScore = exam.totalPoints || 150.0;

  return {
    trueFalseScore,
    matchingScore,
    groupMcqScore,
    autoGradedScore,
    maxAutoGradedScore,
    maxTotalScore,
    questionDetails,
    correctMcqCount: correctCount,
    totalMcqQuestions: totalQuestions,
  };
}

/**
 * Assigns performance rank based on 150-point V-SAT score
 */
export function getVsatGradeRank(totalScore: number, maxScore: number = 150): string {
  const percentage = (totalScore / maxScore) * 100;
  if (percentage >= 90) return 'Xuất Sắc (Cấp Độ Năng Lực Cao)';
  if (percentage >= 80) return 'Giỏi (Đạt Chuẩn Tuyển Sinh Cao)';
  if (percentage >= 65) return 'Khá (Đạt Chuẩn Cơ Bản Đánh Giá Năng Lực)';
  if (percentage >= 50) return 'Trung Bình (Cần Luyện Thêm Đọc Hiểu & Nghị Luận)';
  return 'Cần Cố Gắng (Chưa Đạt Ngưỡng)';
}
