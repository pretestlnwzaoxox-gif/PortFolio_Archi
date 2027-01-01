// Project drawings, used until a project has a real photo
// Keep the subject inside x 200-1000, y 170-630: cards and the avatar crop to the middle

const range = (n) => Array.from({ length: n }, (_, i) => i)

// Wireless signal arcs above a point
function Signal({ x, y, s = 1, color = '#fff' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round">
      <circle r="5" fill={color} stroke="none" />
      <path d="M-20-18A27 27 0 0 1 20-18M-38-36A53 53 0 0 1 38-36M-56-54A79 79 0 0 1 56-54" />
    </g>
  )
}

function Greenhouse() {
  return (
    <>
      <path fill="#f7b267" d="M0 0H1200V800H0Z" /><circle cx="880" cy="230" r="90" fill="#ffe1a8" />
      <path fill="#e08e5a" d="M0 470Q250 380 520 450T1200 400V800H0Z" />
      <path fill="#7a4a3a" d="M0 610H1200V800H0Z" /><path fill="#5f372c" d="M210 610H960L1040 650H290Z" />
      <path fill="#d5f0ee" d="M210 610V370L570 190 930 370V610Z" /><path fill="#a9d9d6" d="M570 190L930 370V610H570Z" />
      <path fill="#c0e6e3" d="M210 370L570 190 930 370Z" opacity=".7" />
      {range(7).map((i) => (
        <g key={i} transform={`translate(${268 + i * 100} 600)`}>
          <path fill="#2f7d4f" d="M-5 0V-90H5V0Z" />
          <path fill="#3f9e63" d="M0-30Q-46-34-50-78Q-6-74 0-30ZM0-56Q46-60 50-104Q6-100 0-56ZM0-86Q-34-94-34-130Q0-124 0-86Z" />
          {i % 2 === 0 && <circle cx="22" cy="-52" r="13" fill="#e8453c" />}
        </g>
      ))}
      <path fill="#5b3425" d="M226 584H914V616H226Z" />
      <g fill="none" stroke="#fff" strokeWidth="9"><path d="M210 612V370L570 190 930 370V612M210 370H930M390 280V612M570 190V612M750 280V612" /></g>
      <path fill="#23445c" d="M1010 430H1022V640H1010ZM970 430H1062V500H970Z" /><circle cx="996" cy="465" r="9" fill="#7dffb0" /><path fill="#7fd6ff" d="M1016 453H1048V477H1016Z" />
      <Signal x={1016} y={410} color="#23445c" />
    </>
  )
}

function Laptop() {
  const bars = [60, 95, 72, 130, 108, 156, 140]
  return (
    <>
      <path fill="#5146b8" d="M0 0H1200V800H0Z" /><circle cx="600" cy="390" r="330" fill="#6358cf" />
      <path fill="#1d1b40" d="M270 190Q270 168 292 168H908Q930 168 930 190V580H270Z" />
      <path fill="#f4f7ff" d="M292 190H908V560H292Z" />
      <path fill="#23215a" d="M292 190H412V560H292Z" />
      <g fill="#8d85e8">{range(5).map((i) => <rect key={i} x="312" y={262 + i * 44} width={i === 1 ? 80 : 64} height="14" rx="7" fill={i === 1 ? '#f4b92e' : undefined} />)}</g>
      <circle cx="334" cy="222" r="15" fill="#7fd6ff" />
      {['#ff7a6b', '#35c2a5', '#f4b92e'].map((c, i) => (
        <g key={c} transform={`translate(${436 + i * 154} 212)`}><rect width="138" height="76" rx="8" fill={c} /><path fill="#fff" d="M14 18H66V28H14ZM14 42H100V60H14Z" opacity=".9" /></g>
      ))}
      <rect x="436" y="308" width="270" height="228" rx="8" fill="#dfe4fb" />
      {bars.map((h, i) => <rect key={i} x={456 + i * 34} y={516 - h} width="22" height={h} rx="4" fill={i === 5 ? '#ff7a6b' : '#5146b8'} />)}
      <rect x="722" y="308" width="162" height="228" rx="8" fill="#dfe4fb" />
      {range(5).map((i) => <g key={i}><circle cx="746" cy={336 + i * 42} r="10" fill={['#35c2a5', '#f4b92e', '#ff7a6b', '#35c2a5', '#7fd6ff'][i]} /><rect x="766" y={329 + i * 42} width={i % 2 ? 76 : 98} height="14" rx="7" fill="#a5aee6" /></g>)}
      <path fill="#c9cdf0" d="M190 580H1010L1040 612Q1040 626 1020 626H180Q160 626 160 612Z" /><path fill="#9a9fd4" d="M160 612H1040Q1040 626 1020 626H180Q160 626 160 612ZM520 580H680L670 594H530Z" />
      <path fill="#3d3399" d="M160 626H1040L1120 660H240Z" />
    </>
  )
}

