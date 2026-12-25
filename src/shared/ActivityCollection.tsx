import { useState } from "react";
import { games, type Game, type PrintableGame } from "../games/games";
import { categories, puzzles, type Puzzle } from "../puzzles/puzzles";
import { Icon } from "./Icon";
import { Cover } from "./Covers";

type Activity = Game | Puzzle;
export type PrintableActivity = PrintableGame | Puzzle;

// Alternate the two kinds of activity, keeping new catalog entries discoverable.
const all: Activity[] = [];
for (let i = 0; i < Math.max(puzzles.length, games.length); i++) {
  if (puzzles[i]) all.push(puzzles[i]);
  if (games[i]) all.push(games[i]);
}

const collections = [
  { hash: "#activities", label: "All", entries: all },
  { hash: "#puzzles", label: "Puzzles", entries: puzzles },
  { hash: "#games", label: "Games", entries: games },
];

function ActivityCard({
  item,
  onOpen,
}: {
  item: Activity;
  onOpen: (item: PrintableActivity) => void;
}) {
  const game = "kind" in item;
  const action = game ? "Explore game" : "See puzzle";
  return (
    <article className="activity-card">
      <div className="card-art" style={{ backgroundColor: item.color }}>
        <Cover name={item.cover} />
      </div>
      <div className="card-info flex flex-1 flex-col">
        <div className="card-type flex items-center gap-2">
          <Icon name={"href" in item ? "screen" : game ? "dice" : "puzzle"} size={18} />
          {game ? item.kind : "Word search"}
        </div>
        <h3>{item.title}</h3>
        <p>{item.invitation}</p>
        <div className="card-bottom flex items-center justify-between gap-2">
          <span>{game ? item.details[0] : item.wordCount + " words"}</span>
          {"href" in item ? (
            <a
              className="press card-action"
              href={item.href}
              aria-label={`Play now – ${item.title}`}
            >
              Play now <Icon name="arrow" size={18} />
            </a>
          ) : (
            <button
              className="press card-action"
              onClick={() => onOpen(item)}
              aria-label={`${action} – ${item.title}`}
            >
              {action} <Icon name="arrow" size={18} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ActivityCollection({
  hash,
  onOpen,
}: {
  hash: string;
  onOpen: (item: PrintableActivity) => void;
}) {
  const selected = collections.find((group) => group.hash === hash) ?? collections[0];
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState("");

  function reset() {
    setQuery("");
    setCategory(categories[0]);
  }

  const visible = selected.entries.filter((item) => {
    const labels =
      "kind" in item
        ? ["game", item.kind, ...item.details, "href" in item ? "online" : "printable"]
        : ["puzzle", "word search", item.eyebrow, item.category];
    if (selected.hash === "#puzzles" && category !== categories[0] && !labels.includes(category))
      return false;
    return [item.title, item.description, item.invitation, ...labels]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  });

  return (
    <section className="collection relative" id="activities" aria-labelledby="activities-title">
      <div id="puzzles" className="absolute top-0" />
      <div id="games" className="absolute top-0" />
      <div className="wrap">
        <div className="collection-tools flex flex-wrap items-center">
          <h2 id="activities-title">Pick an activity</h2>
          <div className="filters flex items-center" role="group" aria-label="Activity type">
            {collections.map((group) => (
              <a
                key={group.hash}
                href={group.hash}
                onClick={reset}
                aria-current={selected === group ? "true" : undefined}
              >
                {group.label}
              </a>
            ))}
          </div>
          <div className="find flex items-center gap-3">
            {selected.hash === "#puzzles" && (
              <select
                value={category}
                aria-label="Puzzle theme"
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((name, i) => (
                  <option key={name} value={name}>
                    {i === 0 ? "All themes" : name}
                  </option>
                ))}
              </select>
            )}
            <label className="search flex items-center gap-2">
              <Icon name="search" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search activities by title or theme"
                placeholder="Search activities"
              />
            </label>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">
          {visible.length} activities found
        </p>
        <div className="card-grid grid" data-collection={selected.hash.slice(1)}>
          {visible.map((item) => (
            <ActivityCard item={item} onOpen={onOpen} key={item.id} />
          ))}
        </div>
        {!visible.length && (
          <div className="empty text-center">
            <h3>No matches yet</h3>
            <button className="press" onClick={reset}>
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
