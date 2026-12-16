import { CompassIcon, TargetIcon } from './Icons';
import './About.css';

const STATS = [
  { value: '50+', label: 'Partner Universities', accent: false },
  { value: '12k', label: 'Monthly Readers', accent: false },
  { value: '200+', label: 'Student Contributors', accent: false },
  { value: '#1', label: 'Campus STEM Mag', accent: true }
];

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-eyebrow">About InnovateX</span>
            <h2 className="section-title">
              The Future, <span>Unpacked.</span>
            </h2>
            <p className="lead">
              InnovateX is a digital publication exploring the intersection of engineering,
              artificial intelligence, climate hardware, and human ingenuity.
            </p>

            <div className="mission-vision">
              <div className="mv-card">
                <div className="mv-icon">
                  <CompassIcon />
                </div>
                <div>
                  <h3>Our Vision</h3>
                  <p>
                    To be the leading voice for student innovation, peer-reviewed research, and
                    emerging technologies shaping tomorrow&apos;s world.
                  </p>
                </div>
              </div>

              <div className="mv-card">
                <div className="mv-icon">
                  <TargetIcon />
                </div>
                <div>
                  <h3>Our Mission</h3>
                  <p>
                    To translate complex breakthroughs into clear, rigorous stories and connect a
                    global community of builders and researchers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="stats-grid">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className={`stat-card ${stat.accent ? 'accent-bg' : ''}`}
                >
                  <span className="stat-number">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
