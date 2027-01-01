import { FiArrowLeft, FiArrowRight, FiMaximize2, FiPlus, FiX } from 'react-icons/fi'

const certificates = [
  ['metrix-2026', 'Metrix Pakistan Youth Summit', '9th edition · COMSATS Abbottabad · Sep 2026'],
  ['metrix-2024', 'Metrix Pakistan Youth Summit', '5th edition · University of Malakand · Oct 2024'],
  ['ai-robotics', 'AI and Robotics Workshop', 'University of Malakand · Oct 2024'],
  ['linkedin', 'LinkedIn Workshop', 'Dr. Coders · Jul 2024'],
  ['nftp', 'National Freelance Training Program', 'Technical track · Batch 08 · Feb 2024'],
  ['tayar', 'TAYAR resilience training', 'Green Youth Movement · Disaster preparedness'],
]

function Preview({ file, title, caption }) {
  return (
    <a className="credential" href={`./certificates/${file}.webp`} data-title={title} data-caption={caption}>
      <span className="preview">
        <img loading="lazy" decoding="async" width="480" height="340" alt=""
          src={`./certificates/${file}-small.webp`} />
        <FiMaximize2 aria-hidden="true" />
      </span>
      <span className="caption">{title}<small>{caption}</small></span>
    </a>
  )
}

function Viewer() {
  return (
    <dialog id="viewer" aria-labelledby="viewer-title">
      <div className="viewer-bar">
        <div aria-live="polite" aria-atomic="true">
          <h3 id="viewer-title">Certificate</h3>
          <p />
        </div>
        <button aria-label="Close certificate"><FiX /></button>
      </div>
      <div className="viewer-image" />
      <div className="viewer-bar">
        <button data-step="-1" aria-label="Previous certificate"><FiArrowLeft /></button>
        <span className="meta" />
        <button data-step="1" aria-label="Next certificate"><FiArrowRight /></button>
      </div>
    </dialog>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title">
      <p className="label">03 / Recognition &amp; training</p>
      <h2 id="achievements-title">Achievements<span>.</span></h2>
      <div className="awards">
        <article className="award">
          <div>
            <p className="meta">University of Malakand · May 2026</p>
            <h3>Zero to Founder</h3>
            <p className="award-type">Startup Competition</p>
            <p>I pitched CarChain after interviewing used-car buyers and sellers. It was one of ten General Track finalists and was selected for seed-grant support.</p>
          </div>
          <Preview file="zero-to-founder" title="Zero to Founder" caption="Unsigned preview" />
        </article>
        <article className="award">
          <div>
            <p className="meta">Aspire Institute · March 2025</p>
            <h3>Aspire Leaders Program</h3>
            <p className="award-type">Leadership Development</p>
            <p>I completed all stages of the program, with 40 hours of coursework in leadership, critical thinking, communication and social impact.</p>
          </div>
          <Preview file="aspire" title="Aspire Leaders Program" caption="Certificate of completion" />
        </article>
      </div>
      <details className="credentials">
        <summary>Certificates <span>{certificates.length}</span><FiPlus aria-hidden="true" /></summary>
        <ul>
          {certificates.map(([file, title, caption]) => (
            <li key={file}><Preview file={file} title={title} caption={caption} /></li>
          ))}
        </ul>
      </details>
      <Viewer />
    </section>
  )
}
