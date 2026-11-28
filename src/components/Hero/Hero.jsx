import { PROFILE_DATA, CORE_SKILLS, SKILL_MATRIX } from '../../data';
import './Hero.css';

/**
 * Home page featuring the developer introduction, display picture (DP),
 * core technical stack, and a structured skills proficiency table.
 */
export function Hero({ onNavigate }) {
  return (
    <>
      <section id="home" className="hero section">
        <div className="container hero__layout">
          <div className="hero__content">
            <div className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>{PROFILE_DATA.availability}</span>
            </div>

            <h1 className="hero__title">
              Hi, I&apos;m{' '}
              <span className="hero__highlight">{PROFILE_DATA.fullName}</span>.
              <br />
              {PROFILE_DATA.role}.
            </h1>

            <p className="hero__tagline">{PROFILE_DATA.tagline}</p>
            <p className="hero__bio">{PROFILE_DATA.bio}</p>

            <div className="hero__actions">
              <a
                href="/projects"
                className="btn btn--primary"
                onClick={(event) => onNavigate(event, '/projects')}
              >
                Explore Projects
              </a>
              <a
                href="/contact"
                className="btn btn--secondary"
                onClick={(event) => onNavigate(event, '/contact')}
              >
                Get in Touch
              </a>
            </div>
          </div>

          <aside className="hero__panel" aria-label="Profile and core technical stack">
            <div className="hero__panel-header">
              <span className="hero__panel-dot hero__panel-dot--red" aria-hidden="true" />
              <span className="hero__panel-dot hero__panel-dot--amber" aria-hidden="true" />
              <span className="hero__panel-dot hero__panel-dot--green" aria-hidden="true" />
              <span className="hero__panel-title">profile.config.js</span>
            </div>
            <div className="hero__panel-body">
              <div className="hero__identity">
                {PROFILE_DATA.avatarUrl ? (
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt={PROFILE_DATA.avatarAlt || PROFILE_DATA.fullName}
                    className="hero__avatar"
                    width="72"
                    height="72"
                  />
                ) : (
                  <div className="hero__avatar-fallback" aria-hidden="true">
                    {PROFILE_DATA.initials}
                  </div>
                )}
                <div>
                  <p className="hero__identity-name">{PROFILE_DATA.fullName}</p>
                  <p className="hero__identity-role">{PROFILE_DATA.role}</p>
                </div>
              </div>

              <p className="hero__panel-label">Core Technologies</p>
              <ul className="hero__skills">
                {CORE_SKILLS.map((skill) => (
                  <li key={skill} className="hero__skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
              <div className="hero__meta">
                <div>
                  <span className="hero__meta-key">Location</span>
                  <span className="hero__meta-value">{PROFILE_DATA.location}</span>
                </div>
                <div>
                  <span className="hero__meta-key">Focus</span>
                  <span className="hero__meta-value">{PROFILE_DATA.focus}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="skills-table-heading">
        <div className="container">
          <header className="section__header">
            <span className="section__eyebrow">Technical Overview</span>
            <h2 id="skills-table-heading" className="section__title">
              Skills &amp; Proficiency Matrix
            </h2>
            <p className="section__subtitle">
              Structured summary of core web technologies, proficiency levels,
              and hands-on project experience.
            </p>
          </header>

          <div className="skills-table-wrapper">
            <table className="skills-table">
              <thead>
                <tr>
                  <th scope="col">Domain</th>
                  <th scope="col">Technologies &amp; Concepts</th>
                  <th scope="col">Proficiency</th>
                  <th scope="col">Experience</th>
                </tr>
              </thead>
              <tbody>
                {SKILL_MATRIX.map((row) => (
                  <tr key={row.category}>
                    <td className="skills-table__domain">{row.category}</td>
                    <td>{row.technologies}</td>
                    <td>
                      <span className="skills-table__badge">{row.proficiency}</span>
                    </td>
                    <td className="skills-table__exp">{row.experience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
