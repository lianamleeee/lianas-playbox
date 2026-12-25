import { useEffect, useRef, useState } from "react";
import { GameViewer } from "./games/GameViewer";
import { PuzzleViewer } from "./puzzles/PuzzleViewer";
import { ActivityCollection, type PrintableActivity } from "./shared/ActivityCollection";
import { games } from "./games/games";
import { puzzles } from "./puzzles/puzzles";
import { Icon } from "./shared/Icon";
import { Playbox } from "./shared/Playbox";
import { Die, Pencil, Star } from "./shared/Toys";

const sections = [
  { label: "Puzzles", href: "#puzzles", icon: "puzzle" },
  { label: "Games", href: "#games", icon: "dice" },
] as const;

function Brand() {
  return (
    <a className="brand inline-flex items-center" href="#top">
      <svg className="drawing" viewBox="-3 -3 106 106" aria-hidden="true">
        <Star />
      </svg>
      Liana’s Playbox
    </a>
  );
}

function Header({ surprise }: { surprise: () => void }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      id="top"
      className="site-header wrap flex items-center justify-between"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        className="menu-toggle"
        aria-controls="menu"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} size={26} />
      </button>
      <nav
        id="menu"
        className={open ? "expanded" : ""}
        aria-label="Main navigation"
        onClick={() => setOpen(false)}
      >
        {sections.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a href="#about">What you’ll need</a>
      </nav>
      <button
        className="press surprise"
        onClick={() => {
          setOpen(false);
          surprise();
        }}
      >
        <Icon name="shuffle" size={21} /> Surprise me!
      </button>
    </header>
  );
}

function Intro({ surprise }: { surprise: () => void }) {
  return (
    <section className="hero wrap grid items-center" aria-labelledby="welcome">
      <div className="hero-copy">
        <h1 id="welcome" aria-label="Ready, set, play!">
          <svg viewBox="0 0 70 66" aria-hidden="true" className="rays">
            <path
              d="M60 33 52 6M42 44 16 20M32 60 6 58"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="8"
            />
          </svg>
          Ready, set,
          <span className="play-word" aria-hidden="true">
            {Array.from("play!", (letter) => (
              <span key={letter}>{letter}</span>
            ))}
          </span>
        </h1>
        <p>
          Hi, I’m Liana! I created all these puzzles and games for you to enjoy. Play on screen or
          print an activity to try on your own or with a friend!
        </p>
        <div className="hero-actions grid grid-cols-2">
          {sections.map(({ href, label, icon }) => (
            <a key={href} href={href} className="press primary-button">
              <Icon name={icon} size={24} /> Browse {label.toLowerCase()}{" "}
              <Icon name="arrow" size={21} />
            </a>
          ))}
        </div>
      </div>
      <button className="art-button" onClick={surprise} aria-label="Pick a surprise activity">
        <Playbox />
      </button>
    </section>
  );
}

function Supplies() {
  return (
    <section id="about" className="supplies wrap text-center" aria-labelledby="supplies-title">
      <h2 id="supplies-title">What you’ll need</h2>
      <p>
        Play Math Jeopardy on one shared screen. For printables, grab paper and a printer. You’ll
        also need scissors to cut out cards and game pieces.
      </p>
      <div className="supply-list grid gap-6 md:grid-cols-3">
        <div>
          <svg className="drawing" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <g transform="translate(81 11) rotate(39) scale(.4)">
              <Pencil />
            </g>
          </svg>
          <h3>Word searches</h3>
          <p>A pencil to circle each word you find.</p>
        </div>
        <div>
          <svg className="drawing" viewBox="-6 -6 112 112" aria-hidden="true">
            <Die />
          </svg>
          <h3>Numbers Play</h3>
          <p>A six-sided die, a pencil, an eraser and paper to keep score.</p>
        </div>
        <div>
          <svg className="drawing" viewBox="-6 -6 112 112" aria-hidden="true">
            <Star />
          </svg>
          <h3>Decorate the Christmas Tree</h3>
          <p>A flat surface for the board. Lay the decorations on the tree. No glue needed!</p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activity, setActivity] = useState<PrintableActivity | null>(null);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const navigate = () => {
      // Keep the collection height stable while scrolling past it to the supplies.
      if (window.location.hash !== "#about") setHash(window.location.hash);
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  function surprise() {
    const group = Math.random() < 0.5 ? puzzles : games;
    const pick = group[Math.floor(Math.random() * group.length)];
    if ("href" in pick) window.location.assign(pick.href);
    else setActivity(pick);
  }

  return (
    <main>
      <Header surprise={surprise} />
      <Intro surprise={surprise} />
      <ActivityCollection key={hash} hash={hash} onOpen={setActivity} />
      <Supplies />
      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <Brand />
          <span>© 2026 Liana’s Playbox</span>
        </div>
      </footer>
      {activity &&
        ("files" in activity ? (
          <GameViewer game={activity} onClose={() => setActivity(null)} />
        ) : (
          <PuzzleViewer puzzle={activity} onClose={() => setActivity(null)} />
        ))}
    </main>
  );
}
