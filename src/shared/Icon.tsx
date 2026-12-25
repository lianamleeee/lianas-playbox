export function Icon({
  name,
  size = 20,
}: {
  name:
    | "search"
    | "arrow"
    | "close"
    | "print"
    | "screen"
    | "puzzle"
    | "dice"
    | "shuffle"
    | "external"
    | "menu";
  size?: number;
}) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.2 4.2" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    screen: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2.5" />
        <path d="M12 17v4m-4 0h8" />
      </>
    ),
    print: (
      <>
        <path d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
        <path d="M7 14h10v7H7z" />
      </>
    ),
    puzzle: (
      <path d="M9 5H5a1 1 0 0 0-1 1v4c3.7-2.2 5 5 0 4v5a1 1 0 0 0 1 1h5c-1.5-5 5-5 4 0h4a1 1 0 0 0 1-1v-5c5 1.5 5-5 0-4V6a1 1 0 0 0-1-1h-4c1.5-5-6-5-5 0Z" />
    ),
    dice: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path strokeWidth="3" d="M8 8h.01M12 12h.01M16 16h.01" />
      </>
    ),
    shuffle: (
      <path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4.4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3" />
    ),
    external: (
      <path d="M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5" />
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
