export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of the correct option
};

export type Answer = {
  questionId: number;
  selectedOption: number;
};
