import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div>
          <p className="eyebrow">Network Security Career Portfolio</p>
          <h1 id="hero-title">GOKULNATH</h1>
          <p className="hero-title">
            Cloud Infrastructure <span aria-hidden="true">·</span> DevOps{" "}
            <span aria-hidden="true">·</span> Network Security
          </p>
          <p className="hero-copy">
            Building a foundation in cloud infrastructure, networking and
            secure operations, with a long-term focus on DevOps automation.
            My initial career goal is Cloud Engineer, growing toward a
            DevSecOps-focused DevOps path.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#about">
              Explore my profile
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/gokupraba214"
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile
            </a>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/gokulnath-prabaharan-1a95b4171/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn profile
            </a>
          </div>
        </div>
        <div className="portrait-frame">
          <Image
            src="/images/profile-gokulnath.jpg"
            alt="Portrait of Gokulnath"
            width={1024}
            height={1024}
            priority
            sizes="(max-width: 760px) 72vw, 304px"
          />
        </div>
      </div>
    </section>
  );
}
