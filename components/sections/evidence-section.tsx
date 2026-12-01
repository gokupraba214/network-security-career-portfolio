import Image from "next/image";
import {
  apiProjectEvidence,
  awsRestartEvidence,
  googleCybersecurityCourses,
} from "@/content/evidence";
import { malaysiaJobEvidence } from "@/content/job-market-evidence";
import { portfolioReferences } from "@/content/references";
import { EvidencePreview } from "@/components/interactions/evidence-preview";

function getPublicPdfPath(fileName: string) {
  return `/evidence/certifications/${encodeURIComponent(fileName)}`;
}

export function EvidenceSection() {
  return (
    <section
      className="evidence-section"
      id="evidence"
      aria-labelledby="evidence-title"
    >
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">08 / Supporting evidence and references</p>
          <h2 id="evidence-title">Work in progress, backed by real evidence</h2>
          <p>
            Project screenshots and individual course certificates are shown
            as evidence. The overall Google Cybersecurity Professional
            Certificate and AWS re/Start training remain in progress.
          </p>
        </div>

        <section className="evidence-group" id="project-evidence">
          <div className="evidence-group-heading">
            <div>
              <h3>API Testing &amp; Regression Platform</h3>
              <p>
                Personal project evidence. The project is ongoing, local-first
                and has not been presented as a completed production platform.
              </p>
            </div>
            <a
              className="evidence-link"
              href="https://github.com/gokupraba214/Automated-API-Test-Case-Generation-and-Regression-Testing-System"
              target="_blank"
              rel="noreferrer"
            >
              View project repository
            </a>
          </div>
          <div className="evidence-grid">
            {apiProjectEvidence.map((item) => (
              <article className="evidence-card" key={item.src}>
                <div className="evidence-image">
                  <EvidencePreview
                    alt={item.alt}
                    className="evidence-image-trigger"
                    height={867}
                    kind="image"
                    src={item.src}
                    title={item.title}
                    width={1832}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      width={1832}
                      height={867}
                      sizes="(max-width: 480px) 100vw, (max-width: 760px) 50vw, 33vw"
                    />
                  </EvidencePreview>
                </div>
                <div className="evidence-card-body">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="evidence-group" id="training-evidence">
          <div className="evidence-group-heading">
            <div>
              <h3>Ongoing cloud training</h3>
              <p>Training evidence, not a completed certification.</p>
            </div>
          </div>
          <article className="training-card">
            <div className="training-card-copy">
              <span className="status-label">In progress · training</span>
              <h4>{awsRestartEvidence.title}</h4>
              <p>{awsRestartEvidence.description}</p>
              <EvidencePreview
                alt={awsRestartEvidence.alt}
                className="evidence-link"
                height={867}
                kind="image"
                src={awsRestartEvidence.src}
                title={awsRestartEvidence.title}
                width={1615}
              >
                View AWS re/Start progress image
              </EvidencePreview>
            </div>
            <div className="training-card-image">
              <EvidencePreview
                alt={awsRestartEvidence.alt}
                className="training-image-trigger"
                height={867}
                kind="image"
                src={awsRestartEvidence.src}
                title={awsRestartEvidence.title}
                width={1615}
              >
                <Image
                  src={awsRestartEvidence.src}
                  alt=""
                  width={1615}
                  height={867}
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </EvidencePreview>
            </div>
          </article>
        </section>

        <section className="evidence-group" id="course-certificates">
          <div className="evidence-group-heading">
            <div>
              <h3>Google Cybersecurity course certificates</h3>
              <p>
                Six individual course certificates are available. They do not
                mean the overall Google Cybersecurity Professional Certificate
                has been completed; that program is still in progress.
              </p>
            </div>
            <span className="status-label">
              Professional Certificate · in progress
            </span>
          </div>
          <div className="evidence-grid evidence-grid-courses">
            {googleCybersecurityCourses.map((course, index) => {
              const pdfPath = getPublicPdfPath(course.fileName);

              return (
                <article className="evidence-card" key={course.fileName}>
                  <div className="evidence-card-body">
                    <span className="status-label">
                      Course {index + 1} · completed
                    </span>
                    <h4>{course.title}</h4>
                    <p>Individual course completion certificate (PDF).</p>
                    <EvidencePreview
                      className="evidence-link"
                      kind="pdf"
                      src={pdfPath}
                      title={`${course.title} certificate`}
                    >
                      View course certificate (PDF)
                    </EvidencePreview>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="evidence-group" id="career-market-evidence">
          <div className="evidence-group-heading">
            <div>
              <h3>Malaysia career-market evidence</h3>
              <p>
                Both listings were open when checked on December 2, 2026. They
                are experienced-role examples, not entry-level specifications:
                one asks for 3–6 years and the other for 4+ years of hands-on
                cloud engineering. End employers are not named; requirements
                are listing-specific. Recheck availability before relying on
                them.
              </p>
            </div>
          </div>
          <div className="market-evidence-grid">
            {malaysiaJobEvidence.map((job) => (
              <article className="market-evidence-card" key={job.href}>
                <h4>{job.title}</h4>
                <dl className="market-evidence-meta">
                  <div>
                    <dt>Employer</dt>
                    <dd>{job.employer}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{job.location}</dd>
                  </div>
                  <div>
                    <dt>Date checked</dt>
                    <dd>{job.checked}</dd>
                  </div>
                  <div>
                    <dt>Listing closes</dt>
                    <dd>{job.closing}</dd>
                  </div>
                </dl>
                <h5>Requirements stated</h5>
                <ul>
                  {job.requirements.map((requirement) => (
                    <li key={requirement}>{requirement}</li>
                  ))}
                </ul>
                <a
                  className="evidence-link"
                  href={job.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open original job advertisement ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="evidence-group" id="research-references">
          <details className="apa-reference-details">
            <summary>
              Complete APA 7 bibliography ({portfolioReferences.length} sources)
            </summary>
            <ul className="apa-reference-list">
              {portfolioReferences.map((reference) => (
                <li key={reference.href}>
                  {reference.author} ({reference.date}).{" "}
                  <em>{reference.title}</em>
                  {reference.descriptor && (
                    <> [{reference.descriptor}]</>
                  )}
                  .{reference.website && <> {reference.website}.</>}
                  {reference.retrievalDate ? (
                    <>
                      {" "}
                      Retrieved {reference.retrievalDate}, from{" "}
                      <a href={reference.href} target="_blank" rel="noreferrer">
                        {reference.href}
                      </a>
                    </>
                  ) : (
                    <>
                      {" "}
                      <a href={reference.href} target="_blank" rel="noreferrer">
                        {reference.href}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </section>
      </div>
    </section>
  );
}
