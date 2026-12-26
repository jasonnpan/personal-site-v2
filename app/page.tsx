import type { ReactNode } from "react";
import { FragranceCollection } from "@/components/fragrance-collection";
import { education, experience, intro, links, type Experience } from "@/data/site";

const navigation = [
  // { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "School", href: "#education" },
];

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="border-b border-line pb-3.5 text-[23px] font-medium leading-none text-muted"
    >
      {children}
    </h2>
  );
}

function ExperienceEntry({ job }: { job: Experience }) {
  const className =
    "group -mx-4 block rounded-md px-4 py-3.5 transition-colors hover:bg-foreground/[0.035]";
  const content = (
    <>
      <div className="flex items-baseline justify-between gap-6">
        <h3
          className={`text-[18px] font-medium underline decoration-transparent decoration-1 underline-offset-4 transition-colors ${
            job.href ? "group-hover:decoration-foreground" : ""
          }`}
        >
          {job.company}
        </h3>
        <p className="shrink-0 text-[15px] text-muted">{job.dates}</p>
      </div>
      <p className="mt-1 text-[16px] leading-normal text-text">{job.role}</p>
      {job.description ? (
        <p className="mt-1 flex gap-2.5 pl-4 text-[16px] leading-normal text-muted">
          <span aria-hidden="true">•</span>
          <span>{job.description}</span>
        </p>
      ) : null}
    </>
  );

  return job.href ? (
    <a href={job.href} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export default function Home() {
  return (
    <>
      <header className="column flex items-baseline justify-between gap-6 pt-8 text-[19px] sm:pt-12">
        <a href="#about" className="font-medium">
          🌱
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-x-4 sm:gap-x-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="pb-24 sm:pb-32">
        <section id="about" className="column pt-20 sm:pt-24">
          <h1 className="text-[clamp(2.25rem,14.5vw,3.875rem)] font-medium leading-none tracking-[-0.04em]">
            Jason Pan
          </h1>
          {intro ? (
            <p className="mt-6 max-w-[36em] text-[17px] leading-relaxed text-pretty text-text">
              {intro}
            </p>
          ) : null}
          <ul
            aria-label="Links"
            className="mt-8 flex flex-wrap gap-x-3 gap-y-2 text-[19px]"
          >
            {links.map((link, index) => (
              <li key={link.label} className="inline-block">
                <a
                  href={link.href}
                  className="underline decoration-underline decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  {link.label}
                </a>
                {(index < links.length - 1) && ", "}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="work"
          aria-labelledby="work-heading"
          className="column scroll-mt-12 pt-20 sm:pt-24"
        >
          <SectionHeading id="work-heading">Experience</SectionHeading>
          {/* The negative margin cancels the last entry's padding, so section gaps match. */}
          <ol className="-mb-5 divide-y divide-line">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="py-1.5">
                <ExperienceEntry job={job} />
              </li>
            ))}
          </ol>
        </section>

        <section
          id="hobbies"
          aria-labelledby="hobbies-heading"
          className="scroll-mt-12 pt-20 sm:pt-24"
        >
          <div className="column">
            <SectionHeading id="hobbies-heading">
              Packs
            </SectionHeading>
          </div>
          <FragranceCollection />
        </section>

        <section
          id="education"
          aria-labelledby="education-heading"
          className="column scroll-mt-12 pt-20 sm:pt-24"
        >
          <SectionHeading id="education-heading">Education</SectionHeading>
          <div className="-mb-5 py-1.5">
            <ExperienceEntry job={education} />
          </div>
        </section>
      </main>
    </>
  );
}
