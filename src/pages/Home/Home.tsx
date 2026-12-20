import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'
import { trackEvent } from '../../analytics'
import { AnalyticsEvent } from '../../AnalyticsEvent'
import SEO from '../../components/SEO'

const focusAreas = [
  {
    title: 'Frontend architecture for complex systems',
    text: 'Designing UI foundations that scale across teams, products, and evolving platform architectures.',
  },
  {
    title: 'Design systems & reusable UI platforms',
    text: 'Building predictable, reusable component systems that improve consistency and development velocity.',
  },
  {
    title: 'Data-intensive and visualization-driven UIs',
    text: 'Translating complex data relationships into clear, usable interfaces.',
  },
  {
    title: 'Long-term system health',
    text: 'Ensuring maintainability, backward compatibility, and correctness in fast-moving codebases.',
  },
]

const howIWork = [
  'Identifies the right problems to solve, not just the obvious ones',
  'Drives architecture decisions across frontend systems',
  'Partners closely with product, UX, and backend teams',
  'Mentors engineers through complex problem spaces',
  'Balances speed of delivery with long-term system stability',
]

const whatICareAbout = [
  'Turning complex requirements into simple, scalable UI architecture',
  'Building systems that other engineers can easily understand and extend',
  'Maintaining correctness in permission-driven and high-risk workflows',
  'Reducing technical debt while preserving backward compatibility',
  'Creating UI platforms that enable teams, not slow them down',
]

export default function Home() {
  return (
    <>
      <SEO
        title="Rupam Datta | Senior Staff Software Engineer | Frontend Architecture"
        description="Senior Staff Software Engineer with 18+ years of experience building scalable frontend systems using React, Angular, and TypeScript. Specialised in frontend architecture, design systems, and data-intensive enterprise applications."
        fullUrl="https://www.rupamdatta.com/"
      />

      <section className="hero">
        <p className="eyebrow">
          Senior Staff Software Engineer — Frontend Architecture & UI Systems
        </p>
        <h1>Frontend systems that scale.</h1>

        <p className="lead">
          I design and build scalable frontend systems for complex, data-driven
          platforms. With 18+ years of experience across enterprise products, I
          focus on frontend architecture, design systems, and data-intensive UIs
          where correctness, consistency, and long-term maintainability are
          critical.
        </p>
        <p className="lead">
          My work spans on-prem, hybrid, and cloud environments, building UI
          foundations that teams and products scale on top of. I specialise in
          simplifying complex systems while preserving backward compatibility
          and protecting existing customers.
        </p>

        <div className="hero__actions">
          <Link to="/work" className="button">
            View work
          </Link>
          <a
            href="/resume-rupam-datta.pdf"
            download
            className="link"
            onClick={() =>
              trackEvent(AnalyticsEvent.ResumeDownload, 'engagement', 'home')
            }
          >
            <Download size={18} /> Download Resume
          </a>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">What I focus on</p>
        <div className="grid-2">
          {focusAreas.map((item) => (
            <div className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2>How I work</h2>
          <p className="section__intro">
            I work as a senior individual contributor who:
          </p>
        </div>
        <ul className="list">
          {howIWork.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section section--split">
        <div>
          <h2>What I care about</h2>
        </div>
        <ul className="list">
          {whatICareAbout.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* <section className="section">
        <p>
          I also experiment with UI patterns and smaller focused builds. You can
          explore those at{' '}
          <a
            href="https://mydemos.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            mydemos.co.in
          </a>
          .
        </p>
      </section> */}
    </>
  )
}