function Rack() {
  const leds = ['#7dffb0', '#7fd6ff', '#7dffb0', '#f4b92e']
  return (
    <>
      <path fill="#0f5e78" d="M0 0H1200V800H0Z" /><path fill="#0b4a60" d="M0 640H1200V800H0Z" />
      <path fill="#1b7894" d="M0 90H1200V112H0ZM0 640V112L120 170V640ZM1200 640V112L1080 170V640Z" />
      {range(3).map((r) => (
        <g key={r} transform={`translate(${190 + r * 280} 0)`}>
          <path fill="#0a1f2e" d="M0 150H240V660H0Z" /><path fill="#061621" d="M240 150L262 170V660H240Z" /><path fill="#35556b" d="M0 150H240V164H0Z" />
          {range(9).map((i) => (
            <g key={i} transform={`translate(16 ${178 + i * 52})`}>
              <rect width="208" height="42" rx="4" fill={(i + r) % 4 === 1 ? '#2a5d86' : '#23394a'} />
              {(i + r) % 4 === 1
                ? range(8).map((p) => <rect key={p} x={14 + p * 18} y="14" width="12" height="14" fill="#0a1f2e" />)
                : range(3).map((p) => <rect key={p} x="14" y={11 + p * 8} width="112" height="4" fill="#0a1f2e" />)}
              {range(2).map((p) => <circle key={p} cx={174 + p * 18} cy="21" r="5.500" fill={r === 1 && i === 4 ? '#ff5b4d' : leds[(i + p + r) % 4]} />)}
            </g>
          ))}
        </g>
      ))}
      <g fill="none" strokeWidth="8" strokeLinecap="round">
        <path stroke="#f4b92e" d="M368 250Q450 330 500 306" /><path stroke="#ff7a6b" d="M368 458Q450 560 500 514" /><path stroke="#f4b92e" d="M648 306Q730 400 780 358" /><path stroke="#7fd6ff" d="M648 514Q730 600 780 566" />
      </g>
    </>
  )
}

function Campus() {
  const building = (x, y, w, h, c, side) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path fill={c} d={`M0 0H${w}V${h}H0Z`} /><path fill={side} d={`M${w} 0L${w + 40} 22V${h}H${w}Z`} />
      {range(Math.floor((h - 60) / 54)).map((r) => range(Math.floor((w - 20) / 46)).map((k) => (
        <rect key={`${r}${k}`} x={18 + k * 46} y={24 + r * 54} width="28" height="32" fill={(r * 2 + k) % 3 ? '#fff3cf' : '#2b4a78'} />
      )))}
      <path fill="#1c2f55" d={`M${w / 2 - 20} ${h - 46}h40v46h-40z`} />
    </g>
  )
  return (
    <>
      <path fill="#ff8f7a" d="M0 0H1200V800H0Z" /><circle cx="600" cy="420" r="310" fill="#ffa892" />
      <path fill="#d96a63" d="M0 600H1200V800H0Z" />
      <path fill="#b9504f" d="M200 610H1010L1080 646H270Z" />
      {building(210, 390, 170, 220, '#f4f1ea', '#c9c1b8')}
      {building(490, 300, 190, 310, '#ffd166', '#d9a53c')}
      {building(800, 370, 180, 240, '#f4f1ea', '#c9c1b8')}
      <Signal x={295} y={370} color="#1c2f55" /><Signal x={585} y={280} color="#1c2f55" /><Signal x={890} y={350} color="#1c2f55" />
      <g fill="none" stroke="#1c2f55" strokeWidth="8" strokeDasharray="4 18" strokeLinecap="round"><path d="M295 610V690H890V610M585 610V690" /></g>
      <g fill="#7fd6ff" stroke="#1c2f55" strokeWidth="6"><circle cx="295" cy="690" r="15" /><circle cx="585" cy="690" r="15" /><circle cx="890" cy="690" r="15" /></g>
    </>
  )
}

