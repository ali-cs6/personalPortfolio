import { FiArrowUpRight } from 'react-icons/fi'

export default function ProjectsText() {
  return (
    <div className="heading">
      <div>
        <p className="label">01 / Portfolio</p>
        <h2>Selected work<span>.</span></h2>
      </div>
      <a href="https://github.com/ali-cs6?tab=repositories">All repositories <FiArrowUpRight /></a>
    </div>
  )
}
