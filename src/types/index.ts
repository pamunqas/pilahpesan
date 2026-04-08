export type Category = 'balas' | 'baikan' | 'lapor';

export interface CardData {
  id: number;
  message: string;
  category: Category;
  explanation: string;
}

export interface GameState {
  score: number;
  hearts: number;
  currentCardIndex: number;
  completedCards: number[];
  isGameOver: boolean;
  isGameWon: boolean;
  currentFeedback: {
    type: 'success' | 'error' | null;
    message: string;
  } | null;
}