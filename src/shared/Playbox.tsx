import { Die, Heart, Pencil, Spark, Star } from "./Toys";

function PuzzlePiece() {
  return (
    <g transform="translate(276 117) rotate(-12)">
      <path
        fill="#49d6c1"
        d="M0 15Q0 0 14 0H43C57 0 41-17 45-29C50-51 89-51 94-28C97-14 79 0 94 0H122Q136 0 136 14V44C136 58 151 41 167 47C188 55 184 89 165 93C150 97 136 80 136 94V138H0V94C0 79 19 99 32 92C53 81 46 49 28 46C14 44 0 58 0 43Z"
      />
      <path
        stroke="none"
        fill="#1fb4ab"
        d="M126 13Q124 5 113 3H123Q134 3 134 15V46Q134 61 149 51Q176 40 178 71Q171 52 150 64Q127 78 126 55ZM126 82Q129 73 144 82Q171 94 178 67Q177 100 149 88Q135 80 134 95V130H126Z"
      />
      <path
        fill="none"
        stroke="#b0fff0"
        strokeWidth="6"
        d="M12 33V18Q12 11 20 11H36M57-25Q59-33 68-33"
      />
      <g fill="currentColor" stroke="none">
        <ellipse cx="63" cy="52" rx="5" ry="8" />
        <ellipse cx="110" cy="52" rx="5" ry="8" />
        <ellipse cx="52" cy="65" rx="8" ry="5" fill="#ff939a" />
        <ellipse cx="121" cy="65" rx="8" ry="5" fill="#ff939a" />
      </g>
      <path fill="none" d="M79 61Q86 72 94 61" />
    </g>
  );
}

function Cards() {
  return (
    <g transform="translate(425 104) rotate(17)">
      <rect width="116" height="164" rx="13" fill="#af95ff" />
      <rect
        x="11"
        y="11"
        width="94"
        height="142"
        rx="7"
        fill="none"
        stroke="#ecdeff"
        strokeWidth="3.5"
      />
      <g transform="translate(44 17) rotate(12)">
        <rect width="116" height="164" rx="14" fill="#fffdf6" />
        <g transform="translate(58 79) scale(.97)">
          <Heart />
        </g>
        <g transform="translate(21 23) scale(.28)" strokeWidth="9">
          <Heart />
        </g>
        <g transform="translate(95 141) scale(-.28)" strokeWidth="9">
          <Heart />
        </g>
        <path fill="none" stroke="#ffc7d5" d="M33 69Q34 60 42 59" />
      </g>
    </g>
  );
}

function Box() {
  return (
    <g>
      {/* Right side, front and overhanging lip */}
      <path fill="#ff922b" d="M414 311L525 267L500 417Q498 429 485 436L412 471Z" />
      <path stroke="none" fill="#e06a28" d="M426 329L520 283L518 305L425 351Z" />
      <path fill="#ffd341" d="M141 286L432 308L419 454Q418 474 398 472L181 454Q163 452 161 435Z" />
      <path
        fill="#ffad29"
        stroke="none"
        d="M146 302L428 323L426 345L150 324ZM161 413Q168 440 195 441L392 458Q410 460 417 443L416 455Q414 471 399 469L182 451Q166 450 164 434Z"
      />
      <path
        fill="#ffae2e"
        d="M427 284L521 239Q536 232 534 248L531 272Q530 279 523 282L436 326Q424 333 416 325Z"
      />
      <path
        fill="#ffdb4c"
        d="M131 261L429 281Q440 282 439 292L437 319Q436 330 425 329L134 306Q124 305 123 296L120 273Q119 261 131 261Z"
      />
      <path
        fill="none"
        stroke="#fffaaf"
        strokeWidth="6"
        d="M133 282L132 277Q132 272 138 272L174 275M187 276L200 277M166 336L171 370M173 382L174 387"
      />
      <path fill="none" stroke="#ffd06e" strokeWidth="5" d="M449 297L510 266" />
      <g transform="translate(470 375) skewY(-23) scale(.73 .84) rotate(5)">
        <path
          fill="#fff9e5"
          d="M-36-27Q-36-37-23-37H21Q34-37 34-24V23Q34 36 21 36H-24Q-36 36-36 25Z"
          strokeWidth="4"
        />
        <g transform="scale(.63)">
          <Heart />
        </g>
      </g>
      <g transform="translate(290 383) rotate(5)">
        <g stroke="none">
          <ellipse cx="-81" cy="10" rx="19" ry="11" fill="#ff8d75" />
          <ellipse cx="81" cy="10" rx="19" ry="11" fill="#ff8d75" />
          {[-61, 61].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="-6" rx="11" ry="16" fill="currentColor" />
              <circle cx={x - 3} cy="-12" r="3.5" fill="white" />
            </g>
          ))}
        </g>
        <path fill="#35213a" d="M-28 0Q-1 6 28 0C29 52-29 52-28 0Z" />
        <path fill="#ff758f" d="M-20 25Q-5 7 20 23Q3 51-20 25Z" strokeWidth="3" />
      </g>
    </g>
  );
}

