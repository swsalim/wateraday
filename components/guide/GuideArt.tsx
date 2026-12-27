import { useId } from 'react'

import { WaterGlasses } from './WaterGlasses'

function Citrus({ at, lime = false }: { at: string; lime?: boolean }) {
  const rind = lime ? '#83bf57' : '#ffac36'
  return (
    <g transform={at}>
      <circle cy="4" r="39" fill={rind} />
      <circle r="38" fill="#fff9df" stroke={rind} strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`rotate(${36 * i})`}>
          <path
            d="M-1-4 -9-28Q-10-34 0-33T9-28L1-4Z"
            fill={lime ? '#bfdf69' : '#ffbf45'}
            opacity={i % 2 ? 1 : 0.75}
          />
          <path d="M0-8 3-30M-2-15 -6-27" stroke="white" opacity=".5" />
        </g>
      ))}
    </g>
  )
}

function Leaf({ at }: { at: string }) {
  return (
    <g transform={at}>
      <path d="M0 0Q-6-43 58-39Q47 12 0 0" fill="#39b694" />
      <path d="M0 0Q12-20 58-39Q47 12 0 0" fill="#79d598" />
      <path
        d="M0 0Q12-20 51-36M16-15 19-29M26-22 42-21"
        fill="none"
        stroke="#c7f4ad"
        strokeWidth="2"
      />
    </g>
  )
}

type Paint = { glass: string; water: string; peach: string }

function Tumbler({
  at,
  paint,
  level = 42,
}: {
  at: string
  paint: Paint
  level?: number
}) {
  const radius = 54 - level / 10
  return (
    <g transform={at}>
      <ellipse cy="155" rx="49" ry="11" fill="#087d8c" opacity=".23" />
      <path
        d="M-60 0 -45 145C-44 166 44 166 45 145L60 0"
        fill={paint.glass}
        stroke="#80d3d6"
      />
      <path
        d={`M${-radius} ${level} -40 141C-40 157 40 157 40 141L${radius} ${level}`}
        fill={paint.water}
      />
      <ellipse cy="141" rx="40" ry="10" fill="#0baeb5" opacity=".32" />
      <ellipse cy={level} rx={radius} ry="9" fill="#8ce9e3" stroke="#dbfffb" />
      {[-54, -44, -34, -18, 0, 18, 34, 44, 54].map((x) => (
        <path
          key={x}
          d={`M${x} ${14 - (x * x) / 370}L${x * 0.74} ${151 - (x * x) / 300}`}
          stroke="white"
          opacity={x < 0 ? 0.58 : 0.34}
          strokeWidth={x === -34 ? 5 : 1.5}
        />
      ))}
      <ellipse rx="60" ry="13" fill={paint.glass} stroke="#88d0d5" />
      <path
        d="M-58 0C-58 16 58 16 58 0C58-16-58-16-58 0L-43 144C-42 163 42 163 43 144L58 0"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
      <path
        d="M-47 20l5 44m1 10 1 6M42 23l-2 19"
        stroke="white"
        strokeWidth="4"
      />
    </g>
  )
}

function Bootie({ at, paint }: { at: string; paint: Paint }) {
  return (
    <g transform={at}>
      <ellipse cy="3" rx="39" ry="8" fill="#087d8c" opacity=".22" />
      <path
        d="M-35-43H9V-31C50-34 52 2 28 4Q0 9-30 3Q-42 0-35-43"
        fill={paint.peach}
        stroke="#ee956a"
      />
      <rect
        x="-40"
        y="-56"
        width="53"
        height="23"
        rx="9"
        fill="#ffc695"
        stroke="#fff0cf"
        strokeWidth="3"
      />
      <path
        d="M-32-50v11m9-11v11m9-11v11m9-11v11m9-11v11M-31-6Q0 0 34-6"
        stroke="#fff1cb"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="8" cy="-29" r="10" fill="#fff6db" />
    </g>
  )
}

