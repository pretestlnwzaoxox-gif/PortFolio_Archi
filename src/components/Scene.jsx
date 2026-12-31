// Project drawings, used until a project has a real photo
// Light always comes from the top left, so shaded sides are on the right

const range = (n) => Array.from({ length: n }, (_, i) => i)

function Person({ x, y, color = '#2b1626' }) {
  return (
    <g fill={color} transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-62" r="7" />
      <path d="M-9-52Q0-58 9-52L8-26 6 0H1L0-24-2 0H-7L-8-26Z" />
    </g>
  )
}

function Courtyard() {
  return (
    <>
      <path fill="#a9d3ee" d="M-900 0H2100V800H-900Z" />
      <path fill="#94c3e2" d="M-900 520Q-600 400-300 490T200 430T700 470T1200 400T1700 460T2100 420V800H-900Z" />
      <path fill="#7fb0d2" d="M-900 580Q-500 500-100 560T600 530T1300 540T2100 510V800H-900Z" />
      {/* Courtyard tree */}
      <path fill="#5a2a3c" d="M640 660Q650 520 610 420L624 412Q650 470 656 500Q664 440 706 396L718 406Q676 470 674 660Z" />
      <g fill="#e39a1c">
        <circle cx="600" cy="360" r="86" /><circle cx="720" cy="350" r="92" /><circle cx="662" cy="290" r="92" />
      </g>
      <g fill="#f4b92e">
        <circle cx="580" cy="340" r="68" /><circle cx="694" cy="326" r="72" /><circle cx="640" cy="268" r="70" />
      </g>
      {/* Tower behind */}
      <path fill="#6a4c93" d="M250 270H400V700H250Z" /><path fill="#523a75" d="M400 270H440V700H400Z" />
      <path fill="#a9d3ee" d="M290 310H350V390H290Z" />
      {/* Yellow wall */}
      <path fill="#f4b92e" d="M600 480H1040V680H600Z" /><path fill="#cf8f17" d="M1040 480H1120V680H1040Z" />
      <path fill="#d99c1e" d="M600 480H700L800 680H600Z" />
      <path fill="#2b1626" d="M850 530H990V680H850Z" /><path fill="#7fb0d2" d="M862 542H914V680H862Z" /><path fill="#94c3e2" d="M926 542H978V680H926Z" />
      {/* Pink wall */}
      <path fill="#d8446b" d="M60 400H600V680H60Z" /><path fill="#a92c50" d="M600 400H640V680H600Z" />
      <path fill="#c2335c" d="M60 400H600V416H60Z" />
      <path fill="#5c1a33" d="M430 500H530V680H430Z" /><path fill="#f4b92e" d="M452 500H530V680H452Z" /><path fill="#d99c1e" d="M500 500H530V680H500Z" />
      <path fill="#e9688a" d="M110 455H320V470H110Z" /><path fill="#a92c50" d="M110 470H320V478H110Z" />
      {/* Ground and pool */}
      <path fill="#eeb09b" d="M-900 680H2100V800H-900Z" />
      <path fill="#d58d7b" d="M60 680H1120L1230 712H170Z" />
      <path fill="#3f8fc0" d="M640 730H1500L1580 800H580Z" />
      <path fill="#d8809a" d="M640 730H760L740 800H580Z" /><path fill="#d9b765" d="M760 730H1090L1080 800H740Z" />
      <g fill="#a9d3ee"><path d="M700 752H860V756H700ZM960 768H1160V772H960ZM1230 748H1360V752H1230ZM780 784H900V788H780Z" /></g>
      <path fill="#5a2a3c" opacity=".35" d="M372 706L460 724 466 718 380 702Z" />
      <Person x={374} y={706} />
      {/* Cacti */}
      <g fill="#3f6b4f"><rect x="1190" y="540" width="30" height="150" rx="15" /><rect x="1160" y="590" width="20" height="60" rx="10" /><path d="M1166 634H1200V652H1172Z" /><rect x="1232" y="570" width="20" height="56" rx="10" /><path d="M1206 610H1246V626H1206Z" /></g>
      <g fill="#3f6b4f"><rect x="-120" y="560" width="28" height="130" rx="14" /><rect x="-70" y="610" width="22" height="80" rx="11" /><rect x="-160" y="630" width="20" height="60" rx="10" /></g>
    </>
  )
}

