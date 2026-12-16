import { LinkedInIcon, MailIcon, XIcon } from './Icons';
import './Team.css';

const Team = ({ members, onCopyEmail }) => {
  return (
    <section className="team section-padding" id="team">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Editorial Board</span>
          <h2 className="section-title">
            The <span>Editorial Team</span>
          </h2>
          <p className="section-subtitle">
            Meet the researchers, designers, and engineers guiding InnovateX.
          </p>
        </div>

        <div className="team-grid">
          {members.map((member) => (
            <article key={member.id} className="team-card">
              <div className="member-photo">
                <div className="photo-placeholder">{member.initials}</div>
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <span className="member-beat">{member.beat}</span>
                <p className="member-bio">{member.bio}</p>

                <div className="member-socials">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    title="LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on X`}
                    title="X"
                  >
                    <XIcon />
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopyEmail(member.email, member.name)}
                    aria-label={`Copy email for ${member.name}`}
                    title={`Copy ${member.email}`}
                  >
                    <MailIcon />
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

export default Team;