function Scene({ slug, paint }: { slug: string; paint: Paint }) {
  switch (slug) {
    case 'dehydration':
      return (
        <>
          <Tumbler
            at="translate(180 37) scale(1.09)"
            paint={paint}
            level={122}
          />
          <path
            d="M244 188Q274 104 322 161"
            stroke="#69b880"
            strokeWidth="5"
            fill="none"
          />
          <Leaf at="translate(302 144) rotate(99)" />
          <Leaf at="translate(265 151) rotate(-68) scale(.68)" />
          <Citrus at="translate(240 205) scale(1 .42)" />
        </>
      )
    case 'drinking-too-much-water':
      return (
        <>
          <Tumbler at="translate(123 64) scale(.78)" paint={paint} level={10} />
          <Tumbler at="translate(267 37)" paint={paint} level={12} />
          <Tumbler at="translate(186 78) scale(.94)" paint={paint} level={5} />
          <path
            d="M130 78Q142 87 165 87C149 92 163 132 151 133S152 89 141 100Q135 109 130 78M217 85Q238 81 242 78Q240 122 231 116T217 85"
            fill={paint.water}
          />
          <g fill="#42cfd0" stroke="white">
            <ellipse cx="151" cy="148" rx="5" ry="8" />
            <ellipse cx="231" cy="130" rx="4" ry="6" />
          </g>
        </>
      )
    case 'water-intake-for-kids':
      return (
        <>
          <path
            d="M207 111 231 31 269 21"
            stroke="#ff9f69"
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M204 106 229 28 267 18"
            stroke="#ffdeb1"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M140 89C55 68 103 183 145 166M260 89C345 68 297 183 255 166"
            fill="none"
            stroke="#ffaf55"
            strokeWidth="17"
          />
          <Tumbler at="translate(200 65) scale(1.12 .94)" paint={paint} />
          <path
            d="M129 77V62C129 25 271 25 271 62V77C271 98 129 98 129 77"
            fill={paint.peach}
          />
          <ellipse cx="200" cy="56" rx="66" ry="16" fill="#ffdc87" />
          <path
            d="M134 68Q200 94 266 68"
            fill="none"
            stroke="#fff1bd"
            strokeWidth="4"
          />
          <Citrus at="translate(273 201) rotate(8) scale(.79 .6)" />
        </>
      )
    case 'water-intake-pregnancy':
      return (
        <>
          <Citrus at="translate(212 62)" />
          <Tumbler at="translate(152 42)" paint={paint} />
          <Bootie at="translate(278 186) rotate(-7) scale(1.1)" paint={paint} />
          <Bootie at="translate(228 221) rotate(6) scale(1.18)" paint={paint} />
        </>
      )
    case 'water-intake-with-creatine':
      return (
        <>
          <Tumbler
            at="translate(173 64) scale(1.18 .97)"
            paint={paint}
            level={62}
          />
          <path d="M104 57 130 29H205L236 57Z" fill="#289eaa" />
          <rect x="99" y="51" width="148" height="29" rx="11" fill="#117786" />
          <rect x="129" y="17" width="53" height="21" rx="8" fill="#ffb54d" />
          <path
            d="M116 59v13m9-13v13m9-13v13m9-13v13m9-13v13"
            stroke="white"
            strokeWidth="3"
            opacity=".48"
          />
          <g transform="translate(251 184) rotate(-6)">
            <path d="M20 0 93-27" stroke="#f79d45" strokeWidth="15" />
            <path d="M-40 0 -34 32Q0 45 34 32L40 0Z" fill={paint.peach} />
            <ellipse
              rx="40"
              ry="10"
              fill="#ffd274"
              stroke="#fff1bb"
              strokeWidth="3"
            />
            <path
              d="M-35 0Q0-44 35 0Q0 13-35 0"
              fill="#fffef5"
              stroke="#cde5dc"
            />
          </g>
        </>
      )
    case 'water-intake-for-weight-loss':
      return (
        <>
          <Tumbler at="translate(157 40)" paint={paint} />
          <path
            d="M255 135Q252 105 236 96"
            stroke="#956240"
            strokeWidth="7"
            fill="none"
          />
          <Leaf at="translate(254 119)" />
          <path
            d="M254 130C178 95 194 221 239 211Q254 205 268 211C312 223 332 94 254 130"
            fill={paint.peach}
            stroke="#ff925f"
          />
          <path
            d="M216 159Q218 139 231 138"
            stroke="#ffe4b2"
            strokeWidth="7"
            fill="none"
          />
          <path
            d="M84 193Q167 242 302 204"
            stroke="#ffcb51"
            strokeWidth="22"
            fill="none"
          />
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={`M${93 + i * 14} ${188 + 5.9 * i - 0.38 * i * i}v${i % 3 ? 6 : 12}`}
              stroke="#af7121"
              strokeWidth="2"
            />
          ))}
        </>
      )
    case 'does-coffee-tea-count-as-water':
      return (
        <>
          <Tumbler at="translate(149 38)" paint={paint} />
          <path
            d="M293 136C359 108 345 192 288 186"
            fill="none"
            stroke="#f99563"
            strokeWidth="16"
          />
          <ellipse
            cx="239"
            cy="207"
            rx="100"
            ry="20"
            fill="#fff0ce"
            stroke="#f5bd80"
            strokeWidth="3"
          />
          <path
            d="M170 120Q173 212 216 212H260Q304 212 306 120Z"
            fill={paint.peach}
          />
          <ellipse
            cx="238"
            cy="120"
            rx="66"
            ry="16"
            fill="#a55334"
            stroke="#fff3da"
            strokeWidth="6"
          />
          <ellipse
            cx="238"
            cy="122"
            rx="53"
            ry="10"
            fill="#713d2b"
            stroke="#dd9659"
            strokeWidth="3"
          />
          <path
            d="M224 90C199 69 240 60 219 35M251 86C232 69 267 60 252 46"
            fill="none"
            stroke="#8acfc8"
            strokeWidth="6"
            opacity=".6"
          />
          <path
            d="M259 121 278 135 274 164"
            fill="none"
            stroke="#fff8dd"
            strokeWidth="2"
          />
          <path d="M262 164 270 156H278L286 164V185H262Z" fill="#ffedaa" />
        </>
      )
    case 'gallon-of-water-a-day':
      return (
        <>
          <path
            d="M199 51H250Q280 51 280 89V132H248V92Q248 80 238 80H199Z"
            fill={paint.glass}
            stroke="#74cbd1"
            strokeWidth="3"
          />
          <path
            d="M145 37H205V60Q264 80 264 122V194C264 225 86 225 86 194V122Q86 80 145 60Z"
            fill={paint.glass}
            stroke="#70cdd0"
            strokeWidth="2"
          />
          <path d="M93 117H257V192C257 218 93 218 93 192Z" fill={paint.water} />
          <ellipse
            cx="175"
            cy="117"
            rx="82"
            ry="13"
            fill="#92eee5"
            stroke="white"
          />
          <path
            d="M97 144Q175 165 253 144M97 179Q175 200 253 179M150 71Q111 87 111 115V175"
            fill="none"
            stroke="white"
            strokeWidth="6"
            opacity=".66"
          />
          <rect x="139" y="18" width="72" height="31" rx="8" fill="#1597aa" />
          <path
            d="M150 25v16m10-16v16m10-16v16m10-16v16"
            stroke="#80dce1"
            strokeWidth="4"
          />
          <Tumbler at="translate(284 126) scale(.65)" paint={paint} />
        </>
      )
    case 'electrolyte-water-every-day':
      return (
        <>
          <Citrus at="translate(248 55)" lime />
          <Tumbler
            at="translate(196 46) scale(1.06)"
            paint={paint}
            level={32}
          />
          <g fill="#fff" fillOpacity=".47" stroke="white">
            {[0, 1, 2].map((column) => (
              <g
                key={column}
                transform={`translate(${171 + column * 24} ${177 - column * 8})`}
              >
                <circle r="4" />
                <circle cx="8" cy="-17" r="2" />
                <circle cx="-4" cy="-38" r="6" />
                <circle cx="6" cy="-53" r="3" />
                <circle cy="-70" r="4" />
              </g>
            ))}
          </g>
          <Citrus at="translate(134 194) rotate(-8) scale(1 .76)" />
          <Leaf at="translate(262 202) rotate(16)" />
          <Citrus at="translate(250 215) scale(.87 .34)" lime />
        </>
      )
    default:
      // Graduated measuring pitcher for water-intake-guidelines.
      return (
        <>
          <path
            d="M244 71C343 22 307 163 246 159"
            fill="none"
            stroke="#7fd6d6"
            strokeWidth="17"
          />
          <path
            d="M244 69C343 20 307 161 246 157"
            fill="none"
            stroke="white"
            strokeWidth="5"
            opacity=".75"
          />
          <path
            d="M80 44 129 32Q190 18 259 42L246 187C246 216 125 216 125 187L114 75Z"
            fill={paint.glass}
            stroke="#75cdd2"
            strokeWidth="2"
          />
          <path
            d="M122 95H249L239 185C239 205 132 205 132 185Z"
            fill={paint.water}
          />
          <ellipse
            cx="185"
            cy="95"
            rx="63"
            ry="11"
            fill="#9af1e7"
            stroke="white"
          />
          <path
            d="M83 44Q186 72 257 42M137 65 146 176"
            fill="none"
            stroke="white"
            strokeWidth="5"
            opacity=".8"
          />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={`M220 ${67 + i * 15}h${i % 2 ? -17 : -35}`}
              stroke="#178a98"
              strokeWidth="4"
            />
          ))}
          <Citrus at="translate(261 201) rotate(9) scale(1 .59)" />
        </>
      )
  }
}

