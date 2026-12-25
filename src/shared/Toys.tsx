// Small outline drawings shared by the playbox, activity covers and supply list.
export function Spark({
  x,
  y,
  size = 1,
  color = "#ffcd33",
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      fill={color}
      strokeWidth={3}
      d="M0-20Q2-4 16 0Q3 3 0 20Q-3 4-16 0Q-3-4 0-20Z"
    />
  );
}

export function Star({ happy = true }: { happy?: boolean }) {
  return (
    <g strokeWidth={5}>
      <path
        fill="#ffcf36"
        d="M38 14Q49-10 62 14L71 30L88 33Q108 36 93 53L80 66L82 83Q85 104 65 94L50 86L32 94Q13 103 17 81L20 65L7 52Q-7 35 14 32L31 29Z"
      />
      <path
        fill="#ffad26"
        stroke="none"
        d="M79 76Q77 88 65 84L50 78L30 88Q22 90 20 81Q15 100 31 92L50 83L66 91Q84 101 79 76Z"
      />
      <path fill="none" stroke="#fff4ae" strokeWidth={5} d="M42 21L46 14M17 40L24 39" />
      {happy && (
        <>
          <g stroke="none" fill="currentColor">
            <ellipse cx="34" cy="51" rx="4" ry="6" />
            <ellipse cx="66" cy="51" rx="4" ry="6" />
            <ellipse cx="26" cy="61" rx="6" ry="4" fill="#ff8c69" />
            <ellipse cx="74" cy="61" rx="6" ry="4" fill="#ff8c69" />
          </g>
          <path fill="none" d="M43 58Q50 68 57 58" />
        </>
      )}
    </g>
  );
}

export function Die() {
  return (
    <g strokeWidth={4}>
      <path
        fill="#becaff"
        d="M5 24Q3 18 11 15L46 3Q51 1 57 4L91 18Q97 20 96 28L94 72Q93 78 87 81L54 96Q50 98 45 96L9 79Q5 77 5 71Z"
      />
      <path
        fill="white"
        d="M8 17L46 3Q51 1 57 4L92 18Q98 21 89 26L55 40Q50 42 44 40L10 25Q2 21 8 17Z"
      />
      <path fill="#f1f4ff" d="M5 24L44 40Q50 42 50 49V96L10 80Q5 78 5 71Z" />
      <path fill="none" stroke="white" strokeWidth={3} d="M10 35L10 54" />
      <g fill="currentColor" stroke="none">
        <ellipse cx="51" cy="21" rx="9" ry="5" />
        <ellipse cx="17" cy="42" rx="5" ry="6.5" />
        <ellipse cx="38" cy="76" rx="5" ry="6.5" />
        <ellipse cx="27" cy="59" rx="5" ry="6.5" />
        <ellipse cx="62" cy="52" rx="5" ry="6.5" />
        <ellipse cx="82" cy="43" rx="5" ry="6.5" />
        <ellipse cx="62" cy="76" rx="5" ry="6.5" />
        <ellipse cx="82" cy="67" rx="5" ry="6.5" />
      </g>
    </g>
  );
}

export function Pencil() {
  return (
    <g strokeWidth={4.5}>
      <path fill="#ffcb31" d="M-25 35H25V194L0 247L-25 194Z" />
      <path fill="#ff9138" stroke="none" d="M10 45H23V194H10Z" />
      <path fill="none" strokeWidth={3} d="M10 54V190M-10 54V190" />
      <path fill="#ff92ad" d="M-25 41V15Q-25 1-11 1H10Q25 1 25 15V40Z" />
      <path fill="#adcef5" d="M-25 29H25V54H-25Z" />
      <path fill="none" stroke="white" d="M-15 18Q-15 10-8 10M-17 38H-9M-17 68V110M-17 121V128" />
      <path fill="#ffddb4" d="M-25 194Q-18 180-10 194Q0 179 10 194Q17 181 25 194L0 247Z" />
      <path fill="currentColor" d="M-9 228L9 228L0 247Z" />
    </g>
  );
}

export function Heart() {
  return (
    <path
      fill="#ff6689"
      d="M0 33C-5 29-38 6-35-14C-33-33-11-38 0-20C11-38 33-33 35-14C39 4 10 26 0 33Z"
    />
  );
}

export function PartyBits() {
  return (
    <g fill="none" strokeWidth={3.5}>
      <path stroke="#f25b79" d="M40 76l-6-12M51 70l1-10M322 150l10-9" />
      <path stroke="#7554ca" d="M67 160q-15-10-21 1t-19-1M300 36l4 10" />
      <Spark x={89} y={40} size={0.64} />
      <Spark x={304} y={86} size={0.67} color="#fff" />
      <circle cx={61} cy={117} r={4} fill="#ff94b1" strokeWidth={2.5} />
      <circle cx={266} cy={168} r={4} fill="#ffce38" strokeWidth={2.5} />
    </g>
  );
}
