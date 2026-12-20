import { trackEvent } from '../../analytics'
import { AnalyticsEvent } from '../../AnalyticsEvent'
import SEO from '../../components/SEO'

const topics = [
  'Frontend architecture and platform engineering',
  'React, Angular, and TypeScript ecosystems',
  'Design systems and reusable UI platforms',
  'Data visualization and workflow-driven interfaces',
  'Engineering practices for large frontend codebases',
  'Mentoring and scaling frontend teams',
]

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact | Rupam Datta | Senior Staff Software Engineer"
        description="Connect with Rupam Datta for discussions around frontend architecture, scalable UI systems, React, Angular, TypeScript, design systems, and complex enterprise product engineering."
        fullUrl="https://www.rupamdatta.com/contact"
      />

      <header className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Let’s talk about frontend at scale.</h1>
        <p className="lead">
          I'm always open to conversations around frontend architecture,
          scalable UI systems, and complex product engineering challenges.
        </p>
      </header>

      <section className="section section--split">
        <div>
          <h2>Reach me</h2>
          <p className="section__intro">You can reach me here:</p>
        </div>
        <div>
          <div className="rows">
            <div className="row">
              <span>Email</span>
              <a
                href="mailto:rupam.datta01@gmail.com"
                onClick={() =>
                  trackEvent(AnalyticsEvent.EmailClick, 'engagement', 'contact')
                }
              >
                rupam.datta01@gmail.com
              </a>
            </div>
            <div className="row">
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/rupamdatta/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(
                    AnalyticsEvent.LinkedInClick,
                    'outbound',
                    'contact',
                  )
                }
              >
                www.linkedin.com/in/rupamdatta
              </a>
            </div>
            <div className="row">
              <span>GitHub</span>
              <a
                href="https://github.com/ardeezstyle"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(AnalyticsEvent.GithubClick, 'outbound', 'contact')
                }
              >
                github.com/ardeezstyle
              </a>
            </div>
          </div>
          <p className="section__note">
            Whether it's frontend platform design, design systems,
            data-intensive applications, or building maintainable systems at
            scale — I enjoy connecting with engineers, product teams, and
            organisations working on meaningful technical problems.
          </p>
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2>Topics I enjoy</h2>
          <p className="section__intro">
            I'm particularly interested in discussions around:
          </p>
        </div>
        <div>
          <ul className="list">
            {topics.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="section__note">
            You can also connect with me for collaborations, consulting
            discussions, or opportunities involving large-scale frontend systems
            and UI architecture.
          </p>
        </div>
      </section>
    </>
  )
}
