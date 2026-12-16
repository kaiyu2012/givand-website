// Side view of a loaded 40 ft high cube container with its near wall cut away.
// Drawn to scale: 100 units are one metre (inside about 12.0 m long and 2.7 m high).

const FLOOR = 296
const range = (count: number) => Array.from({ length: count }, (_, i) => i)

const ContainerDiagram = () => (
  <svg
    viewBox="3 0 1242 372"
    role="img"
    aria-label="Cutaway drawing of a 40 ft container loaded with PVC ceiling panels, steel pipe, floor tiles, fittings and doors"
    className="block h-auto w-[36rem] max-w-none shrink-0 md:w-full"
  >
    {/* Inside of the container */}
    <rect x="22" y="22" width="1206" height="276" fill="#ffffff" />
    {range(40).map((i) => (
      <line key={i} x1={40 + i * 30} x2={40 + i * 30} y1="26" y2={FLOOR} stroke="#e3e9f4" strokeWidth="6" />
    ))}

    {/* Steel pipe: 5.8 m lengths on the floor */}
    {range(5).map((i) => (
      <rect key={i} x="42" y={FLOOR - 14 - i * 14} width="580" height="13" rx="6" className="fill-cargo-pipe" />
    ))}
    {[120, 330, 540].map((x) => (
      <rect key={x} x={x} y={FLOOR - 71} width="7" height="71" className="fill-ink" opacity="0.55" />
    ))}

    {/* PVC panels: long flat cartons on top of the pipe */}
    <rect x="42" y={FLOOR - 80} width="580" height="7" fill="#b98d5a" />
    {range(6).map((row) =>
      range(2).map((col) => (
        <g key={`${row}-${col}`}>
          <rect
            x={42 + col * 291}
            y={FLOOR - 105 - row * 26}
            width="289"
            height="24"
            className="fill-cargo-panels"
          />
          <rect x={60 + col * 291} y={FLOOR - 97 - row * 26} width="46" height="8" fill="#ffffff" opacity="0.8" />
        </g>
      )),
    )}

    {/* Floor tiles: boxed on three pallets */}
    {range(3).map((i) => (
      <g key={i} transform={`translate(${640 + i * 112} 0)`}>
        <rect x="0" y={FLOOR - 5} width="104" height="5" fill="#b98d5a" />
        {[4, 46, 88].map((x) => (
          <rect key={x} x={x} y={FLOOR - 13} width="12" height="8" fill="#b98d5a" />
        ))}
        <rect x="0" y={FLOOR - 18} width="104" height="5" fill="#b98d5a" />
        {range(4).map((row) =>
          range(3).map((col) => (
            <rect
              key={`${row}-${col}`}
              x={2 + col * 34}
              y={FLOOR - 42 - row * 23}
              width="32"
              height="21"
              className="fill-cargo-tiles"
            />
          )),
        )}
      </g>
    ))}

    {/* Fittings and hardware: small cartons above the tiles */}
    {range(3).map((row) =>
      range(row === 2 ? 5 : 7).map((col) => (
        <g key={`${row}-${col}`}>
          <rect
            x={640 + col * 47}
            y={FLOOR - 153 - row * 39}
            width="45"
            height="37"
            className="fill-cargo-fittings"
          />
          <rect x={640 + col * 47} y={FLOOR - 138 - row * 39} width="45" height="5" fill="#ffffff" opacity="0.65" />
        </g>
      )),
    )}

    {/* Doors: wrapped and standing on their long edge side by side */}
    {range(12).map((i) => (
      <g key={i}>
        <rect x={986 + i * 18} y={FLOOR - 208} width="16" height="208" className="fill-cargo-doors" />
        <rect x={986 + i * 18} y={FLOOR - 208} width="16" height="12" fill="#ffffff" opacity="0.35" />
        <rect x={986 + i * 18} y={FLOOR - 12} width="16" height="12" fill="#ffffff" opacity="0.35" />
      </g>
    ))}
    <rect x="984" y={FLOOR - 120} width="218" height="5" className="fill-ink" opacity="0.5" />

    {/* Container frame, corner castings and door posts */}
    <g className="fill-brand">
      <rect x="8" y="10" width="1232" height="14" />
      <rect x="8" y="296" width="1232" height="18" />
      <rect x="8" y="10" width="16" height="304" />
      <rect x="1224" y="10" width="16" height="304" />
    </g>
    <g className="fill-brand-deep">
      {[4, 1218].map((x) => (
        <g key={x}>
          <rect x={x} y="6" width="26" height="20" />
          <rect x={x} y="298" width="26" height="20" />
        </g>
      ))}
      <rect x="430" y="300" width="60" height="10" />
      <rect x="760" y="300" width="60" height="10" />
    </g>

    {/* Inside length, left out on phones where the drawing is cropped */}
    <g className="hidden md:inline">
      <g className="stroke-slate" strokeWidth="1.5">
        <line x1="24" x2="1224" y1="344" y2="344" />
        <line x1="24" x2="24" y1="336" y2="352" />
        <line x1="1224" x2="1224" y1="336" y2="352" />
      </g>
      <rect x="522" y="330" width="204" height="28" className="fill-mist" />
      <text x="624" y="351" textAnchor="middle" className="fill-slate font-sans" fontSize="19" fontWeight="500">
        about 12.0 m inside
      </text>
    </g>
  </svg>
)

export default ContainerDiagram
