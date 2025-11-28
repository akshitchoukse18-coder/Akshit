import { QuestionData, ExamStats, TopicPerformance } from '../types';
import { getHistoricalWeightage } from './historicalData';

export const calculateScore = (q: QuestionData): number => {
  if (q.status === 'Unanswered') return 0;
  if (q.status === 'Correct') return 4;
  
  // Wrong answers
  // IPMAT Indore Marking: SA (+4, 0), MCQ (+4, -1), VA (+4, -1)
  if (q.section === 'QA(SA)') return 0; 
  return -1; 
};

export const analyzeExam = (data: QuestionData[]): { stats: ExamStats; topicAnalysis: TopicPerformance[] } => {
  let totalScore = 0;
  let correctCount = 0;
  let attemptedCount = 0;
  let sillyMistakes = 0;
  
  const sectionMap: Record<string, { total: number; correct: number; score: number; time: number; count: number }> = {};
  const topicMap: Record<string, { total: number; attempted: number; correct: number; time: number }> = {};

  data.forEach(q => {
    const score = calculateScore(q);
    totalScore += score;

    if (q.status !== 'Unanswered') {
      attemptedCount++;
      if (q.status === 'Correct') correctCount++;
    }

    // Silly Mistake: Easy & Wrong
    if (q.difficulty === 'Easy' && q.status === 'Wrong') {
      sillyMistakes++;
    }

    // Section Stats
    if (!sectionMap[q.section]) {
      sectionMap[q.section] = { total: 0, correct: 0, score: 0, time: 0, count: 0 };
    }
    sectionMap[q.section].count++;
    sectionMap[q.section].score += score;
    sectionMap[q.section].time += q.timeSpent;
    if (q.status !== 'Unanswered') {
        sectionMap[q.section].total++; // Attempted count for section stats
        if (q.status === 'Correct') sectionMap[q.section].correct++;
    }

    // Topic Stats
    if (!topicMap[q.topic]) {
      topicMap[q.topic] = { total: 0, attempted: 0, correct: 0, time: 0 };
    }
    topicMap[q.topic].total++;
    topicMap[q.topic].time += q.timeSpent;
    if (q.status !== 'Unanswered') {
      topicMap[q.topic].attempted++;
      if (q.status === 'Correct') topicMap[q.topic].correct++;
    }
  });

  const sectionStats: Record<string, { score: number; accuracy: number; timePerQ: number; correct: number; total: number }> = {};
  Object.keys(sectionMap).forEach(key => {
    const s = sectionMap[key];
    sectionStats[key] = {
      score: s.score,
      accuracy: s.total > 0 ? (s.correct / s.total) * 100 : 0,
      timePerQ: s.count > 0 ? s.time / s.count : 0, 
      correct: s.correct,
      total: s.total
    };
  });

  const stats: ExamStats = {
    totalScore,
    accuracy: attemptedCount > 0 ? (correctCount / attemptedCount) * 100 : 0,
    attemptRate: data.length > 0 ? (attemptedCount / data.length) * 100 : 0,
    sillyMistakes,
    sectionStats,
  };

  const topicAnalysis: TopicPerformance[] = Object.keys(topicMap).map(topic => {
    const t = topicMap[topic];
    const accuracy = t.attempted > 0 ? (t.correct / t.attempted) * 100 : 0;
    const attemptRate = t.total > 0 ? (t.attempted / t.total) * 100 : 0;
    const historicalWeightage = getHistoricalWeightage(topic);
    
    // Gap: Positive means you ignore high-weight topics. Negative means you over-study low-weight ones (relative to this mock).
    // Simple heuristic: Weightage vs Attempt Rate
    const gap = historicalWeightage - attemptRate; 

    // Determine Quadrant
    // X-Axis: Historical Weightage (High >= 15%)
    // Y-Axis: Accuracy (High >= 70%)
    let quadrant: TopicPerformance['quadrant'] = 'Low Yield';

    if (historicalWeightage >= 15 && accuracy < 70) quadrant = 'Critical';
    else if (historicalWeightage >= 15 && accuracy >= 70) quadrant = 'Maintain';
    else if (historicalWeightage < 15 && accuracy >= 70) quadrant = 'Bonus';
    else quadrant = 'Low Yield';

    return {
      topic,
      totalQuestions: t.total,
      attempted: t.attempted,
      correct: t.correct,
      accuracy,
      attemptRate,
      avgTime: t.total > 0 ? t.time / t.total : 0,
      historicalWeightage,
      gap,
      quadrant,
    };
  });

  return { stats, topicAnalysis };
};

