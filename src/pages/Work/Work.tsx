import SEO from '../../components/SEO'

const areas = [
  {
    title: 'Frontend architecture',
    tagline:
      'Designing scalable UI foundations that teams and products can build on with confidence.',
    label: 'My work includes:',
    items: [
      'Building reusable and predictable component systems',
      'Designing frontend architecture for large-scale applications',
      'Creating configuration-driven UI platforms',
      'Supporting coexistence between React and Angular applications',
      'Improving maintainability through modular and responsibility-driven design',
      'Preserving backward compatibility while evolving systems over time',
    ],
    note: 'I focus on creating frontend structures that reduce engineering friction and enable teams to move faster without sacrificing quality or consistency.',
  },
  {
    title: 'Data-intensive interfaces',
    tagline: 'Building interfaces that simplify complex data and workflows.',
    label: 'I have worked extensively on:',
    items: [
      'Analytical dashboards and operational workflows',
      'Large tables and data-heavy user interfaces',
      'Lineage and relationship visualisations',
      'Persona-based user experiences',
      'Permission-aware UI systems',
      'Async workflows and state-heavy applications',
    ],
    note: 'My goal is always the same: translate complex systems into interfaces that feel intuitive, predictable, and usable.',
  },
  {
    title: 'Design systems & reusability',
    tagline:
      'Creating shared UI foundations that improve consistency across products and teams.',
    label: 'This includes:',
    items: [
      'Reusable component libraries',
      'Shared interaction patterns',
      'Frontend standards and UI consistency',
      'Collaboration with UX teams on scalable design patterns',
      'Improving developer experience through reusable abstractions',
    ],
    note: 'I believe strong UI systems are not just about visuals — they are engineering platforms that improve reliability and velocity across the organisation.',
  },
  {
    title: 'Engineering practices',
    tagline: 'Investing in long-term system health and maintainability.',
    label: 'I care deeply about:',
    items: [
      'Clear naming conventions and code organisation',
      'Readable, maintainable frontend architecture',
      'Technical debt reduction',
      'Code review quality and engineering standards',
      'Backward compatibility and safe migrations',
      'Removing legacy complexity without disrupting teams or customers',
    ],
    note: 'A large part of my work involves simplifying systems that have grown complex over time while ensuring stability for existing users and engineering teams.',
  },
  {
    title: 'How I approach problems',
    tagline: 'I prefer simple solutions over clever ones.',
    label: 'When working on frontend systems, I usually focus on:',
    items: [
      'Breaking large problems into smaller, understandable parts',
      'Building abstractions only when they provide clear value',
      'Reducing unnecessary coupling between systems',
      'Designing for long-term evolution, not just immediate delivery',
      'Keeping systems understandable for future engineers',
    ],
    note: 'I believe frontend engineering is not only about building interfaces — it is about creating systems that teams can confidently extend and maintain over time.',
  },
]

export default function Work() {
  return (
    <>
      <SEO
        title="Work | Rupam Datta | Frontend Architecture & UI Systems"
        description="Frontend architecture, scalable UI systems, design systems, and data-intensive interfaces built across enterprise platforms using React, Angular, and TypeScript with a focus on maintainability, correctness, and long-term system health."
        fullUrl="https://www.rupamdatta.com/work"
      />

      <header className="page-header">
        <p className="eyebrow">Work</p>
        <h1>Scalable frontend systems for complex products.</h1>
        <p className="lead">
          My work focuses on building scalable frontend systems for complex
          enterprise products across on-prem, hybrid, and cloud environments. I
          specialise in frontend architecture, reusable UI platforms, and
          data-intensive interfaces where correctness, consistency, and
          long-term maintainability are critical.
        </p>
        <p className="lead">
          Over the years, I have worked on platform-critical initiatives
          including permission-driven UI systems, onboarding workflows tied to
          evolving platform architectures, visualization-driven interfaces, and
          cross-framework frontend systems spanning React and Angular
          applications.
        </p>
      </header>

      {areas.map((area) => (
        <section className="section section--split" key={area.title}>
          <div>
            <h2>{area.title}</h2>
            <p className="section__intro">{area.tagline}</p>
          </div>
          <div>
            <p className="list-label">{area.label}</p>
            <ul className="list">
              {area.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="section__note">{area.note}</p>
          </div>
        </section>
      ))}

      {/* <section className="section">
        <p>
          For smaller experiments and focused builds, visit{' '}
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
