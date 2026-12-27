function Glass({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <ellipse cy="156" rx="46" ry="11" fill="#087d8c" opacity=".2" />
      <path
        d="M-60 0 -45 146C-44 166 44 166 45 146L60 0"
        fill="url(#crystal)"
        stroke="#83d8d9"
      />
      <path
        d="M-52 42 -41 143C-39 157 39 157 41 143L52 42"
        fill="url(#water)"
      />
      <ellipse cy="143" rx="41" ry="11" fill="#16b7bf" opacity=".35" />
      <ellipse cy="42" rx="52" ry="9" fill="#8ce9e3" stroke="#cbfffb" />
      <path d="M-52 42C-46 54 46 54 52 42" stroke="#24bec2" fill="none" />
      {[-52, -45, -36, -23, -8, 8, 23, 36, 45, 52].map((x) => (
        <path
          key={x}
          d={`M${x} ${14 - (x * x) / 380} L${x * 0.76} ${151 - (x * x) / 320}`}
          stroke="white"
          opacity={x < 0 ? 0.58 : 0.32}
          strokeWidth={x === -36 ? 5 : 1.5}
        />
      ))}
      <path
        d="M-59 1 -44 145C-43 164 43 164 44 145L59 1M-42 141C-41 158 41 158 42 141"
        stroke="white"
        strokeWidth="2"
        fill="none"
      />
      <ellipse
        rx="60"
        ry="13"
        fill="url(#crystal)"
        stroke="white"
        strokeWidth="3"
      />
      <ellipse rx="60" ry="13" fill="none" stroke="#74c4ce" opacity=".45" />
      <path
        d="M-46 16 -41 66M-31 68l1 6M39 22l-2 18"
        stroke="white"
        strokeLinecap="round"
        strokeWidth="4"
        opacity=".85"
      />
    </g>
  )
}

export function WaterGlasses() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 260"
      className="mx-auto w-60 self-end md:w-full"
    >
      <defs>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="#56ded6" stopOpacity=".75" />
          <stop offset="1" stopColor="#22c3cd" stopOpacity=".88" />
        </linearGradient>
        <linearGradient id="crystal">
          <stop stopColor="#81d9d4" stopOpacity=".52" />
          <stop offset=".4" stopColor="white" stopOpacity=".26" />
          <stop offset=".84" stopColor="#e2ffff" stopOpacity=".48" />
          <stop offset="1" stopColor="#63cfd4" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <g fill="#69d2c1" stroke="white" strokeWidth="2.5" opacity=".47">
        <path d="M110 161Q-20 167 92 171Q-34 178 93 181Q-22 190 128 192Q24 200 124 203Q-14 212 146 214Q40 224 215 225Q335 237 322 227L280 221Q416 215 312 210Q410 201 303 199Q401 187 312 186Q394 175 296 173Z" />
        <path d="M71 226q28 8 120 1M181 234q31 8 139 1M116 243q11 7 61 0M197 248q13 9 96 0" />
      </g>
      <Glass transform="translate(155 26)" />
      <g transform="translate(217 58) rotate(-12)">
        <circle r="39" fill="#fff6d6" stroke="#ffbb45" strokeWidth="3" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`rotate(${36 * i})`}>
            <path
              d="M-1-4 -9-29Q-10-35 0-34Q10-34 9-29L1-4Z"
              fill={i % 2 ? '#ffc553' : '#ffd375'}
            />
            <path d="M0-8 3-31M-2-15 -6-28" stroke="white" opacity=".35" />
          </g>
        ))}
      </g>
      <Glass transform="translate(253 78) scale(.97 .9)" />
    </svg>
  )
}