export const SAMPLE_DATA: QuestionData[] = [
  // QA(SA) - 5 Questions
  { id: '1', section: 'QA(SA)', topic: 'Arithmetic', difficulty: 'Easy', status: 'Correct', timeSpent: 45 },
  { id: '2', section: 'QA(SA)', topic: 'Algebra', difficulty: 'Medium', status: 'Wrong', timeSpent: 120 },
  { id: '3', section: 'QA(SA)', topic: 'Arithmetic', difficulty: 'Medium', status: 'Correct', timeSpent: 90 },
  { id: '4', section: 'QA(SA)', topic: 'Number System', difficulty: 'Hard', status: 'Unanswered', timeSpent: 20 },
  { id: '5', section: 'QA(SA)', topic: 'Modern Math', difficulty: 'Hard', status: 'Wrong', timeSpent: 150 },
  
  // QA(MCQ) - 10 Questions
  { id: '6', section: 'QA(MCQ)', topic: 'Algebra', difficulty: 'Medium', status: 'Correct', timeSpent: 80 },
  { id: '7', section: 'QA(MCQ)', topic: 'Geometry', difficulty: 'Hard', status: 'Wrong', timeSpent: 100 },
  { id: '8', section: 'QA(MCQ)', topic: 'Arithmetic', difficulty: 'Easy', status: 'Wrong', timeSpent: 30 }, // Silly Mistake
  { id: '9', section: 'QA(MCQ)', topic: 'Data Interpretation', difficulty: 'Medium', status: 'Correct', timeSpent: 180 },
  { id: '10', section: 'QA(MCQ)', topic: 'Algebra', difficulty: 'Medium', status: 'Unanswered', timeSpent: 10 },
  { id: '11', section: 'QA(MCQ)', topic: 'Modern Math', difficulty: 'Easy', status: 'Correct', timeSpent: 50 },
  { id: '12', section: 'QA(MCQ)', topic: 'Number System', difficulty: 'Medium', status: 'Correct', timeSpent: 70 },
  { id: '13', section: 'QA(MCQ)', topic: 'Geometry', difficulty: 'Easy', status: 'Correct', timeSpent: 45 },
  { id: '14', section: 'QA(MCQ)', topic: 'Arithmetic', difficulty: 'Hard', status: 'Wrong', timeSpent: 110 },
  { id: '15', section: 'QA(MCQ)', topic: 'Algebra', difficulty: 'Hard', status: 'Unanswered', timeSpent: 0 },

  // VA - 10 Questions
  { id: '16', section: 'VA', topic: 'Reading Comprehension', difficulty: 'Medium', status: 'Correct', timeSpent: 120 },
  { id: '17', section: 'VA', topic: 'Reading Comprehension', difficulty: 'Hard', status: 'Wrong', timeSpent: 150 },
  { id: '18', section: 'VA', topic: 'Grammar', difficulty: 'Easy', status: 'Correct', timeSpent: 30 },
  { id: '19', section: 'VA', topic: 'Vocabulary', difficulty: 'Medium', status: 'Wrong', timeSpent: 40 },
  { id: '20', section: 'VA', topic: 'Verbal Logic', difficulty: 'Easy', status: 'Correct', timeSpent: 50 },
  { id: '21', section: 'VA', topic: 'Reading Comprehension', difficulty: 'Medium', status: 'Correct', timeSpent: 110 },
  { id: '22', section: 'VA', topic: 'Grammar', difficulty: 'Easy', status: 'Wrong', timeSpent: 25 }, // Silly Mistake
  { id: '23', section: 'VA', topic: 'Vocabulary', difficulty: 'Hard', status: 'Unanswered', timeSpent: 10 },
  { id: '24', section: 'VA', topic: 'Verbal Logic', difficulty: 'Medium', status: 'Correct', timeSpent: 60 },
  { id: '25', section: 'VA', topic: 'Reading Comprehension', difficulty: 'Hard', status: 'Unanswered', timeSpent: 5 },
];