import { Die, PartyBits, Spark, Star } from "./Toys";

function Smile({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g stroke="none">
        <ellipse cx="-27" cy="7" rx="7" ry="4" fill="#ff8c85" />
        <ellipse cx="27" cy="7" rx="7" ry="4" fill="#ff8c85" />
        <ellipse cx="-19" rx="3.6" ry="5" fill="currentColor" />
        <ellipse cx="19" rx="3.6" ry="5" fill="currentColor" />
      </g>
      <path strokeWidth="3" d="M-7 5Q0 15 7 5" />
    </g>
  );
}

function Flower({
  x,
  y,
  color,
  scale = 1,
}: {
  x: number;
  y: number;
  color: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        fill={color}
        d="M-22-42C-26-76 26-78 22-42C46-66 78-29 48-13C85-9 67 40 36 24C59 55 10 78 0 45C-10 78-59 55-36 24C-67 40-85-9-48-13C-78-29-46-66-22-42Z"
      />
      <circle r="33" fill="#ffcd40" />
      <Smile x={0} y={-2} scale={0.78} />
    </g>
  );
}

function Garden() {
  return (
    <>
      <path fill="#96d77a" d="M-12 170Q53 118 159 159T373 141V211H-12Z" />
      <path d="M155 120Q147 155 160 207M91 164L82 201M298 146L295 199" strokeWidth={6} />
      <path
        fill="#5ac47e"
        d="M153 181Q146 145 103 148Q105 178 153 181ZM153 169Q199 166 206 137Q172 132 153 169Z"
      />
      <Flower x={148} y={86} color="#ff91b2" scale={1.06} />
      <Flower x={66} y={160} color="white" scale={0.52} />
      <Flower x={295} y={144} color="#b39af9" scale={0.6} />
      <path
        d="M294 65C351 32 357 98 326 95C304 93 320 71 345 89"
        strokeWidth="2.3"
        strokeDasharray="5 6"
      />
      <g className="character">
        <g transform="translate(253 75) rotate(-13)">
          <path fill="white" d="M-5-11C-29-39-5-51 2-33L7-23C12-52 42-46 28-26L14-12Z" />
          <path fill="currentColor" d="M22-3L41 4L18 11Z" />
          <ellipse rx="31" ry="23" fill="#ffcf43" />
          <path fill="currentColor" d="M1-22Q-10-3-4 23L7 22Q1 4 13-21Z" />
          <circle cx="-20" cy="-3" r="3" fill="currentColor" stroke="none" />
          <path d="M-28 6Q-22 12-17 6M-22-17l-4-10M-14-21l-1-11" strokeWidth="2.5" />
        </g>
      </g>
      <Spark x={45} y={95} size={0.62} />
      <Spark x={218} y={124} size={0.5} color="white" />
    </>
  );
}

function Ocean() {
  return (
    <>
      <path fill="#68cedf" stroke="none" d="M0 46Q40 22 96 43T206 42T360 35V200H0Z" />
      <path fill="#6ab4e7" stroke="none" d="M0 135Q70 110 132 139T266 128T360 134V200H0Z" />
      <path
        fill="#5cd4a4"
        d="M28 202Q5 161 19 141T40 170Q39 103 56 110T57 173Q80 136 83 161Q84 170 63 204ZM289 203Q263 170 274 162T298 182Q280 122 299 125T312 174Q336 136 343 150T319 204Z"
      />
      <g fill="#c6f8ff" strokeWidth="2.4">
        <circle cx="88" cy="70" r="10" />
        <circle cx="99" cy="45" r="5" />
        <circle cx="253" cy="32" r="7" />
        <circle cx="312" cy="53" r="5" />
        <circle cx="288" cy="99" r="10" />
      </g>
      <g className="character">
        <path
          fill="#ff8bb4"
          d="M122 100C112 51 143 24 179 24C223 24 246 61 237 102Q231 129 255 119C285 106 272 162 230 145C254 177 211 194 198 150C201 195 153 195 158 151C144 194 102 177 126 143C82 162 72 105 101 119Q129 131 122 100Z"
        />
        <path d="M141 63Q147 44 171 39M135 77L135 78" stroke="#ffd8de" strokeWidth="7" />
        <Smile x={179} y={94} scale={1.48} />
      </g>
      <g transform="translate(246 47) rotate(12) scale(.44)">
        <Star happy={false} />
      </g>
      <path fill="#ffdc91" d="M-5 193Q92 167 180 193Q264 169 367 188V210H-5Z" />
    </>
  );
}

