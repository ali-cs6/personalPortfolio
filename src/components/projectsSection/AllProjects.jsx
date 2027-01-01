import { FiArrowUpRight, FiPlus } from 'react-icons/fi'
import Artwork from './Artwork'

const projects = [
  {
    name: 'CarChain', repo: 'CarChain-Web3-App', art: 'vehicle',
    category: 'Final-year research · 2025–26',
    description: 'How can a buyer check who owns a used car? I built a marketplace where buyers can verify a vehicle’s registration and trace ownership transfers before committing to a purchase.',
    tools: ['React', 'Express', 'MongoDB', 'Hyperledger Fabric'],
    details: [
      ['Where the data lives', 'MongoDB stores accounts and listings. An Express API connects the marketplace to a permissioned ledger for vehicle records. A seller can edit a listing without rewriting its ownership history.'],
      ['What I tested', 'I ran the prototype locally in Docker and tested registration, duplicate rejection, ownership transfers, history queries and status changes.'],
      ['What I’d change', 'The prototype relies on a single ordering node. I’d add independent organizations and redundant orderers, then measure how the system behaves when a node drops offline.'],
    ],
  },
  {
    name: 'StreamBuzz', repo: 'streambuzz', art: 'video',
    category: 'Backend · Dec 2024 – Feb 2025',
    description: 'A backend for sharing videos and short posts. I built account authentication, file uploads and data models for channels, subscriptions and watch history.',
    tools: ['Node.js', 'Express', 'Cloudinary'],
    details: [
      ['When an upload fails', 'A media upload can leave temporary files behind if the cloud request fails. I added cleanup to the failure path and used JWT authentication and roles to control access.'],
    ],
  },
  {
    name: 'BlogHub', repo: 'BlogHub', art: 'writing',
    category: 'Full stack · Jul – Aug 2024',
    description: 'A publishing app where writers can sign in, edit rich text and attach images. I connected the React editor to Appwrite for accounts, files and posts.',
    tools: ['React', 'Redux Toolkit', 'Appwrite'],
    details: [
      ['From editor to post', 'I used reusable form controls and shared validation for creating and editing posts. Protected routes keep authoring tools separate from the public reading experience.'],
    ],
  },
]

export default function AllProjects() {
  return (
    <div className="cards">
      {projects.map(({ name, repo, art, category, description, tools, details }) => (
        <article key={repo} className="project">
          <Artwork kind={art} />
          <div className="body">
            <p className="meta">{category}</p>
            <h3>{name}</h3>
            <p>{description}</p>
            <ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <a href={`https://github.com/ali-cs6/${repo}`}>View source <FiArrowUpRight /><span className="sr"> for {name}</span></a>
          </div>
          <details>
            <summary>Engineering notes<span className="sr"> for {name}</span><FiPlus /></summary>
            {details.map(([title, text]) => <div key={title}><h4>{title}</h4><p>{text}</p></div>)}
          </details>
        </article>
      ))}
    </div>
  )
}
