import { useState } from "react";
import { ActivityDialog } from "../shared/ActivityDialog";
import { Icon } from "../shared/Icon";
import type { Puzzle } from "./puzzles";

export function PuzzleViewer({ puzzle, onClose }: { puzzle: Puzzle; onClose: () => void }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const activeImage = showAnswer && puzzle.answerImage ? puzzle.answerImage : puzzle.image;
  const activePdf = showAnswer && puzzle.answerPdf ? puzzle.answerPdf : puzzle.pdf;
  const sheetName = `${puzzle.title} ${showAnswer ? "answer key" : "word search"}`;

  return (
    <ActivityDialog title={puzzle.title} onClose={onClose}>
      <section className="viewer-intro" style={{ backgroundColor: puzzle.color }}>
        <p className="card-type">{puzzle.eyebrow} word search</p>
        <h2>{puzzle.title}</h2>
        <p>
          {showAnswer
            ? "Check the words you circled against the answers on this sheet."
            : puzzle.description}
        </p>
        <p className="viewer-stats">{puzzle.wordCount} words • US Letter</p>
        <button className="press print-button" onClick={() => window.print()}>
          <Icon name="print" /> {showAnswer ? "Print answer key" : "Print puzzle"}
        </button>
        <p className="save-hint">To save a copy, choose “Save as PDF” in the print window.</p>
        {puzzle.answerImage && puzzle.answerPdf && (
          <button className="answer-toggle" onClick={() => setShowAnswer(!showAnswer)}>
            {showAnswer ? "Back to puzzle" : "Show answer key"} <Icon name="arrow" size={19} />
          </button>
        )}
      </section>
      <section className="puzzle-sheet">
        <a
          className="block"
          href={activePdf}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${sheetName} PDF in a new tab`}
          title="Open PDF in a new tab"
        >
          <img className="full-puzzle" src={activeImage} alt={sheetName} />
        </a>
      </section>
    </ActivityDialog>
  );
}