function Winter({ tree = false }: { tree?: boolean }) {
  return (
    <>
      {[
        [44, 44],
        [77, 79],
        [153, 45],
        [90, 119],
        [315, 35],
        [259, 49],
        [304, 120],
        [34, 136],
        [329, 82],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="white" stroke="none" />
      ))}
      <path fill="#fffbf4" d="M-5 169Q45 145 147 168Q287 140 369 163V210H-5Z" />
      {tree ? (
        <>
          <path fill="#a7735b" d="M170 144H194V184H170Z" />
          <g className="character">
            <path
              fill="#38c496"
              d="M180 32L135 86Q129 94 152 93L119 122Q111 131 140 127L104 159Q99 167 181 167T255 159L221 127Q252 131 243 121L208 93Q231 94 225 86Z"
            />
            <path
              d="M146 97Q179 117 219 103M132 133Q190 153 229 129"
              stroke="#ffe46b"
              strokeWidth="5"
            />
            <g transform="translate(153 5) scale(.55)">
              <Star />
            </g>
            {["#ff6576", "#a8a3ff", "#ff99cc", "#5cbdff", "#ff6576", "#ffbc3d", "#ff99cc"].map(
              (color, i) => (
                <circle
                  key={color + i}
                  cx={[165, 198, 172, 133, 208, 163, 233][i]}
                  cy={[79, 90, 119, 151, 116, 150, 153][i]}
                  r={7.3}
                  fill={color}
                  strokeWidth="2.3"
                />
              ),
            )}
          </g>
          <Spark x={251} y={78} size={0.63} />
          <Spark x={121} y={52} color="#fff" size={0.6} />

          <g transform="translate(75 118) rotate(-17)">
            <rect x="-8" y="-42" width="16" height="18" rx="4" fill="#ffdf66" />
            <circle r="31" fill="#ff6e8d" />
            <path d="M-17-8Q-14-17-4-19" stroke="white" strokeWidth="6" />
          </g>
          <g transform="translate(283 130) rotate(13)">
            <rect x="-6" y="-31" width="12" height="14" fill="#ffdf66" />
            <circle r="24" fill="#ab8de8" />
            <path d="M-13-5Q-10-13-5-14" stroke="white" strokeWidth="5" />
          </g>
        </>
      ) : (
        <>
          <g className="character">
            <path
              d="M148 139L83 99M90 104L85 87M101 110L81 114M201 141L263 95M247 107L246 90M252 103L269 105"
              strokeWidth="5"
            />
            <ellipse cx="171" cy="144" rx="57" ry="44" fill="#fffdfa" />
            <path
              d="M124 141Q124 179 183 177Q219 174 225 146Q223 183 173 186Q115 185 116 144Z"
              fill="#dfedf9"
              stroke="none"
            />
            <circle cx="171" cy="83" r="48" fill="#fffdfa" />
            <path fill="#ff6a86" d="M130 59Q130 10 188 20Q224 25 235 49Q218 39 207 46L211 61Z" />
            <path
              fill="#ff91af"
              d="M124 59Q119 43 141 42L200 38Q219 37 217 57Q216 64 208 64L136 69Q124 70 124 59Z"
            />
            <circle cx="234" cy="51" r="13" fill="white" />
            <path fill="#e9466c" d="M197 122Q221 129 245 113L251 132Q220 151 192 137Z" />
            <path fill="#ff6a86" d="M196 118Q220 120 226 151L204 158Q201 142 189 139Z" />
            <path
              fill="#ff91af"
              d="M130 115Q167 128 207 115Q221 111 218 131Q218 142 171 142T122 129Q121 115 130 115Z"
            />
            <Smile x={169} y={89} scale={1.28} />
            <circle cx="171" cy="155" r="4" fill="currentColor" />
            <circle cx="171" cy="172" r="4" fill="currentColor" />
          </g>
          <g transform="translate(35 110) rotate(-10) scale(.48)">
            <Star happy={false} />
          </g>
          <Spark x={75} y={62} size={0.67} />
          <Spark x={283} y={72} size={0.8} />
          <g transform="translate(276 149)">
            <rect x="-26" y="-17" width="52" height="45" rx="4" fill="#ff7087" />
            <path fill="#ffdc55" d="M-6-17H6V28H-6ZM0-17C-44-23-18-56 0-17C15-56 45-23 0-17Z" />
          </g>
        </>
      )}
    </>
  );
}

