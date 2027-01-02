import {
  FiArrowDown,
  FiBox,
  FiCode,
  FiDatabase,
  FiDownload,
  FiServer,
} from "react-icons/fi";

import Achievements from "./Achievements";

const milestones = [
  [
    "Nov 2022 – Jun 2026",
    "BS in Computer Science",
    "University of Malakand · Chakdara, Pakistan",
    "I graduated with a CGPA of 3.52/4.00. My coursework in algorithms, databases and distributed computing came together in my final-year project.",
  ],
  [
    "2025 – 2026",
    "From web apps to distributed systems",
    "CarChain · Undergraduate research",
    "I built a vehicle registry that separates editable listings from ownership records. I wrote the ledger rules, connected them to an API and tested transfers and duplicate registrations.",
  ],
  [
    "2024 – 2025",
    "Learning backend development",
    "BlogHub and StreamBuzz · Independent projects",
    "Building a blog editor led me to authentication and file storage. On StreamBuzz, I worked on what happens when an upload fails halfway through.",
  ],
  [
    "2024",
    "Frontend development",
    "Responsive layouts · JavaScript · React",
    "I built responsive layouts, a social media dashboard and a to-do app with React and Redux Toolkit. I also completed all 30 days of a JavaScript coding challenge.",
  ],
];

const skills = [
  [
    FiServer,
    "Backend",
    "Node.js, Express, REST APIs, JWT authentication and role-based access",
  ],
  [FiDatabase, "Data", "MongoDB, Mongoose, SQL, Appwrite and Cloudinary"],
  [
    FiBox,
    "Distributed systems",
    "Hyperledger Fabric, JavaScript chaincode, Docker, Linux and Git",
  ],
  [
    FiCode,
    "Frontend",
    "JavaScript, React, Redux Toolkit, Tailwind CSS and Vite",
  ],
];

export default function Background() {
  return (
    <>
      <section id="about" className="split">
        <div>
          <p className="label">02 / About me</p>
          <h2>
            My path<span>.</span>
          </h2>
          <p>
            One of my first web apps was a blog editor. By my final year, I was
            working on a problem facing used-car buyers in Pakistan. How do you
            check that the seller actually owns the car?
          </p>
          <p>
            I built CarChain to explore that problem. Now I’m interested in how
            distributed systems keep records consistent when part of the system
            fails.
          </p>
          <a className="recognition-link" href="#achievements">
            View achievements <FiArrowDown />
          </a>
          <a
            href="./Resume_Barkat_Ali.pdf"
            download="Resume_Barkat_Ali.pdf"
            id="resume"
            className="outline"
          >
            <FiDownload /> Download Resume
          </a>
        </div>
        <ol id="experience">
          {milestones.map(([date, title, place, description]) => (
            <li key={title}>
              <p className="meta">{date}</p>
              <h3>{title}</h3>
              <p className="place">{place}</p>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <Achievements />
      <section id="skills">
        <p className="label">04 / Skills</p>
        <h2>
          My toolkit<span>.</span>
        </h2>
        <div className="tools">
          {skills.map(([icon, title, description]) => {
            const Icon = icon;
            return (
              <div key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