function Library() {
  return (
    <>
      <path fill="#f3c9b5" d="M0 0H1200V800H0Z" />
      <circle cx="930" cy="190" r="74" fill="#fbe6cf" />
      <path fill="#e5ab9c" d="M0 330H90V290H170V340H260V260H330V330H1200V600H0Z" />
      <path fill="#1f5d73" d="M90 230H1010V400H90Z" /><path fill="#154455" d="M1010 230L1100 262V400H1010Z" />
      <path fill="#f6d38a" d="M116 262H984V372H116Z" />
      {range(38).map((i) => <path key={i} fill={i % 2 ? '#1f5d73' : '#2c7590'} d={`M${974 - i * 23} 262h10v110h-10z`} />)}
      <path fill="#2c7590" d="M70 214H1026V236H70Z" /><path fill="#154455" d="M1026 214L1118 248V268L1026 236Z" />
      <path fill="#e8eef0" d="M90 400H1010V600H90Z" /><path fill="#b4c4ca" d="M1010 400L1100 400V600H1010Z" />
      {range(6).map((i) => (
        <g key={i} transform={`translate(${116 + i * 150} 0)`}>
          <path fill="#154455" d="M0 600V490A59 59 0 0 1 118 490V600Z" />
          <path fill="#e5ab9c" d="M22 600V496A48 48 0 0 1 118 492V600Z" />
          <path fill="#f3c9b5" d="M22 600V560H118V600Z" />
        </g>
      ))}
      <Person x={350} y={600} /><Person x={376} y={600} color="#c2335c" /><Person x={800} y={600} />
      <path fill="#cfdadd" d="M0 600H1200V626H0Z" /><path fill="#8fa5ad" d="M0 626H1200V644H0Z" />
      <path fill="#2c7590" d="M0 644H1200V800H0Z" />
      {range(6).map((i) => <path key={i} fill="#1f5d73" d={`M${116 + i * 150} 644h118v70a59 40 0 0 1-118 0z`} />)}
      <g fill="#8fc0cf"><path d="M80 690H300V695H80ZM420 730H700V735H420ZM820 700H1010V705H820ZM200 764H360V769H200ZM900 762H1140V767H900Z" /></g>
      <path fill="#c2335c" d="M540 706Q640 742 780 704L752 744H574Z" /><path fill="#8b1f41" d="M560 728Q640 746 764 728L752 744H574Z" />
    </>
  )
}

function Kiln() {
  const kiln = (x, h) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path fill="#b5432a" d={`M96 ${h}H164L176 420H84Z`} /><path fill="#8c2f1d" d={`M136 ${h}H164L176 420H142Z`} />
      <path fill="#d9684a" d={`M88 ${h - 14}H172V${h + 8}H88Z`} />
      <path fill="#c9532f" d="M0 640V520Q10 400 130 392Q250 400 260 520V640Z" />
      <path fill="#8c2f1d" d="M150 393Q250 404 260 520V640H190Q200 470 150 393Z" />
      <g stroke="#a63c22" strokeWidth="4" fill="none"><path d="M8 480H190M2 520H194M0 560H192M0 600H190M30 440H180" /></g>
      <path fill="#3a1410" d="M82 640V566A46 46 0 0 1 174 566V640Z" /><path fill="#f6b04a" d="M100 640V572A30 30 0 0 1 160 572V640Z" />
    </g>
  )
  return (
    <>
      <path fill="#f7dc9c" d="M0 0H1200V800H0Z" />
      <path fill="#eec684" d="M0 420Q200 370 420 410T800 380T1200 410V700H0Z" />
      {kiln(60, 150)}{kiln(340, 90)}{kiln(620, 170)}
      {/* New roof and walkway */}
      <path fill="#24404f" d="M20 338H1180V356H20Z" /><path fill="#3b6276" d="M20 330H1180V340H20Z" />
      <g fill="#24404f">{[40, 326, 606, 890, 1150].map((x) => <path key={x} d={`M${x} 350h9v300h-9z`} />)}</g>
      <path fill="#a8cdd6" d="M899 440H1150V640H899Z" /><path fill="#c9e2e6" d="M899 440H1000L940 640H899Z" />
      <g fill="#24404f"><path d="M899 434H1160V446H899ZM960 440H965V640H960ZM1023 440H1028V640H1023ZM1086 440H1091V640H1086ZM899 536H1150V541H899Z" /></g>
      <path fill="#d99f5f" d="M0 640H1200V800H0Z" /><path fill="#b97f47" d="M20 640H1180L1200 664V672H60Z" />
      {[90, 230, 840, 980].map((x) => (
        <g key={x} transform={`translate(${x} 716)`}>
          <path fill="#c9532f" d="M0 0H96V50H0Z" /><path fill="#8c2f1d" d="M96 0H116V50H96Z" /><path fill="#e07a58" d="M0 0L20-12H116L96 0Z" />
          <path stroke="#8c2f1d" strokeWidth="3" d="M0 16H96M0 33H96M32 0V16M64 0V16M16 16V33M48 16V33M80 16V33M32 33V50M64 33V50" />
        </g>
      ))}
      <Person x={560} y={706} /><Person x={1056} y={640} />
    </>
  )
}

