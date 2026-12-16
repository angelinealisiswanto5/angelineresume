const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
const skills = [
  {
    skill: "Mandarin",
    details:
      "Joined an Indonesian student body organization based in China. In charge of connecting Indonesian students and alumni studying or studied in China through a networking platform. Collaborated with the organization branch in Shenzhen to make a business competition for University students in China",
  },
];

const education = [
  {
    GraduationYear: "2025",
    Institution: "Sekolah Bogor Raya",
    Major: "International Baccalaureate program ",
    Merit: "-",
  },
  {
    GraduationYear: "2026",
    Institution: "East China Normal University(华东师范大学)",
    Major: "Chinese Intensive Program ",
    Merit: "-",
  },
  {
    GraduationYear: "2027",
    Institution: "East China Normal University(华东师范大学)",
    Major: "Pre Advanced Business Chinese Program ",
    Merit: "-",
  }
];
const experiences = [
  {
    period: "SEPTEMBER 2025 — JUNE 2026",
    role: "Member of the Competency and Venture department",
    company: "Perhimpunan Persahabatan Indonesia Tiongkok (PPIT)",
    details:
      "Joined an Indonesian student body organization based in China. In charge of connecting Indonesian students and alumni studying or studied in China through a networking platform. Collaborated with the organization branch in Shenzhen to make a business competition for University students in China",
  },
  {
    period: "MAY 2024 — JUNE 2025",
    role: "Leader & Founder",
    company: "COOKIE FUND",
    details:
      "Established Cookie fund, a fundraising organization aiming to provide financial support to humanitarian aid organization. Led the organization (includes recruitment and management) Manage planning and donatios. Accomplished to raise 3 million rupiah.",
  },
  {
    period: " SEPTEMBER 2024",
    role: "Intern",
    company: "PT.Furnimart Mebelindo Sakti",
    details:
      "Assisting with budgeting and financial report analysis 2 Weeks of practical experience",
  },
  {
    period: " JULY 2022 - JUNE 2023",
    role: "President",
    company: "Bye Bye Plastic Bag",
    details:
      "Led the organization as the president of the organization. Started campaigns about no-plastic and less-plastic movements. Collaborate with a trash bank to renew recyclable waste",
  },
];

function NavigationLinks() {
  return (
    <>
      {navigation.map((item) => (
        <a key={item.label} href={item.href}>
          {item.label}
        </a>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Angeline, home">
          <span className="wordmark-mark">A.</span>
          <span className="wordmark-name">Angeline</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks />
        </nav>

        <a className="header-cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            <NavigationLinks />
          </nav>
        </details>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy" id="about">
          <p className="eyebrow"><span /> AVAILABLE FOR SELECT PROJECTS</p>
          <h1>
            Keep
            <br />
            Moving <span>Forward</span>
            
           
          </h1>
          <p className="hero-description">
            I&apos;m Angeline, I&apos;m studying biomedical science undergraduate degree in Hongkong/China and 
            is interested in entering the cosmetics/skincare industry.
          </p>
          <a className="text-link" href="#work">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
        </div>

        <a className="feature-card" id="work" href="#contact" aria-label="Get in touch about a project">
          <div className="card-topline">
            <span>This is me</span>
            <span>5 August,2006 </span>
          </div>
          <div className="artwork" aria-hidden="true">
            <div className="artwork-orbit orbit-one" />
            <div className="artwork-orbit orbit-two" />
            <div className="artwork-disc" />
            <span className="artwork-caption"></span>
          </div>
          <div className="card-bottomline">
            <span>Angeline Alisiswanto Fransiscus</span>
            <span className="round-arrow" aria-hidden="true">↗</span>
          </div>
        </a>
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-heading">
          <div>
            <p className="section-eyebrow">A LITTLE ABOUT MY JOURNEY</p>
            <h2>Experience</h2>
          </div>
          <div className="experience-counter" aria-label={`${experiences.length} experience entries`}>
            <span className="counter-number">{String(experiences.length).padStart(2, "0")}</span>
            <span className="counter-label">CAREER<br />CHAPTERS</span>
          </div>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.role}>
              <span className="experience-index">0{index + 1}</span>
              <p className="experience-period">{experience.period}</p>
              <div className="experience-role">
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
              </div>
              <p className="experience-details">{experience.details}</p>
            </article>
          ))}
        </div>
        
      </section>
      <section className="experience-section" id="education">
        <div className="experience-heading">
          <div>
            <p className="section-eyebrow">WHERE I&apos;VE STUDIED</p>
            <h2>Education</h2>
          </div>
          <div className="experience-counter" aria-label={`${education.length} education entries`}>
            <span className="counter-number">{String(education.length).padStart(2, "0")}</span>
            <span className="counter-label">EDUCATION<br />BACKGROUND</span>
          </div>
        </div>

        <div className="experience-list">
          {education.map((edu, index) => (
            <article className="experience-item" key={edu.Major}>
              <span className="experience-index">0{index + 1}</span>
              <p className="experience-period">{edu.GraduationYear}</p>
              <div className="experience-role">
                <h3>{edu.Major}</h3>
                <p>{edu.Merit}</p>
              </div>
              <p className="experience-details">{edu.Institution}</p>
            </article>
          ))}
        </div>
        
      </section>
      <section className="experience-section" id="skills">
        <div className="experience-heading">
          <div>
            <p className="section-eyebrow">HERE&apos;S MY SKILL SET</p>
            <h2>Skills</h2>
          </div>
          <div className="experience-counter" aria-label={`${skills.length} skill entries`}>
            <span className="counter-number">{String(skills.length).padStart(2, "0")}</span>
            <span className="counter-label">SKILL<br />SET</span>
          </div>
        </div>

        <div className="experience-list">
          {skills.map((data, index) => (
            <article className="experience-item" key={data.skill}>
              <span className="experience-index">0{index + 1}</span>
              <div className="experience-role">
                <h3>{data.skill}</h3>
              </div>
              <p className="experience-details">{data.details}</p>
            </article>
          ))}
        </div>
        
      </section>

      <footer className="page-footer" id="contact">
        <span>Base in Shanghai</span>
        <a href="mailto:Angelinealisiswanto5@gmail.com"> Angelinealisiswanto5@gmail.com<span aria-hidden="true">↗</span></a>
        <span>© 2026 ANGELINE</span>
      </footer>
    </main>
  );
}
