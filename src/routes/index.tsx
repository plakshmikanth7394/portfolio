import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Code2,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { HeroOrbit } from "@/components/portfolio/HeroOrbit";
import { ScrollTop } from "@/components/portfolio/ScrollTop";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { useRevealOnScroll } from "@/components/portfolio/useReveal";
import { buttonVariants } from "@/components/ui/button";
import {
  about,
  codingProfiles,
  contact,
  education,
  hackathons,
  interests,
  journey,
  profile,
  projects,
  skills,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

const TITLE = "Pullagura Lakshmikanth — Computer Science & Engineering Student";
const DESCRIPTION =
  "Portfolio of Pullagura Lakshmikanth, B.Tech CSE student at Mother Theresa Institute of Engineering and Technology (2025–2029), learning Python, Java, MySQL, HTML and CSS.";

// The home route ships no og:image, so serve-time hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function Index() {
  useRevealOnScroll();
  const year = new Date().getFullYear();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-gold px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteNav />

      <main id="main" className="overflow-x-clip">
        {/* ---------- HERO ---------- */}
        <section
          id="home"
          tabIndex={-1}
          aria-labelledby="home-title"
          className="relative isolate flex min-h-[100svh] items-center pb-16 pt-28 outline-none sm:pt-32"
        >
          <div aria-hidden className="absolute inset-0 -z-10 starfield opacity-70" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 grid-floor opacity-40 [transform:perspective(600px)_rotateX(60deg)] origin-bottom" />

          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
            <div className="min-w-0">
              <p className="reveal glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-silver sm:text-xs">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-electric opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-electric" />
                </span>
                B.Tech CSE · {education.startYear}–{education.endYear}
              </p>

              <h1
                id="home-title"
                className="reveal mt-6 font-display text-[min(calc((100vw_-_2.5rem)/9.8),4.25rem)] font-bold uppercase leading-[0.98] tracking-tight sm:text-[min(calc((100vw_-_4rem)/9.8),4.5rem)] lg:text-[min(4.3vw,3.9rem)]"
                style={delay(80)}
              >
                <span className="block text-steel">{profile.firstName}</span>
                <span className="block text-gold">{profile.lastName}</span>
              </h1>

              <p className="reveal mt-6 font-display text-lg font-semibold text-foreground sm:text-xl" style={delay(160)}>
                {profile.role}
              </p>
              <p className="reveal mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg" style={delay(220)}>
                {profile.intro}
              </p>

              <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={delay(300)}>
                <a
                  href="#about"
                  onClick={() =>
                    window.__lovableEvents?.track?.("project.nav_clicked", { target: "about", placement: "hero" })
                  }
                  className={cn(buttonVariants({ variant: "gold", size: "xl" }), "group")}
                >
                  Explore Portfolio
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  onClick={() =>
                    window.__lovableEvents?.track?.("project.contact_clicked", { method: "section", placement: "hero" })
                  }
                  className={buttonVariants({ variant: "glass", size: "xl" })}
                >
                  <Mail />
                  Contact
                </a>
              </div>

              <ul className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground" style={delay(380)}>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-gold" />
                  {profile.location}
                </li>
                <li className="flex items-center gap-2">
                  <GraduationCap className="size-4 text-gold" />
                  {education.institution}
                </li>
              </ul>
            </div>

            <div className="reveal min-w-0" style={delay(200)}>
              <HeroOrbit />
            </div>
          </div>

          <a
            href="#about"
            onClick={() =>
              window.__lovableEvents?.track?.("project.nav_clicked", { target: "about", placement: "scroll_hint" })
            }
            aria-label="Scroll to About section"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold md:flex"
          >
            Scroll <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
          </a>
        </section>

        {/* ---------- ABOUT ---------- */}
        <Section id="about">
          <SectionHeading id="about" index="01" eyebrow="About" title="Curious by default." />
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="reveal space-y-5 text-lg leading-relaxed text-silver">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="reveal glass-card grid gap-5 p-6 sm:p-8" style={delay(120)}>
              {[
                ["Program", "B.Tech, Computer Science & Engineering"],
                ["Institution", education.institution],
                ["Based in", profile.location],
                ["Batch", `${education.startYear} – ${education.endYear} (expected)`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-gold">{k}</dt>
                  <dd className="mt-1 text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* ---------- EDUCATION ---------- */}
        <Section id="education">
          <SectionHeading id="education" index="02" eyebrow="Education" title="Where I'm learning." />
          <article className="reveal glass-card p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-gold/30 bg-navy text-gold">
                  <GraduationCap className="size-7" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{education.degree}</h3>
                  <p className="mt-1 text-silver">{education.institution}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{education.location}</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs font-semibold text-electric">
                <Clock className="size-3.5" /> In progress
              </span>
            </div>

            <div className="mt-10">
              <div className="relative h-1.5 rounded-full bg-muted">
                <div className="absolute inset-y-0 left-0 w-full rounded-full bg-[image:linear-gradient(90deg,var(--gold),var(--electric),transparent)] opacity-70" />
                <span className="absolute -top-1.5 left-0 size-4 rounded-full border-2 border-gold bg-obsidian" />
                <span className="absolute -top-1.5 right-0 size-4 rounded-full border-2 border-dashed border-silver/60 bg-obsidian" />
              </div>
              <div className="mt-4 flex justify-between font-mono text-xs">
                <span className="text-gold">{education.startYear} · Joined</span>
                <span className="text-muted-foreground">{education.endYear} · Expected graduation</span>
              </div>
            </div>
          </article>
        </Section>

        {/* ---------- SKILLS ---------- */}
        <Section id="skills">
          <SectionHeading
            id="skills"
            index="03"
            eyebrow="Skills"
            title="Foundations in progress."
            lead="Self-assessed and described in words, not percentages — an honest snapshot of where I am today."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <li key={s.name} className="reveal glass-card p-6" style={delay(i * 70)}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-foreground">{s.name}</h3>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold",
                      s.level === "Working knowledge"
                        ? "border-gold/40 bg-gold/10 text-gold"
                        : "border-electric/40 bg-electric/10 text-electric",
                    )}
                  >
                    {s.level}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{s.about}</p>
              </li>
            ))}
            <li className="reveal flex flex-col justify-center rounded-2xl border border-dashed border-glass-border p-6 text-sm text-muted-foreground" style={delay(350)}>
              <Sparkles className="mb-3 size-5 text-gold" />
              More skills will be added here as I learn them.
            </li>
          </ul>
        </Section>

        {/* ---------- PROJECTS ---------- */}
        <Section id="projects">
          <SectionHeading id="projects" index="04" eyebrow="Projects" title="Work in the making." />
          {projects.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {projects.map((p) => (
                <li key={p.title} className="reveal glass-card p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full border border-glass-border px-3 py-1 font-mono text-xs text-silver">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3">
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "glass" })}>
                        Source
                      </a>
                    )}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "gold" })}>
                        Live
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="reveal glass-card overflow-hidden p-6 sm:p-12">
              <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl border border-gold/30 bg-navy text-gold shadow-[var(--shadow-gold)]">
                    <FolderGit2 className="size-7" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-3xl">Projects coming soon</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                    My first projects are on the way. Each one will be shared here with a short write-up and the
                    technologies used once it's complete.
                  </p>
                </div>
                <ul aria-label="Reserved project slots" className="grid gap-3">
                  {["01", "02", "03"].map((n, i) => (
                    <li
                      key={n}
                      className="flex items-center gap-4 rounded-2xl border border-dashed border-glass-border bg-obsidian/40 px-5 py-4"
                      style={{ opacity: 1 - i * 0.22 }}
                    >
                      <span className="font-mono text-xs text-gold">{n}</span>
                      <span className="h-2 flex-1 rounded-full bg-muted" />
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Reserved</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Section>

        {/* ---------- INTERESTS ---------- */}
        <Section id="interests">
          <SectionHeading
            id="interests"
            index="05"
            eyebrow="Interests"
            title="Where my curiosity points."
            lead="Areas I'm interested in exploring further — not areas of claimed expertise."
          />
          <ul className="grid gap-5 md:grid-cols-2">
            {interests.map((it, i) => {
              const Icon = i === 0 ? Code2 : ShieldCheck;
              return (
                <li key={it.title} className="reveal glass-card p-7 sm:p-9" style={delay(i * 100)}>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "grid size-12 place-items-center rounded-2xl border bg-navy",
                        i === 0 ? "border-gold/30 text-gold" : "border-electric/30 text-electric",
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Interest</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-foreground">{it.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{it.body}</p>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* ---------- JOURNEY ---------- */}
        <Section id="journey">
          <SectionHeading
            id="journey"
            index="06"
            eyebrow="Academic Activities & Learning Journey"
            title="Learning, step by step."
          />
          <ol className="relative ml-3 border-l border-glass-border sm:ml-4">
            {journey.map((j, i) => (
              <li key={j.title} className="reveal relative pb-10 pl-8 last:pb-0 sm:pl-12" style={delay(i * 80)}>
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 bg-obsidian",
                    j.marker === "Next" ? "border-dashed border-silver/60" : "border-gold shadow-[var(--shadow-gold)]",
                  )}
                />
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{j.marker}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">{j.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{j.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- HACKATHONS ---------- */}
        <Section id="hackathons">
          <SectionHeading id="hackathons" index="07" eyebrow="Hackathons & Coding Competitions" title="Learning by competing." />
          <article className="reveal glass-card grid gap-8 p-7 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
            <span className="grid size-16 place-items-center rounded-2xl border border-electric/30 bg-navy text-electric shadow-[var(--shadow-blue)]">
              <Users className="size-8" />
            </span>
            <div>
              <span className="inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                Participant
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">{hackathons.statement}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{hackathons.body}</p>
              <p className="mt-5 font-mono text-xs text-muted-foreground">Event details will be added soon.</p>
            </div>
          </article>
        </Section>

        {/* ---------- CODING PROFILES ---------- */}
        <Section id="profiles">
          <SectionHeading
            id="profiles"
            index="08"
            eyebrow="Coding Profiles"
            title="Where I practice."
            lead="Profile links appear here as they're added."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {codingProfiles.map((p, i) => (
              <li key={p.platform} className="reveal glass-card flex flex-col p-6" style={delay(i * 70)}>
                <span className="grid size-12 place-items-center rounded-xl border border-glass-border bg-navy font-display text-sm font-bold text-silver">
                  {p.monogram}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{p.platform}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {p.url ? "Profile available" : "Profile coming soon"}
                </p>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "glass", size: "sm" }), "mt-6 w-full")}
                  >
                    View profile <ArrowRight />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-6 inline-flex h-8 items-center justify-center rounded-full border border-dashed border-glass-border text-xs text-muted-foreground"
                  >
                    Link pending
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- CONTACT ---------- */}
        <Section id="contact">
          <SectionHeading
            id="contact"
            index="09"
            eyebrow="Contact"
            title={
              <>
                Let's <span className="text-gold">connect.</span>
              </>
            }
            lead="Questions, collaborations or just a hello — email or phone is the best way to reach me."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <ContactCard
              icon={<Mail className="size-6" />}
              label="Email"
              value={contact.email}
              placeholder="Email address to be added"
              href={contact.email ? `mailto:${contact.email}` : null}
              action="Send email"
              method="email"
            />
            <ContactCard
              icon={<Phone className="size-6" />}
              label="Phone"
              value={contact.phone?.display ?? null}
              placeholder="Phone number to be added"
              href={contact.phone ? `tel:${contact.phone.tel}` : null}
              action="Call now"
              method="phone"
            />
            <ContactCard
              icon={<span className="font-display text-lg font-bold">in</span>}
              label="LinkedIn"
              value={contact.linkedin ? "View LinkedIn profile" : null}
              placeholder="\n"
              href={contact.linkedin}
              action="Open LinkedIn"
              method="linkedin"
              external
            />
          </div>
          <p className="reveal mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-gold" /> {profile.location}
          </p>
        </Section>
      </main>

      <footer className="border-t border-glass-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pb-24 pt-10 text-center sm:flex-row sm:pb-10 sm:px-8 sm:text-left">
          <div>
            <p className="font-display text-sm font-bold tracking-wide text-foreground">{profile.fullName}</p>
            <p className="mt-1 text-xs text-muted-foreground">{profile.role}</p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">© {year} {profile.fullName}. All rights reserved.</p>
        </div>
      </footer>

      <ScrollTop />
    </>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-28">
      <div aria-hidden className="hairline absolute inset-x-0 top-0 mx-auto max-w-6xl opacity-60" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  placeholder,
  href,
  action,
  method,
  external,
}: {
  icon: ReactNode;
  label: string;
  value: string | null;
  placeholder: string;
  href: string | null;
  action: string;
  method: "email" | "phone" | "linkedin";
  external?: boolean;
}) {
  return (
    <article className="reveal glass-card flex flex-col p-7 sm:p-9">
      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-2xl border border-gold/30 bg-navy text-gold">{icon}</span>
        {!value && (
          <span className="rounded-full border border-dashed border-silver/30 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
            Placeholder
          </span>
        )}
      </div>
      <h3 className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-gold">{label}</h3>
      <p className={cn("mt-2 font-display text-lg font-semibold [overflow-wrap:anywhere] sm:text-xl", value ? "text-foreground" : "text-muted-foreground")}>
        {value ?? placeholder}
      </p>
      {href ? (
        <a
          href={href}
          onClick={() =>
            window.__lovableEvents?.track?.("project.contact_clicked", { method, placement: "contact_card" })
          }
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className={cn(buttonVariants({ variant: "gold" }), "mt-8 w-fit")}
        >
          {action} <ArrowRight />
        </a>
      ) : (
        <span
          aria-disabled="true"
          className="mt-8 inline-flex h-9 w-fit items-center rounded-full border border-dashed border-glass-border px-4 text-sm text-muted-foreground"
        >
          {""}
        </span>
      )}
    </article>
  );
}