export function GuideArt({ slug }: { slug: string }) {
  const id = useId()
  if (slug === 'how-many-glasses-of-water-a-day') {
    return (
      <div className="w-full [&>svg]:h-auto [&>svg]:w-full">
        <WaterGlasses />
      </div>
    )
  }

  const paint = {
    glass: `url(#${id}-glass)`,
    water: `url(#${id}-water)`,
    peach: `url(#${id}-peach)`,
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 260"
      width="100%"
      className="block h-auto w-full"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={`${id}-glass`}>
          <stop stopColor="#6cd2d1" stopOpacity=".55" />
          <stop offset=".38" stopColor="white" stopOpacity=".26" />
          <stop offset=".8" stopColor="#dfffff" stopOpacity=".52" />
          <stop offset="1" stopColor="#53c7ce" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id={`${id}-water`} x2="0" y2="1">
          <stop stopColor="#54dfd6" stopOpacity=".75" />
          <stop offset="1" stopColor="#1ebeca" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`${id}-peach`} x2=".8" y2=".65">
          <stop stopColor="#ffe09b" />
          <stop offset=".56" stopColor="#ffb16d" />
          <stop offset="1" stopColor="#f88259" />
        </linearGradient>
      </defs>
      <g fill="#64cfbf" stroke="white" strokeWidth="2.5" opacity=".45">
        <path d="M123 172Q-25 179 91 183Q-36 192 103 195Q-21 202 89 208Q6 218 157 217Q67 227 211 227Q364 235 302 222Q423 214 301 211Q431 203 314 199Q411 191 300 187Q398 179 273 176Z" />
        <path d="M54 224q42 10 109 4M128 234q81 11 195-2M92 242q24 8 80 1M201 246q51 7 92-3" />
      </g>
      <Scene slug={slug} paint={paint} />
    </svg>
  )
}
