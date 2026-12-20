import SEO from '../../components/SEO'

const philosophy = [
  'Good coding standards are foundational to scalable systems',
  'Simplicity is usually the hardest — and most valuable — outcome',
  'Reusable systems reduce long-term engineering friction',
  'Frontend engineering requires both product thinking and technical depth',
  'Maintainability and correctness matter as much as feature delivery',
]

const enjoyWorkingOn = [
  'Frontend architecture and platform design',
  'Reusable component systems and design systems',
  'Cross-framework frontend strategies',
  'Complex data visualisation and workflow-driven interfaces',
  'Technical debt reduction and long-term system health',
  'Mentoring engineers through architecture and implementation challenges',
]

export default function About() {
  return (
    <>
      <SEO
        title="About | Rupam Datta | Senior Staff Software Engineer"
        description="Learn more about Rupam Datta, a Senior Staff Software Engineer focused on frontend architecture, scalable UI systems, design systems, and data-intensive enterprise applications built with React, Angular, and TypeScript."
        fullUrl="https://www.rupamdatta.com/about"
      />

      <header className="page-header">
        <p className="eyebrow">About</p>
        <h1>Large-scale frontend, built to last.</h1>
        <p className="lead">
          I am a Senior Staff Software Engineer with 18+ years of experience
          building large-scale frontend systems for enterprise products across
          on-prem, hybrid, and cloud environments.
        </p>
      </header>

      <section className="section section--split">
        <div>
          <h2>Background</h2>
        </div>
        <div className="prose">
          <p>
            My work focuses on frontend architecture, design systems, and
            data-intensive user interfaces where correctness, consistency, and
            long-term maintainability are critical. Over the years, I have
            worked extensively with React, Angular, and TypeScript, designing UI
            foundations that teams and products scale on top of.
          </p>
          <p>
            Across companies such as Acceldata, Cloudera, and Citrix, I have
            contributed to platform-critical initiatives including
            permission-driven UI systems, persona-based workflows, design
            systems, onboarding experiences, and visualization-driven interfaces
            for complex data platforms.
          </p>
          <p>
            I specialise in simplifying complex systems while preserving
            backward compatibility and protecting existing customers. Much of my
            work involves breaking down large problem spaces into clean,
            reusable, and maintainable frontend architecture that can evolve
            over time without creating unnecessary operational risk.
          </p>
          <p>
            What has changed at this stage of my career is the scope of impact.
            I focus not only on building systems, but also on identifying the
            right problems, driving architectural decisions, improving
            engineering standards, and helping teams scale effectively.
          </p>
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2>Engineering philosophy</h2>
        </div>
        <ul className="list">
          {philosophy.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section section--split">
        <div>
          <h2>How I work</h2>
        </div>
        <div className="prose">
          <p>
            I work as a senior individual contributor who collaborates closely
            with product, UX, and backend teams to deliver production-ready
            systems that scale with both the product and the organisation.
          </p>
          <div>
            <p className="list-label">I enjoy working on:</p>
            <ul className="list">
              {enjoyWorkingOn.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2>Looking ahead</h2>
        </div>
        <div className="prose">
          <p>
            I am currently working as a Senior Staff Engineer, contributing to
            frontend architecture and scalable UI systems for large-scale data
            reliability platforms. I am interested in roles where I can continue
            influencing technical direction, driving frontend strategy,
            mentoring engineers, and building systems that enable teams to move
            faster with confidence.
          </p>
        </div>
      </section>
    </>
  )
}
