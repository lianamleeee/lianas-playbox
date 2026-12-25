import type { CoverName } from "../shared/Covers";

const puzzleDir = `${import.meta.env.BASE_URL}puzzles/`;

export type Puzzle = {
  id: number;
  title: string;
  eyebrow: string;
  category: string;
  description: string;
  wordCount: number;
  color: string;
  cover: CoverName;
  invitation: string;
  image: string;
  pdf: string;
  answerImage?: string;
  answerPdf?: string;
};

export const puzzles: Puzzle[] = [
  {
    id: 1,
    title: "Into the Garden",
    eyebrow: "Flowers",
    category: "Nature",
    description: "Can you spot both rose and primrose? Circle all 21 flower names in the garden.",
    wordCount: 21,
    color: "#ccf1b7",
    cover: "garden",
    invitation: "Can you find all 21 flowers?",
    image: `${puzzleDir}flowers-word-search.jpg`,
    pdf: `${puzzleDir}flowers-word-search.pdf`,
  },
  {
    id: 2,
    title: "Under the Sea",
    eyebrow: "Sea creatures",
    category: "Nature",
    description: "Look for a seahorse, an octopus and 19 more creatures hiding under the sea.",
    wordCount: 21,
    color: "#bdf5fc",
    cover: "sea",
    invitation: "Dive in and look for a seahorse!",
    image: `${puzzleDir}sea-word-search.jpg`,
    pdf: `${puzzleDir}sea-word-search.pdf`,
  },
  {
    id: 3,
    title: "Christmas Cheer",
    eyebrow: "Christmas",
    category: "Seasonal",
    description:
      "Can you spot Santa Claus and sleigh bells? Look for them without spaces in the grid.",
    wordCount: 18,
    color: "#c9dffc",
    cover: "winter",
    invitation: "Can you find Santa and his sleigh bells?",
    image: `${puzzleDir}christmas-word-search.jpg`,
    pdf: `${puzzleDir}christmas-word-search.pdf`,
    answerImage: `${puzzleDir}christmas-answer-key.jpg`,
    answerPdf: `${puzzleDir}christmas-answer-key.pdf`,
  },
  {
    id: 4,
    title: "Daniel's 8th Birthday",
    eyebrow: "Birthday party",
    category: "Celebrations",
    description:
      "It’s Daniel’s eighth birthday! Find the balloons, cake and confetti, then see what else is on the party list.",
    wordCount: 18,
    color: "#ffd2e4",
    cover: "birthday",
    invitation: "Hunt for cake, balloons and confetti!",
    image: `${puzzleDir}birthday-word-search.jpg`,
    pdf: `${puzzleDir}birthday-word-search.pdf`,
    answerImage: `${puzzleDir}birthday-answer-key.jpg`,
    answerPdf: `${puzzleDir}birthday-answer-key.pdf`,
  },
];

export const categories = ["All puzzles", "Nature", "Seasonal", "Celebrations"];
