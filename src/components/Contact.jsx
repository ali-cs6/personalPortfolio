import { FiArrowUpRight, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'

export default function Contact() {
  return (
    <section id="contact" className="split">
      <div>
        <p className="label">05 / Contact</p>
        <h2>Let’s talk<span>.</span></h2>
        <p>Working on a backend problem or looking for a developer? Tell me what you’re building.</p>
        <address>
          <a href="mailto:alicode6.cs@gmail.com">alicode6.cs@gmail.com <FiArrowUpRight /></a>
          <div className="row">
            <a href="https://www.linkedin.com/in/alicode6"><FiLinkedin /> LinkedIn</a>
            <a href="https://github.com/ali-cs6"><FiGithub /> GitHub</a>
          </div>
        </address>
      </div>
      <form method="post">
        <label>Name<input name="from_name" autoComplete="name" required /></label>
        <label>Email<input name="from_email" type="email" autoComplete="email" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="button" disabled>Send message <FiSend /></button>
        <div role="status" />
        <noscript>Please use the email link to contact me without JavaScript.</noscript>
      </form>
    </section>
  )
}
