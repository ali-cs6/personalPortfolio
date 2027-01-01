import { FiCheckCircle, FiFeather, FiPlay } from 'react-icons/fi'

function Vehicle() {
  return (
    <div className="certificate">
      <div>CarChain <FiCheckCircle /></div>
      <svg viewBox="0 0 340 116" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M44 92 14 88 9 73 15 62 13 43 55 36Q100 12 143 12C187 10 207 23 242 41Q314 46 322 66L328 88 296 92M234 92H106"/>
        <path d="M79 40Q103 18 148 18Q183 16 223 41ZM144 18 152 41M77 41 57 53 13 50M321 65 287 58 300 70 324 72M108 83 229 76M151 46 155 80M228 46 232 69M161 51h13M94 51h13"/>
        {[75, 265].map(x => (
          <g key={x} transform={`translate(${x},85)`}>
            <path d="M-32 6a32 32 0 1 1 64 0"/>
            <circle r="24"/><circle r="16"/><circle r="5"/>
            {[0,45,90,135].map(a => <path key={a} transform={`rotate(${a})`} d="M-16 0h11M5 0h11"/>)}
          </g>
        ))}
      </svg>
      <div className="serial">Ownership verified <i /></div>
    </div>
  )
}

export default function Artwork({ kind }) {
  return (
    <div className={'art ' + kind} aria-hidden="true">
      {kind === 'vehicle' && <Vehicle />}
      {kind === 'video' && <>
        <div className="waves">{Array.from({ length: 43 }, (_, i) =>
          <i key={i} style={{ height: (16 + Math.abs(Math.sin(i * 1.87) * Math.cos(i / 4)) * 80).toFixed(2) + '%' }}/>)}</div>
        <FiPlay />
      </>}
      {kind === 'writing' && <div className="paper"><FiFeather />BlogHub<hr/><i/><i/><i/></div>}
    </div>
  )
}
