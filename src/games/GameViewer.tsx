import { ActivityDialog } from "../shared/ActivityDialog";
import { Icon } from "../shared/Icon";
import { gameFocus } from "../shared/styles";
import type { PrintableGame } from "./games";

const gameDir = `${import.meta.env.BASE_URL}games/`;

export function GameViewer({ game, onClose }: { game: PrintableGame; onClose: () => void }) {
  return (
    <ActivityDialog title={game.title} onClose={onClose}>
      <section className="viewer-intro" style={{ backgroundColor: game.color }}>
        <p className="card-type">{game.kind}</p>
        <h2>{game.title}</h2>
        <p>{game.description}</p>
        <p className="viewer-stats">{game.details.join(" • ")}</p>
        <img
          className="game-preview"
          src={`${gameDir}${game.preview}`}
          alt={game.previewLabel}
          width={603}
          height={780}
        />
      </section>
      <section className="downloads">
        <h3>Rules &amp; printouts</h3>
        <p>Start with the rules, then print the pieces. Each PDF opens in a new tab.</p>
        <ul className="grid gap-3">
          {game.files.map(({ name, file, pages, sizeMb }) => (
            <li key={file}>
              <a
                href={`${gameDir}${file}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}, ${pages} ${pages === 1 ? "page" : "pages"}, PDF${sizeMb ? ", " + sizeMb + " MB" : ""} (opens in a new tab)`}
                className={`flex items-center justify-between gap-3 ${gameFocus}`}
              >
                <span>{name}</span>
                <small className="ml-auto">
                  {pages} {pages === 1 ? "page" : "pages"}
                  {sizeMb && " · " + sizeMb + " MB"}
                </small>
                <Icon name="external" size={19} />
              </a>
            </li>
          ))}
        </ul>
        {game.note && <p className="print-note">{game.note}</p>}
      </section>
    </ActivityDialog>
  );
}