export function Playbox() {
  return (
    <svg
      className="drawing playbox"
      viewBox="0 0 640 520"
      aria-hidden="true"
      fill="none"
      strokeWidth="5"
    >
      <path
        stroke="none"
        fill="#c6eeff"
        d="M76 332C14 197 140 105 230 91C334 74 455 36 527 145C587 235 609 348 521 422C436 493 177 509 76 332Z"
      />
      <ellipse cx="323" cy="465" rx="213" ry="21" stroke="none" fill="#e9d9be" />
      <path
        d="M27 233C-1 291 42 339 77 322C111 305 76 267 62 306S77 388 114 391M526 97C568 33 625 82 588 102Q553 115 573 70C586 41 610 44 625 48"
        strokeDasharray="8 10"
        strokeWidth="3.4"
      />
      <Spark x={102} y={97} size={1.1} />
      <Spark x={401} y={54} size={1.1} color="#ff8fb6" />
      <Spark x={587} y={283} size={1.15} />
      <Spark x={85} y={431} size={1.1} color="#af90ff" />
      <Spark x={550} y={433} size={0.8} color="#44d7bd" />
      <g strokeWidth="6">
        <path
          stroke="#ff6b83"
          d="M143 63L133 47M161 55L158 33M126 80L108 72M531 324l14-5M531 342l24 7"
        />
        <path stroke="#8964d7" d="M284 66L279 44M300 65L307 48M118 370L100 360M116 383L91 386" />
        <path stroke="#14b5a5" d="M508 64q-15-18-29-2t-26-2M605 178l12-9M603 196l15 5" />
      </g>
      <path fill="#f4759a" d="M581 151l12-22 11 4-8 24Z" strokeWidth="3" />
      <path fill="#ffc834" d="M184 485l20 5-1 11-24-8Z" strokeWidth="3" />
      <path fill="#ff92ad" d="M119 472l7-16 12 6-6 18Z" strokeWidth="3" />
      <path fill="#ab8af1" d="M41 106L24 93l7-10 20 13Z" strokeWidth="3" />
      <path fill="#ffae35" d="M121 265L219 214L530 237L435 287Z" />
      <path fill="#ac512d" d="M151 266L226 228L501 247L426 287Z" />
      <g className="toy-lift">
        <g transform="translate(143 126) rotate(-32) scale(.98)">
          <Pencil />
        </g>
        <Cards />
        <PuzzlePiece />
      </g>
      <g transform="translate(172 30) rotate(11 48 48) scale(.98)" className="star-pop">
        <Star />
      </g>
      <g transform="translate(22 170) rotate(-20) scale(.96)">
        <Die />
      </g>
      <g transform="translate(180 211) rotate(-13)">
        <rect width="97" height="96" rx="12" fill="#ff819f" />
        <rect x="10" y="10" width="77" height="76" rx="6" fill="#ffb8cf" strokeWidth="3" />
        <path d="M26 67L43 31Q48 22 54 31L70 67M34 54H61" strokeWidth="11" />
      </g>
      <g transform="translate(328 246) rotate(-9)">
        <circle r="42" fill="#aa8af4" />
        <path d="M-30-8Q-24-29-7-30" stroke="white" strokeWidth="5" />
      </g>
      <Box />
      <g transform="translate(544 357) rotate(18) scale(.62)" strokeWidth="6">
        <Heart />
      </g>
      <path stroke="#ff7293" strokeWidth="6" d="M564 224l18-6M567 238l14 4" />
    </svg>
  );
}
