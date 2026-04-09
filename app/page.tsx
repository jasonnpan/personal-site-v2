import { WidgetSquare } from "@/components/widget-square";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-full max-w-5xl flex-col gap-12 px-6 py-16 md:gap-16 md:py-24">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Hey there, I&apos;m Jason 👋
        </h1>
        <p className="text-lg leading-relaxed text-foreground/70">
          Welcome to my digital garden. I like building things.
        </p>
        <p className="text-base leading-relaxed text-foreground/65">
          In my free time I read, write, and tinker—this page is the bare bones:
          intro and a grid of square widgets, no nav yet.
        </p>
      </header>

      <section aria-label="Garden">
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
              meta="Hobbies · Plants"
              title="Philodendron hederaceum ‘Micans’"
              footer={<span className="uppercase tracking-wide">Araceae</span>}
            />
          </li>
        </ul>
      </section>
    </main>
  );
}
