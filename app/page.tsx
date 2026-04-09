import { WidgetSquare } from "@/components/widget-square";
import { WidgetWide } from "@/components/widget-wide";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-full max-w-5xl flex-col gap-12 px-6 py-16 md:gap-16 md:py-24">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
          Hi, I'm Jason 🍋
        </h1>
        <p className="text-2xl leading-relaxed text-foreground/90">
          Welcome to my digital garden 🌿
        </p>
        <nav aria-label="Links" className="pt-2">
          <ul className="m-0 flex flex-wrap items-center gap-x-6 gap-y-2 p-0 text-lg text-foreground/85">
            <li className="list-none">
              <a className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50" href="#">
                Email
              </a>
            </li>
            <li className="list-none">
              <a className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50" href="#">
                LinkedIn
              </a>
            </li>
            <li className="list-none">
              <a className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50" href="#">
                GitHub
              </a>
            </li>
            <li className="list-none">
              <a className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50" href="#">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <section aria-labelledby="garden-heading" className="flex flex-col gap-4">
        <h2
          id="garden-heading"
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Garden 🌱
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <WidgetSquare
              meta="Projects · Example"
              title="Design Spells"
              description="Placeholder tile—swap meta, title, and copy for a real project."
              footer="2023"
            />
          </li>
          <li>
            <WidgetSquare
              meta="Writing · Blog"
              title="What the heck is a digital garden?"
              description="Short teaser for a post. Chester-style eyebrow plus title."
            />
          </li>
          <li>
            <WidgetSquare
              meta="Hobbies · Eating"
              title="Philodendron hederaceum ‘Micans’"
              footer={<span className="uppercase tracking-wide">Araceae</span>}
            />
          </li>
        </ul>
      </section>

      <section aria-labelledby="work-heading" className="flex flex-col gap-4">
        <h2
          id="work-heading"
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Work Experience 🌻
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Incoming Software Engineering Intern"
              title="Whatnot"
              description="Developing and shipping features across the stack."
              date="Summer 2026"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Faire"
              description="Explored model training + evaluation workflows."
              date="Summer 2025"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Microart Services"
              description="Supported students and graded assignments."
              date="Fall 2024"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Dandelion Networks"
              description="Worked on user-facing improvements and QA."
              date="Winter 2024"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="NoTox"
              description="Built responsive sites and reusable UI components."
              date="Summer 2023"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Trinity Robotics"
              description="Guided newcomers through projects and learning."
              date="Summer 2023"
            />
          </li>
        </ul>
      </section>

      <section aria-labelledby="education-heading" className="flex flex-col gap-4">
        <h2
          id="education-heading"
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Education 🍋
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              className="p-4 sm:p-5"
              meta="Education"
              title="University of Waterloo"
              description="Bachelor of Computer Science (BCS)"
              date="2023 – Present"
            />
          </li>
        </ul>
      </section>
    </main>
  );
}