function Market() {
  const stalls = ['#c2335c', '#f4b92e', '#3f8fc0', '#e8734a', '#6a4c93', '#f4b92e']
  return (
    <>
      <path fill="#ffd9a0" d="M0 0H1200V800H0Z" /><circle cx="250" cy="250" r="96" fill="#fff0cf" />
      <path fill="#f3b77e" d="M0 470H120V430H240V470H420V410H500V460H760V420H900V470H1200V640H0Z" />
      <path fill="#4b2239" d="M60 440H1140V640H60Z" opacity=".22" />
      <g fill="#4b2239">{range(6).map((i) => <path key={i} d={`M${84 + i * 204} 440h12v220h-12z`} />)}</g>
      {/* Folded roof */}
      {range(5).map((i) => (
        <g key={i} transform={`translate(${70 + i * 212} 0)`}>
          <path fill="#ef7f5a" d="M0 440L106 250 106 330 0 476Z" /><path fill="#b8452f" d="M106 250L212 440V476L106 330Z" />
          <path fill="#ffb08f" d="M0 440L106 250V260L0 452Z" />
        </g>
      ))}
      {stalls.map((c, i) => (
        <g key={i} transform={`translate(${104 + i * 176} 0)`}>
          <path fill="#fff7ea" d="M0 540H132V560H0Z" /><path fill={c} d="M0 520L14 494H118L132 520V544H0Z" />
          <path fill="#fff7ea" d="M33 520L40 494H66V544H33ZM99 520L92 494H118L132 520V544H99Z" opacity=".85" />
          <path fill="#7a3b2e" d="M4 610H128V664H4Z" /><path fill="#5a2723" d="M88 610H128V664H88Z" />
          {range(6).map((j) => <circle key={j} cx={18 + j * 19} cy="604" r="11" fill={stalls[(i + j + 1) % 5]} />)}
        </g>
      ))}
      <path fill="#e59a6b" d="M0 660H1200V800H0Z" /><path fill="#c67550" d="M70 660H1140L1200 700H160Z" />
      <Person x={230} y={706} /><Person x={258} y={704} color="#8b1f41" /><Person x={640} y={724} /><Person x={920} y={702} color="#24404f" />
      <path fill="#ffc48f" d="M0 752H1200V756H0Z" />
    </>
  )
}

