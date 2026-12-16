import { BookOpenIcon, DownloadIcon } from './Icons';
import './Issues.css';

const Issues = ({ issues, onReadIssue, onDownloadIssue }) => {
  return (
    <section className="issues section-padding" id="issues">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Publications</span>
          <h2 className="section-title">
            Magazine <span>Issues</span>
          </h2>
          <p className="section-subtitle">
            Browse our quarterly editions. Read the interactive table of contents or download an edition brief.
          </p>
        </div>

        <div className="issues-grid">
          {issues.map((issue) => (
            <article
              key={issue.id}
              className={`issue-card ${issue.featured ? 'featured' : ''}`}
            >
              <div className="issue-card-image">
                <div
                  className="issue-cover-graphic"
                  style={{ background: issue.gradient }}
                >
                  <div className="issue-cover-top">
                    <span>VOL. {issue.number}</span>
                    <span>{issue.pages} PAGES</span>
                  </div>
                  <div className="issue-cover-title">
                    <span>InnovateX</span>
                    <strong>{issue.title}</strong>
                  </div>
                </div>
              </div>

              <div className="issue-card-content">
                <div className="issue-meta">
                  <span className="issue-date">{issue.date}</span>
                  {issue.featured && <span className="badge">Latest</span>}
                </div>
                <h3>{issue.title}</h3>
                <p>{issue.desc}</p>

                <ul className="issue-mini-highlights">
                  {issue.highlights.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="issue-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onReadIssue(issue)}
                  >
                    <BookOpenIcon />
                    Read Issue
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => onDownloadIssue(issue)}
                  >
                    <DownloadIcon />
                    Brief
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Issues;