function Birthday() {
  return (
    <>
      <PartyBits />
      {[-1, 1].map((dir) => (
        <g
          key={dir}
          transform={`translate(${180 + dir * 100} ${dir === 1 ? 59 : 90}) rotate(${dir * 14})`}
        >
          <path strokeWidth="2" d="M0 39Q-12 67 1 83T-4 149" />
          <path
            fill={dir === 1 ? "#aa91f4" : "#64dce6"}
            d="M-4 32C-44 9-37-39 0-39S42 11 4 32L8 41H-8Z"
          />
          <path stroke="white" strokeWidth="6" d="M-20-7Q-18-20-10-24" />
        </g>
      ))}
      <g className="character">
        <ellipse cx="180" cy="174" rx="100" ry="15" fill="white" />
        <rect x="110" y="91" width="140" height="81" rx="16" fill="#ffcf56" />
        <path fill="#ff80a4" d="M110 120H250V157H110Z" />
        <rect x="110" y="91" width="140" height="81" rx="16" />
        <path
          fill="#fff9f0"
          d="M106 106C98 68 119 76 133 71C148 45 166 70 182 63C203 52 206 74 224 71C253 68 267 107 246 113C223 120 231 99 214 105C199 124 181 120 173 107C159 96 145 124 130 109Q113 118 106 106Z"
        />
        <path d="M130 90l8-4M162 89l4 6M189 84l9 3M226 92l4-5" stroke="#ee6380" strokeWidth="5" />
        <rect x="172" y="36" width="16" height="34" fill="#9c8cf5" rx="3" />
        <path fill="#ffcb4d" d="M179 35Q157 31 180 8Q199 34 179 35Z" />
        <Smile x={180} y={133} scale={1.22} />
      </g>
    </>
  );
}

function Numbers() {
  return (
    <>
      <PartyBits />
      <g className="character">
        {["#ffbd6c", "#a496ff", "#6ee8c3"].map((color, i) => (
          <g
            key={color}
            transform={`translate(${[108, 248, 179][i]} ${[113, 112, 94][i]}) rotate(${[-21, 20, -4][i]})`}
          >
            <rect x="-43" y="-61" width="86" height="122" rx="12" fill={color} />
            <path d="M-34-34V-44Q-34-52-27-52H-15" stroke="#fff" strokeWidth="4" />
            <text
              x="0"
              y="18"
              textAnchor="middle"
              fontSize="67"
              fontFamily="Fredoka, sans-serif"
              fontWeight="700"
              fill="currentColor"
              stroke="none"
            >
              {[2, 5, 8][i]}
            </text>
            <Smile x={0} y={35} scale={0.52} />
          </g>
        ))}
      </g>
      <g transform="translate(235 138) rotate(-9) scale(.58)">
        <Die />
      </g>
      <path d="M30 96h21m-10-11v22M310 106h18M310 118h18" stroke="currentColor" strokeWidth={5} />
    </>
  );
}

function Jeopardy() {
  return (
    <>
      <Spark x={41} y={50} color="#fff6ad" />
      <Spark x={320} y={143} size={0.8} color="#ff91ad" />
      <Spark x={70} y={155} size={0.6} color="white" />
      <path strokeWidth="5" d="M303 33v20m-10-10h20M34 101l13 13m0-13-13 13" />
      <g className="character">
        <path fill="#8393dc" d="M161 141h38l5 32h-48Z" />
        <rect x="136" y="169" width="88" height="12" rx="6" fill="#fffaf0" />
        <rect x="82" y="22" width="196" height="130" rx="18" fill="#fffaf0" />
        <rect x="92" y="32" width="176" height="99" rx="10" fill="#323079" />
        <circle cx="180" cy="141" r="4" fill="#6ee8c3" strokeWidth="2" />
        {[100, 200, 300, 400].map((points, i) => (
          <g
            key={points}
            transform={`translate(${100 + (i % 2) * 83} ${40 + Math.floor(i / 2) * 45})`}
          >
            <rect width="77" height="38" rx="6" fill="#4c5ccd" strokeWidth="2.5" />
            <text
              x="38"
              y="28"
              textAnchor="middle"
              fontSize="26"
              fontWeight="900"
              fill="#ffe071"
              stroke="none"
            >
              {points}
            </text>
          </g>
        ))}
        <g transform="translate(246 87) rotate(14) scale(.81)">
          <Star />
        </g>
      </g>
    </>
  );
}

const covers = {
  garden: Garden,
  sea: Ocean,
  winter: Winter,
  birthday: Birthday,
  numbers: Numbers,
  jeopardy: Jeopardy,
  tree: () => <Winter tree />,
};
export type CoverName = keyof typeof covers;

export function Cover({ name }: { name: CoverName }) {
  const Scene = covers[name];
  return (
    <svg
      className="drawing cover"
      viewBox="0 0 360 200"
      fill="none"
      strokeWidth="3"
      aria-hidden="true"
    >
      <Scene />
    </svg>
  );
}