function Energy() {
  return (
    <>
      <path fill="#2a9d8f" d="M0 0H1200V800H0Z" /><circle cx="250" cy="200" r="80" fill="#ffe08a" />
      <path fill="#1f7d72" d="M0 610H1200V800H0Z" /><path fill="#17655c" d="M280 616H880L960 652H360Z" />
      <path fill="#fff4dc" d="M280 370H880V616H280Z" /><path fill="#e2cfa6" d="M880 370L920 392V616H880Z" />
      <path fill="#d1495b" d="M230 380L580 180 940 380Z" /><path fill="#a93547" d="M580 180L940 380H860L560 192Z" />
      <path fill="#1d3f72" d="M300 326L520 200 556 262 360 374Z" /><path stroke="#8fc4ff" strokeWidth="5" d="M356 295L402 350M412 263L455 320M466 231L505 291M330 350L538 231" />
      <path fill="#cfe8e4" d="M310 400H560V616H310Z" /><path fill="#ffe7a8" d="M580 400H850V616H580Z" />
      <path fill="#8a6b4a" d="M330 540H540V616H330Z" /><path fill="#fff" d="M352 420H470V462H352Z" /><path stroke="#7fb6c9" strokeWidth="6" d="M364 476V500M390 476V506M416 476V500M442 476V506" />
      <path stroke="#4a3b2a" strokeWidth="6" d="M714 400V436" /><path fill="#f4b92e" d="M680 470L700 436H728L748 470Z" />
      <path fill="#3c6e9e" d="M620 560H810V616H620ZM620 530H650V570H620ZM780 530H810V570H780Z" />
      <path fill="#12313f" d="M950 450H1080V616H950Z" /><path fill="#7fd6ff" d="M968 470H1062V524H968Z" /><path fill="#f4b92e" d="M1020 472L996 502H1012L1006 522 1034 492H1018Z" /><g fill="#7dffb0"><circle cx="982" cy="556" r="8" /><circle cx="1010" cy="556" r="8" /></g>
      <Signal x={1015} y={430} color="#fff" />
    </>
  )
}

function Phone() {
  return (
    <>
      <path fill="#d6437a" d="M0 0H1200V800H0Z" /><circle cx="600" cy="400" r="320" fill="#e25d90" />
      <path fill="#a82c5b" d="M490 690L560 720H800L730 640Z" />
      <rect x="450" y="110" width="300" height="580" rx="40" fill="#22123a" /><rect x="466" y="126" width="268" height="548" rx="26" fill="#fff8f2" />
      <path fill="#22123a" d="M548 126H652V142Q652 150 644 150H556Q548 150 548 142Z" />
      <circle cx="600" cy="300" r="96" fill="none" stroke="#f3d6e0" strokeWidth="22" /><path fill="none" stroke="#d6437a" strokeWidth="22" strokeLinecap="round" d="M600 204A96 96 0 1 1 509 330" />
      <text x="600" y="322" textAnchor="middle" fontSize="64" fontWeight="700" fill="#22123a" fontFamily="Chakra Petch, sans-serif">A27</text>
      {range(3).map((i) => <g key={i}><rect x="490" y={432 + i * 54} width="220" height="42" rx="10" fill={i ? '#f6e3ea' : '#ffd166'} /><circle cx="514" cy={453 + i * 54} r="10" fill="#d6437a" /><rect x="536" y={446 + i * 54} width={i === 1 ? 90 : 120} height="14" rx="7" fill="#22123a" opacity=".65" /></g>)}
      <rect x="520" y="606" width="160" height="40" rx="20" fill="#22123a" />
      <g><rect x="210" y="250" width="200" height="110" rx="16" fill="#fff8f2" /><circle cx="250" cy="305" r="22" fill="#35c2a5" /><path fill="none" stroke="#fff" strokeWidth="6" d="M240 305L248 313 262 297" /><path fill="#22123a" opacity=".65" d="M286 284H384V298H286ZM286 312H350V326H286Z" /></g>
      <g transform="translate(800 390)"><rect width="190" height="190" rx="16" fill="#fff8f2" /><g fill="#22123a"><path d="M24 24H78V78H24ZM112 24H166V78H112ZM24 112H78V166H24Z" /><path d="M96 96H114V114H96ZM132 96H150V114H132ZM114 114H132V132H114ZM150 132H168V168H132V150H150ZM96 150H114V168H96Z" /></g><g fill="#fff8f2"><path d="M36 36H66V66H36ZM124 36H154V66H124ZM36 124H66V154H36Z" /></g><g fill="#22123a"><path d="M44 44H58V58H44ZM132 44H146V58H132ZM44 132H58V146H44Z" /></g></g>
    </>
  )
}

const scenes = { greenhouse: Greenhouse, laptop: Laptop, rack: Rack, campus: Campus, energy: Energy, phone: Phone }

export default function Scene({ name, label }) {
  const Art = scenes[name] ?? Laptop
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <Art />
    </svg>
  )
}
