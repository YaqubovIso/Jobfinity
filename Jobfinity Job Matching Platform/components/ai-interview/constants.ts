export type InterviewState = 'lobby' | 'live' | 'results';

export interface Question {
  id: number;
  text: string;
  category: string;
}

export interface ScoreData {
  category: string;
  score: number;
  color: string;
}

export const mockQuestions: Question[] = [
  {
    id: 1,
    text: "Tell me about yourself and your professional background.",
    category: "Background"
  },
  {
    id: 2,
    text: "Describe a challenging project you worked on recently. How did you approach it?",
    category: "Problem Solving"
  },
  {
    id: 3,
    text: "How do you stay updated with the latest technologies in your field?",
    category: "Learning"
  },
  {
    id: 4,
    text: "Describe a situation where you had to work with a difficult team member.",
    category: "Communication"
  },
  {
    id: 5,
    text: "What are your career goals for the next 3-5 years?",
    category: "Goals"
  }
];

export const scoreData: ScoreData[] = [
  { category: "Communication", score: 85, color: "text-blue-500" },
  { category: "Problem Solving", score: 92, color: "text-green-500" },
  { category: "Technical Skills", score: 78, color: "text-purple-500" },
  { category: "Leadership", score: 88, color: "text-orange-500" }
];

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};