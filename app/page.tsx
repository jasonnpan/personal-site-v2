import { WidgetSquare } from "@/components/widget-square";
import { WidgetWide } from "@/components/widget-wide";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-full max-w-5xl flex-col gap-12 px-6 py-24 md:gap-16 md:py-24">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-6xl font-semibold tracking-tight text-foreground md:text-6xl">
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
        <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-3">
          <li>
            <WidgetSquare
              meta="Projects · Hackathon"
              title="ARchemy"
              description="1st place @ Hack the North 2025, Snap Spectacles AR track."
              footer={
                <>
                  <a
                    className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50"
                    href="https://devpost.com/software/archemy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Devpost
                  </a>
                  <span className="mx-2 text-foreground/40">|</span>
                  <a
                    className="underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground/50"
                    href="https://github.com/jasonnpan/archemy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </>
              }
            />
          </li>
          {/* <li>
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
          </li> */}
        </ul>
      </section>

      <section aria-labelledby="work-heading" className="flex flex-col gap-4">
        <h2
          id="work-heading"
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Experience 🌻
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Whatnot"
              description="Infrastructure for the web platform team."
              date="Summer 2026"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Faire"
              description="Volume pricing & 5% back sitewide program."
              date="Summer 2025"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Microart Services"
              description="Bluetooth & IoT for wine inventory management."
              date="Fall 2024"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Dandelion Networks"
              description="Messaging & transactions for a crypto wallet app."
              date="Winter 2024"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="NoTox"
              description="Personalized recommendations for home products."
              date="Summer 2023"
            />
          </li>
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              meta="Software Engineering Intern"
              title="Trinity Robotics"
              description="E-commerce platform for DIY robotics kits."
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
          Education 🍀
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-3">
            <WidgetWide
              className="p-4 sm:p-5"
              meta="Education"
              title="University of Waterloo"
              description="Bachelor of Computer Science (BCS)"
              date="Sep 2022 – Apr 2027"
            />
          </li>
        </ul>
      </section>
    </main>
  );
}
