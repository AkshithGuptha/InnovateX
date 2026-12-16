import { ArrowRightIcon, BookOpenIcon } from './Icons';
import './Hero.css';

const Hero = ({ featuredIssue, onReadIssue }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="gradient-sphere sphere-1" />
        <div className="gradient-sphere sphere-2" />
        <div className="grid-overlay" />
      </div>

      <div className="container hero-container fade-in">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span>Volume 01 &middot; Fall 2026 Edition Out Now</span>
          </div>

          <h1 className="hero-title">
            <span className="accent">Innovate</span>X
          </h1>
          <p className="hero-tagline">
            Exploring tomorrow&apos;s breakthroughs in AI, materials, and human ingenuity today.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onReadIssue(featuredIssue)}
            >
              <BookOpenIcon />
              Read Latest Issue
            </button>
            <a href="#articles" className="btn btn-outline">
              Explore Articles
              <ArrowRightIcon />
            </a>
          </div>

          <div className="hero-highlights">
            <div>
              <strong>50+</strong>
              <span>Partner Labs</span>
            </div>
            <span className="hero-divider" aria-hidden="true" />
            <div>
              <strong>12k+</strong>
              <span>Monthly Readers</span>
            </div>
            <span className="hero-divider" aria-hidden="true" />
            <div>
              <strong>Peer-Reviewed</strong>
              <span>STEM Journalism</span>
            </div>
          </div>
        </div>

        <div className="hero-featured-issue">
          <button
            type="button"
            className="issue-card-3d"
            onClick={() => onReadIssue(featuredIssue)}
            aria-label={`Open ${featuredIssue.title} issue reader`}
          >
            <div className="issue-cover">
              <div className="cover-artwork" style={{ background: featuredIssue.gradient }}>
                <div className="cover-top-row">
                  <span className="cover-masthead">INNOVATEX QUARTERLY</span>
                  <span className="cover-vol">NO. {featuredIssue.number}</span>
                </div>

                <div className="cover-center">
                  <div className="cover-orb" />
                  <h2>{featuredIssue.title}</h2>
                  <p className="cover-subtitle">{featuredIssue.subtitle}</p>
                </div>

                <div className="cover-stories">
                  {featuredIssue.highlights.map((item) => (
                    <span key={item} className="cover-story-line">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="issue-badge">Featured Issue</div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
