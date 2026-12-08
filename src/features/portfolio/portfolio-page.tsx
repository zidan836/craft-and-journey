import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Code2,
  Github,
  Instagram,
  Laptop2,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  certificates,
  journey,
  profile,
  projects,
  skillGroups,
  type PortfolioCertificate,
} from "@/features/portfolio/content";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const socialItems: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "Instagram", href: profile.instagram, Icon: Instagram },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="section-title" id={titleId}>
        {title}
      </h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function SocialButton({ label, href, Icon }: { label: string; href: string; Icon: LucideIcon }) {
  const isEmail = href.startsWith("mailto:");

  return (
    <Button asChild variant="ghost" size="icon" className="social-icon-button">
      <a
        href={href}
        aria-label={label}
        title={label}
        {...(!isEmail ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      >
        <Icon aria-hidden="true" />
      </a>
    </Button>
  );
}

function ContactCard({
  label,
  value,
  href,
  Icon,
  external = false,
}: {
  label: string;
  value: string;
  href: string;
  Icon: LucideIcon;
  external?: boolean;
}) {
  return (
    <a
      className="contact-card"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      <span className="contact-card-icon">
        <Icon aria-hidden="true" size={19} />
      </span>
      <span>
        <span className="contact-card-label">{label}</span>
        <span className="contact-card-value">{value}</span>
      </span>
    </a>
  );
}

function EmptyState({
  index,
  title,
  copy,
  Icon,
  href,
  linkLabel,
  className = "",
}: {
  index: string;
  title: string;
  copy: string;
  Icon: LucideIcon;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={`project-empty-state ${className}`}>
      <span className="empty-state-symbol">
        <Icon aria-hidden="true" />
      </span>
      <div>
        <span className="empty-state-index">{index}</span>
        <h3 className="empty-state-title">{title}</h3>
        <p className="empty-state-copy">{copy}</p>
      </div>
      {href && linkLabel ? (
        <a className="empty-state-link" href={href} target="_blank" rel="noreferrer noopener">
          {linkLabel} <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      ) : null}
    </div>
  );
}

function CertificatePreview({ certificate }: { certificate: PortfolioCertificate }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button asChild variant="glass" className="certificate-card h-auto px-0 py-0 text-start">
          <button type="button">
            <span className="certificate-image-wrap">
              <img
                className="certificate-image"
                src={certificate.image}
                alt={certificate.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="certificate-content">
              <span className="certificate-title">{certificate.title}</span>
              <span className="certificate-issuer">{certificate.organization}</span>
              <span className="certificate-date">{certificate.date}</span>
            </span>
          </button>
        </Button>
      </DialogTrigger>
      <DialogContent className="certificate-dialog">
        <DialogHeader>
          <DialogTitle>{certificate.title}</DialogTitle>
          <DialogDescription>
            {certificate.organization} · {certificate.date}
          </DialogDescription>
        </DialogHeader>
        <img
          className="certificate-dialog-image"
          src={certificate.image}
          alt={certificate.imageAlt}
        />
      </DialogContent>
    </Dialog>
  );
}

export function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          if (entry.target instanceof HTMLElement && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0 },
    );

    document
      .querySelectorAll<HTMLElement>(".reveal")
      .forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="portfolio-shell" id="top">
      <header className="site-header">
        <a
          className="brand-mark"
          href="#home"
          aria-label="Zaidan, back to home"
          onClick={closeMobileMenu}
        >
          <span className="brand-symbol" aria-hidden="true">
            Z.
          </span>
          <span>{profile.displayName}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`site-nav-link${activeSection === item.id ? " is-active" : ""}`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <Button asChild variant="electric" size="sm" className="desktop-talk">
            <a href="#contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            className="mobile-menu-toggle"
            variant="glass"
            size="icon"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {mobileMenuOpen ? (
          <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`site-nav-link${activeSection === item.id ? " is-active" : ""}`}
                href={`#${item.id}`}
                onClick={closeMobileMenu}
              >
                {item.label}
              </a>
            ))}
            <Button asChild variant="electric" className="mobile-talk-link">
              <a href="#contact" onClick={closeMobileMenu}>
                Let’s talk <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </nav>
        ) : null}
      </header>

      <main>
        <section
          className="hero-section page-wrap reveal is-visible"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy reveal is-visible">
            <div className="availability">
              <span className="availability-dot" aria-hidden="true" />
              Available for learning &amp; projects
            </div>
            <p className="hero-greeting">
              Hello, I’m Zaidan <span aria-hidden="true">👋</span>
            </p>
            <h1 className="hero-title" id="hero-title">
              Welcome to My <span className="gradient-word">Portfolio.</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-description">
              I enjoy building websites, exploring new technologies, and learning new skills.
              Welcome to my digital space!
            </p>
            <div className="hero-actions">
              <Button asChild variant="electric" size="lg">
                <a href="#portfolio">
                  Explore my work <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="glass" size="lg">
                <a href="#about">
                  About me <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <span className="hero-socials-label">Find me elsewhere</span>
              {socialItems.map((item) => (
                <SocialButton key={item.label} {...item} />
              ))}
            </div>
            <div
              className="mobile-profile-chip"
              aria-label={profile.photoUrl ? "Profile portrait" : "Profile photo placeholder"}
            >
              <span className="mobile-profile-avatar">
                {profile.photoUrl ? (
                  <img src={profile.photoUrl} alt={profile.fullName} />
                ) : (
                  <UserRound aria-hidden="true" />
                )}
              </span>
              <span>
                <strong>{profile.fullName.toUpperCase()}</strong>
                <small>
                  {profile.photoUrl ? "ASPIRING WEB DEVELOPER" : "PROFILE PHOTO PLACEHOLDER"}
                </small>
              </span>
            </div>
            <a className="hero-scroll-cue" href="#about">
              <ArrowDown aria-hidden="true" size={15} />
              Scroll to explore
            </a>
          </div>

          <div className="profile-stage reveal is-visible" aria-label="Profile photo placeholder">
            <div className="orbit-ring" aria-hidden="true" />
            <span className="orbit-node orbit-node-code" aria-hidden="true">
              &lt;/&gt;
            </span>
            <span className="orbit-node orbit-node-spark" aria-hidden="true">
              <Sparkles size={19} />
            </span>
            <div className="profile-card">
              <div className="profile-card-topline">
                <span>PERSONAL PORTFOLIO · 2026</span>
                <span className="profile-card-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="portrait-frame">
                <span className="portrait-orbit" aria-hidden="true" />
                {profile.photoUrl ? (
                  <img className="portrait-image" src={profile.photoUrl} alt={profile.fullName} />
                ) : (
                  <>
                    <UserRound className="portrait-icon" aria-hidden="true" />
                    <span className="portrait-caption">PROFILE PHOTO PLACEHOLDER</span>
                  </>
                )}
              </div>
              <div className="profile-card-info">
                <div>
                  <p className="profile-card-name">{profile.fullName.toUpperCase()}</p>
                  <p className="profile-card-role">ASPIRING WEB DEVELOPER</p>
                </div>
                <span className="profile-card-year">{profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="page-section page-wrap reveal" id="about" aria-labelledby="about-title">
          <SectionHeading
            eyebrow="A little about me"
            title="Get to Know Me."
            titleId="about-title"
            description="Curious by nature, always learning, and happiest when a new idea starts to take shape."
          />
          <div className="about-grid">
            <div
              className="about-aside"
              aria-label={profile.photoUrl ? "Profile portrait" : "Profile photo placeholder"}
            >
              <span className="about-aside-mark">01 / ZAIDAN</span>
              <div className="about-aside-icon">
                {profile.photoUrl ? (
                  <img
                    className="about-photo-image"
                    src={profile.photoUrl}
                    alt={profile.fullName}
                  />
                ) : (
                  <UserRound aria-hidden="true" />
                )}
              </div>
              <div className="about-aside-name">
                <span>{profile.fullName}</span>
                <span>{profile.location}</span>
              </div>
            </div>
            <div>
              <p className="hero-greeting">Hello, I’m Zaidan.</p>
              <div className="about-copy">{profile.aboutLong}</div>
              <div className="fact-grid">
                {[
                  { label: "Name", value: profile.fullName },
                  { label: "Role", value: profile.role },
                  { label: "Location", value: profile.location, Icon: MapPin },
                  { label: "Interest", value: profile.interest },
                  { label: "Passion", value: profile.passion },
                ].map((fact) => (
                  <div className="fact-item" key={fact.label}>
                    <span className="fact-label">{fact.label}</span>
                    <span className="fact-value">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="page-section journey-section reveal"
          id="journey"
          aria-labelledby="journey-title"
        >
          <div className="page-wrap">
            <SectionHeading
              eyebrow="Step by step"
              title="My Learning Journey."
              titleId="journey-title"
              description="A work in progress, shaped by curiosity, practice, and the things still waiting to be discovered."
            />
            <ol className="timeline-list">
              {journey.map((step) => (
                <li className="timeline-item" key={step.number}>
                  <span className="timeline-node" aria-hidden="true" />
                  <span className="timeline-number">{step.number} / JOURNEY</span>
                  <h3 className="timeline-title">{step.title}</h3>
                  <p className="timeline-description">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="page-section page-wrap reveal"
          id="portfolio"
          aria-labelledby="portfolio-title"
        >
          <SectionHeading
            eyebrow="Selected work"
            title="Some Things I’ve Built."
            titleId="portfolio-title"
            description="A few digital projects focused on learning, community, and useful experiences."
          />
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image-wrap">
                    <img
                      className="project-image"
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.technologies.length > 0 ? (
                      <div className="project-tags">
                        {project.technologies.map((technology) => (
                          <span className="project-tag" key={technology}>
                            {technology}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {project.demoUrl || project.repositoryUrl ? (
                      <div className="project-links">
                        {project.demoUrl ? (
                          <Button asChild variant="glass" size="sm">
                            <a href={project.demoUrl} target="_blank" rel="noreferrer noopener">
                              Live demo <ArrowUpRight aria-hidden="true" />
                            </a>
                          </Button>
                        ) : null}
                        {project.repositoryUrl ? (
                          <Button asChild variant="glass" size="sm">
                            <a
                              href={project.repositoryUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                            >
                              Source code <Github aria-hidden="true" />
                            </a>
                          </Button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              index="PROJECTS · IN PROGRESS"
              title="A space for what comes next."
              copy="This collection will grow with personal and practice projects. For now, explore my GitHub profile."
              Icon={Code2}
              href={profile.github}
              linkLabel="Visit GitHub"
            />
          )}
        </section>

        <section
          className="page-section page-wrap reveal"
          id="skills"
          aria-labelledby="skills-title"
        >
          <SectionHeading
            eyebrow="Tools along the way"
            title="Technologies & Tools."
            titleId="skills-title"
            description="The tools I’m exploring will be added as my learning list takes shape."
          />
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.category}>
                <h3 className="skill-group-title">{group.category}</h3>
                <div className="skill-list">
                  {group.items.map((skill) => (
                    <span className="skill-chip" key={skill}>
                      <Code2 aria-hidden="true" size={15} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {skillGroups.every((group) => group.items.length === 0) ? (
            <EmptyState
              index="CURRENTLY LEARNING"
              title="A list that grows with me."
              copy="Only technologies I use or am learning will appear here."
              Icon={Laptop2}
              className="skills-empty-state"
            />
          ) : null}
        </section>

        <section
          className="page-section page-wrap reveal"
          id="certificates"
          aria-labelledby="certificates-title"
        >
          <SectionHeading
            eyebrow="Milestones"
            title="My Certificates."
            titleId="certificates-title"
            description="A record of learning, added when there’s something real to share."
          />
          {certificates.length > 0 ? (
            <div className="certificate-grid">
              {certificates.map((certificate) => (
                <CertificatePreview
                  certificate={certificate}
                  key={`${certificate.title}-${certificate.organization}`}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              index="CERTIFICATES · IN PROGRESS"
              title="Room for future milestones."
              copy="This collection is ready for certificates when there are real ones to add."
              Icon={Award}
              className="certificate-empty-state"
            />
          )}
        </section>

        <section
          className="page-section contact-section reveal"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-wrap contact-inner">
            <SectionHeading
              eyebrow="Say hello"
              title="Let’s Create Something Amazing."
              titleId="contact-title"
              description="Have an idea, want to collaborate, or just want to say hello? Feel free to contact me!"
            />
            <div className="contact-grid">
              <ContactCard
                label="GitHub"
                value="github.com/zidan836"
                href={profile.github}
                Icon={Github}
                external
              />
              <ContactCard
                label="Instagram"
                value="@zdann_ta"
                href={profile.instagram}
                Icon={Instagram}
                external
              />
              <ContactCard
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
                Icon={Mail}
              />
            </div>
            <div className="contact-cta">
              <Button asChild variant="electric" size="lg">
                <a href={`mailto:${profile.email}`}>
                  Let’s talk <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <div>
          <a className="brand-mark" href="#home" aria-label="Zaidan, back to home">
            <span className="brand-symbol" aria-hidden="true">
              Z.
            </span>
            <span>{profile.displayName}</span>
          </a>
          <p className="footer-brand-copy">Learning, Creating, and Growing.</p>
        </div>
        <div className="footer-meta">
          <span className="footer-copyright">© 2026 {profile.fullName}</span>
          <div className="footer-links" aria-label="Social links">
            {socialItems.map(({ label, href, Icon }) => (
              <a
                className="footer-social"
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(!href.startsWith("mailto:")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                <Icon aria-hidden="true" size={16} />
              </a>
            ))}
          </div>
          <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
            <ArrowUp aria-hidden="true" size={20} />
          </a>
        </div>
      </footer>
    </div>
  );
}
