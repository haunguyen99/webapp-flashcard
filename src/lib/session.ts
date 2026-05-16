import type { Rating } from "./scoring";

export type StudyCard = {
  id: string;
  front: string;
  back: string;
  weightScore: number;
  studyCount: number;
};

export function pickCardsForSession(cards: StudyCard[]) {
  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(cards.length, 20));
}

export function updateProgress(card: StudyCard, rating: Rating) {
  return {
    ...card,
    studyCount: card.studyCount + 1,
    weightScore: card.weightScore + (rating === "hard" ? 4 : rating === "medium" ? 2 : 1),
  };
}
