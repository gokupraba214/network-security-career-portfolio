import {
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  MapPin,
} from "lucide-react";

export function AboutSection() {
  return (
    <section className="section-shell" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">01 / Academic background</p>
        <h2 id="about-title">
          My Academic Background, Interests and Career Direction
        </h2>
        <p>
          I am studying software development and building on enterprise IT
          operations experience as I move toward cloud infrastructure and
          secure delivery.
        </p>
      </div>
      <div className="about-grid">
        <article className="info-panel">
          <h3>Academic background</h3>
          <p>
            Bachelor of Computer Science (Software Development) with Honours
            at Universiti Sultan Zainal Abidin (UniSZA). Semester 5 was the
            latest reported status; expected graduation is 2028.
          </p>
          <h3>Career direction</h3>
          <p>
            My initial target is Cloud Engineer, focused on cloud
            infrastructure and operations. Over time, I plan to build toward
            DevOps with a DevSecOps focus, including secure CI/CD, automation
            and deployment security.
          </p>
        </article>
        <article className="info-panel">
          <h3>Interests and experience</h3>
          <p>
            My previous IT Specialist role developed transferable experience
            in troubleshooting, monitoring, incident handling, networking
            fundamentals and identity administration. It was enterprise IT
            support experience, not cloud engineering work.
          </p>
          <div className="interest-list" aria-label="Areas of interest">
            <span>Cloud infrastructure</span>
            <span>Networking</span>
            <span>Secure operations</span>
            <span>Automation</span>
            <span>DevSecOps</span>
          </div>
        </article>
      </div>

      <div className="employment-heading">
        <div>
          <p className="eyebrow">Professional experience</p>
          <h3>Employment timeline</h3>
        </div>
        <p>
          Owner-reported experience; prior IT work is not presented as cloud
          engineering.
        </p>
      </div>

      <ol className="employment-timeline">
        <li className="employment-timeline-item">
          <span className="employment-timeline-marker" aria-hidden="true">
            <Code2 size={18} />
          </span>
          <article className="employment-card">
            <div className="employment-card-heading">
              <div>
                <p className="eyebrow">March 2021 – July 2021</p>
                <h4>Web Developer Intern</h4>
                <p className="employment-company">Bluedale Group of Companies</p>
              </div>
              <span className="employment-icon" aria-hidden="true">
                <Code2 size={22} />
              </span>
            </div>
            <div className="employment-meta">
              <span>
                <MapPin size={15} aria-hidden="true" />
                Petaling, Selangor, Malaysia
              </span>
            </div>
            <p className="employment-summary">
              Worked with one other developer in a two-person team on a web
              application providing guides to tourism destinations in Malaysia.
              Contributed to development, improvement, testing and
              implementation; this was collaborative work, not a solo-built
              application.
            </p>
            <div className="employment-tags" aria-label="Technologies used">
              {["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"].map(
                (technology) => (
                  <span key={technology}>{technology}</span>
                ),
              )}
            </div>
          </article>
        </li>

        <li className="employment-timeline-item">
          <span className="employment-timeline-marker" aria-hidden="true">
            <BriefcaseBusiness size={18} />
          </span>
          <article className="employment-card">
            <div className="employment-card-heading">
              <div>
                <p className="eyebrow">November 2021 – September 2024</p>
                <h4>Information Technology Specialist</h4>
                <p className="employment-company">Micron Technology</p>
              </div>
              <span className="employment-icon" aria-hidden="true">
                <BriefcaseBusiness size={22} />
              </span>
            </div>
            <div className="employment-meta">
              <span>
                <MapPin size={15} aria-hidden="true" />
                Penang, Malaysia
              </span>
              <span>
                <CalendarDays size={15} aria-hidden="true" />
                Enterprise IT operations
              </span>
            </div>
            <ul className="employment-responsibilities">
              <li>
                Applied incident-management processes; monitored Remedy queues
                and Patrol or similar IT alerts, including cases escalated by
                analysts.
              </li>
              <li>
                Used troubleshooting guides and knowledge-base articles to
                restore services where possible, escalated cases to appropriate
                support levels within operational timeframes, and ensured
                incidents were properly closed.
              </li>
              <li>
                Supported Major Incident and IT ERT activities, helped maintain
                end-user service, and guided analysts through troubleshooting
                while sharing knowledge with the team.
              </li>
            </ul>
            <div className="employment-tags" aria-label="Tools and work areas">
              {[
                "ServiceNow / Remedy",
                "IT monitoring",
                "Remote troubleshooting",
                "DNS / DHCP / IP",
                "Active Directory",
                "User accounts",
              ].map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
            <div className="employment-achievement">
              <BadgeCheck size={19} aria-hidden="true" />
              <div>
                <strong>T1 → T2 progression · owner-reported</strong>
                <p>
                  Officially progressed from T1 to T2 based on performance,
                  experience and project contributions; consistently achieved
                  assigned KPIs. I was approaching T3 before resigning, but did
                  not attain T3. No certificate or formal award is claimed.
                </p>
              </div>
            </div>
          </article>
        </li>
      </ol>
    </section>
  );
}