function Housing() {
  const inner = ['#f4b92e', '#f28c5a', '#ffd67a', '#e8607f']
  return (
    <>
      <path fill="#2c2a5e" d="M0 0H1200V800H0Z" /><path fill="#4a3d7c" d="M0 330H1200V800H0Z" /><path fill="#7a5594" d="M0 520H1200V800H0Z" />
      <circle cx="170" cy="150" r="46" fill="#fbe6cf" /><circle cx="190" cy="140" r="40" fill="#2c2a5e" />
      <path fill="#39326b" d="M0 480H110V420H200V520H280V700H0ZM960 440H1060V390H1200V700H960Z" />
      <g fill="#f4b92e">{[[30, 520], [70, 560], [140, 460], [150, 540], [1090, 430], [1140, 500], [1100, 560], [1010, 480]].map(([x, y]) => <path key={x} d={`M${x} ${y}h14v20h-14z`} />)}</g>
      <path fill="#e9e3f0" d="M280 90H860V700H280Z" /><path fill="#9c8fb8" d="M860 90L960 130V700H860Z" />
      <path fill="#fff" d="M270 78H868V94H270Z" />
      {range(6).map((r) => range(4).map((c) => {
        const x = 300 + c * 138, y = 112 + r * 98, out = (r + c) % 2 === 0
        return (
          <g key={`${r}${c}`}>
            <path fill={inner[(r * 3 + c) % 4]} d={`M${x} ${y}h122v78h-122z`} />
            <path fill="#2b1626" opacity=".22" d={`M${x + 84} ${y}h38v78h-38z`} />
            <path fill="#2b1626" opacity=".7" d={`M${x + 58} ${y}h4v78h-4z`} />
            {out && <>
              <path fill="#8a7ba9" d={`M${x - 8} ${y + 84}h138l14 22h-138z`} />
              <path fill="#fff" d={`M${x - 12} ${y + 44}h142v42h-142z`} /><path fill="#c5bbd8" d={`M${x + 130} ${y + 44}l12 6v42l-12-6z`} />
              <g fill="#4d8060"><circle cx={x + 12} cy={y + 40} r="13" /><circle cx={x + 30} cy={y + 36} r="11" /></g>
            </>}
          </g>
        )
      }))}
      <path fill="#3b2a55" d="M0 700H1200V800H0Z" /><path fill="#2b1d42" d="M280 700H960L1100 740H420Z" />
      <path fill="#f4b92e" d="M0 758H1200V763H0Z" />
      <Person x={220} y={730} color="#f3e4ea" /><Person x={1020} y={724} color="#f3e4ea" />
    </>
  )
}

function Cabin() {
  return (
    <>
      <path fill="#f9b8a6" d="M0 0H1200V800H0Z" /><circle cx="320" cy="230" r="80" fill="#ffe3c4" />
      <path fill="#e595a0" d="M0 380Q160 270 330 350T640 300T900 340T1200 260V800H0Z" />
      <path fill="#b8708f" d="M0 480Q200 380 400 460T800 400T1200 380V800H0Z" />
      <path fill="#7d4f7c" d="M0 590Q220 500 460 560T1200 470V800H0Z" />
      <path fill="#2f5d50" d="M0 760Q300 740 560 660T1200 500V800H0Z" />
      <g fill="#24483f">{[[1010, 540, 1.2], [1090, 520, 1.5], [1160, 510, 1.1], [960, 560, .8]].map(([x, y, s]) => (
        <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-5 20V-10H-46Q-22-30-14-60H-32Q-10-90 0-150Q10-90 32-60H14Q22-30 46-10H5V20Z" />
      ))}</g>
      {/* Stilts, underside and house */}
      <g fill="#4b2a2a"><path d="M400 540H414V722H400ZM520 540H534V682H520ZM640 540H654V650H640ZM760 540H774V618H760ZM860 540H874V600H860Z" /><path d="M400 690L520 548 528 556 408 700ZM640 560L528 672 534 680 648 566Z" /></g>
      <path fill="#6d3b31" d="M340 526H890V546H340Z" />
      <path fill="#c97b4a" d="M520 370H840V526H520Z" /><path fill="#94512f" d="M840 370H880V526H840Z" />
      <g stroke="#a9623a" strokeWidth="3"><path d="M730 372V526M752 372V526M774 372V526M796 372V526M818 372V526" /></g>
      <path fill="#ffd98a" d="M536 392H716V526H536Z" /><path fill="#f3b45c" d="M660 392H716V526H660Z" />
      <g fill="#4b2a2a"><path d="M594 392H599V526H594ZM654 392H659V526H654Z" /></g>
      <path fill="#5a2338" d="M420 372L660 268 920 372V390H420Z" /><path fill="#7a3350" d="M420 372L660 268 690 280 470 372Z" /><path fill="#3e1626" d="M420 376H920V390H420Z" />
      <g fill="#6d3b31"><path d="M340 470H520V477H340Z" />{range(9).map((i) => <path key={i} d={`M${342 + i * 21} 472h4v54h-4z`} />)}</g>
      <Person x={440} y={526} />
      <path fill="#1f4037" d="M0 800Q200 770 420 780T900 740T1200 690V800Z" />
    </>
  )
}

const scenes = { courtyard: Courtyard, library: Library, kiln: Kiln, market: Market, housing: Housing, cabin: Cabin }

export default function Scene({ name, label, wide = false }) {
  const Art = scenes[name] ?? Courtyard
  return (
    <svg
      viewBox={wide ? '-300 170 1800 630' : '0 0 1200 800'}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={label}
    >
      <Art />
    </svg>
  )
}
