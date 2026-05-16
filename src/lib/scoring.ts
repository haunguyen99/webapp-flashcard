export type Rating = "easy" | "medium" | "hard";

export function ratingToDelta(rating: Rating): number {
  switch (rating) {
    case "easy":
      return 1;
    case "medium":
      return 2;
    case "hard":
      return 4;
  }
}

export function nextWeightScore({
  current,
  rating,
  studyCount,
}: {
  current: number;
  rating: Rating;
  studyCount: number;
}) {
  const delta = ratingToDelta(rating);
  return current + delta + Math.min(studyCount, 3);
}
