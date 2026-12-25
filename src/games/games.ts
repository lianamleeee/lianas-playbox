import type { CoverName } from "../shared/Covers";

type GameFile = { name: string; file: string; pages: number; sizeMb?: number };

export type Game = {
  id: string;
  title: string;
  kind: string;
  details: string[];
  description: string;
  color: string;
  cover: CoverName;
  invitation: string;
  preview: string;
  previewLabel: string;
  files: GameFile[];
  note?: string;
};

export const games: Game[] = [
  {
    id: "numbers-play",
    title: "Numbers Play",
    kind: "Math card game",
    details: ["2–8 players", "Ages 7+"],
    description:
      "Play up to four cards to make an equation like 2 + 5 = 3 + 4. Or save matching numbers to score a bonus.",
    color: "#e4dcff",
    cover: "numbers",
    invitation: "Can you make both sides add up?",
    preview: "numbers-play-preview.jpg",
    previewLabel: "Rulebook preview",
    files: [
      { name: "Game rules", file: "numbers-play-rules.pdf", pages: 3 },
      { name: "Playing cards", file: "numbers-play-cards.pdf", pages: 6, sizeMb: 28 },
    ],
    note: "Print the cards on one side of each sheet. For US Letter paper, choose “Fit to page” in your print settings.",
  },
  {
    id: "christmas-tree",
    title: "Decorate the Christmas Tree",
    kind: "Festive board game",
    details: ["2–6 players", "One shared tree"],
    description:
      "Use your cards to hang decorations or knock a rival’s star off the tree. Complete secret missions for extra points!",
    color: "#d9f0c5",
    cover: "tree",
    invitation: "Whose star will stay on top?",
    preview: "christmas-tree-preview.jpg",
    previewLabel: "Game board preview",
    files: [
      { name: "Game rules", file: "christmas-tree-rules.pdf", pages: 5 },
      { name: "Game board", file: "christmas-tree-board.pdf", pages: 1 },
      { name: "Ornaments", file: "christmas-tree-ornaments.pdf", pages: 1 },
      { name: "Lights & stars", file: "christmas-tree-lights-and-stars.pdf", pages: 1 },
      { name: "Action cards", file: "christmas-tree-action-cards.pdf", pages: 24 },
      { name: "Secret mission cards", file: "christmas-tree-secret-missions.pdf", pages: 8 },
    ],
    note: "The action and mission cards have designs on the back. Print both decks double-sided, or print just the odd-numbered pages for the fronts.",
  },
];
