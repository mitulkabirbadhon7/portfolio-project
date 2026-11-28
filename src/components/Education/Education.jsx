import { EDUCATION_LIST } from '../../data';
import { GraduationCapIcon } from '../Icons/Icons';
import './Education.css';

/**
 * Education segment presenting academic degrees, certifications,
 * honors, and relevant coursework in a structured timeline layout.
 */
export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">02 / Education</span>
          <h2 className="section__title">Academic Background</h2>
          <p className="section__subtitle">
            Formal computer science training, honors coursework, and specialized
            frontend engineering credentials.
          </p>
        </header>

        <ol className="education__timeline">
          {EDUCATION_LIST.map((entry) => (
            <li key={entry.id} className="education-card">
              <div className="education-card__marker" aria-hidden="true">
                <GraduationCapIcon size={18} />
              </div>

              <div className="education-card__content">
                <div className="education-card__header">
                  <div>
                    <h3 className="education-card__degree">{entry.degree}</h3>
                    <p className="education-card__institution">
                      {entry.institution} &middot; {entry.location}
                    </p>
                  </div>

                  <div className="education-card__badges">
                    <span className="education-card__period">
                      {entry.period}
                    </span>
                    <span className="education-card__gpa">
                      GPA: {entry.gpa}
                    </span>
                  </div>
                </div>

                {entry.honors && (
                  <p className="education-card__honors">{entry.honors}</p>
                )}

                <p className="education-card__description">
                  {entry.description}
                </p>

                <div className="education-card__coursework">
                  <span className="education-card__coursework-label">
                    Relevant Coursework:
                  </span>
                  <ul className="education-card__coursework-list">
                    {entry.coursework.map((course) => (
                      <li key={course} className="education-card__course-chip">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
