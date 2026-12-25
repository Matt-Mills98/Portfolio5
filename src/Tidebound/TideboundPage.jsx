import { creatures, engineering, gear, ships, updated } from "../Data/tidebound";

const src = (name) => `/tidebound/${name}.webp`;

function Section({ title, intro, children }) {
  return (
    <section className="py-12 md:py-16">
      <h2 className="text-white text-3xl font-semibold">{title}</h2>
      <p className="text-zinc-400 mt-3 max-w-2xl leading-relaxed">{intro}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Picture({ img, name, height, children }) {
  return (
    <li>
      <img
        src={src(img)}
        alt={name}
        width={height === 648 ? 900 : 1120}
        height={height}
        loading="lazy"
        className="w-full h-auto rounded-lg"
      />
      <h3 className="text-white font-medium mt-3">{name}</h3>
      <p className="text-zinc-400 text-sm mt-1">{children}</p>
    </li>
  );
}

export default function TideboundPage() {
  // Same accent color the visitor picked on the main page.
  const color = localStorage.getItem("accentColor") ?? "#CCCCAA";

  return (
    <div className="bg-zinc-900 min-h-screen font-sans">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <nav className="py-6">
          <a href="/" className="hover:underline" style={{ color }}>
            ← Matt Mills
          </a>
        </nav>

        <main>
          <header>
            <h1 className="text-white text-5xl md:text-7xl font-bold">
              Tidebound
            </h1>
            <p className="text-zinc-300 text-lg md:text-xl mt-4 max-w-2xl leading-relaxed">
              A first-person pirate game I&apos;m building in Unreal Engine 5.
              Crew a ship, sail between islands, and ride an ocean whose waves
              really move the hull.
            </p>
            <img
              src={src("frigate")}
              alt="A three-masted frigate at anchor in clear blue water"
              width={1120}
              height={630}
              fetchPriority="high"
              className="w-full h-auto rounded-lg mt-8"
            />
            <div
              className="border-l-2 pl-4 mt-8 max-w-2xl"
              style={{ borderColor: color }}
            >
              <p className="text-white font-medium">
                In progress, last updated {updated}
              </p>
              <p className="text-zinc-400 mt-1 leading-relaxed">
                The ships are shown in a test build of the game. The islands,
                creatures and gear are finished models that aren&apos;t in the
                playable game yet. Any of it may change. I build it with
                AI-assisted tools.
              </p>
            </div>
          </header>

          <Section
            title="Four ships"
            intro="Each ship needs a bigger crew than the last, from a cutter one person can sail to a frigate for eight."
          >
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {ships.map((s) => (
                <Picture key={s.img} img={s.img} name={s.name} height={630}>
                  Crew of {s.crew}, {s.masts} {s.masts === 1 ? "mast" : "masts"},{" "}
                  {s.length} m long
                </Picture>
              ))}
            </ul>
            <figure className="mt-8">
              <img
                src={src("helm")}
                alt="View over the ship's wheel along the frigate's gun deck to the sea"
                width={1120}
                height={630}
                loading="lazy"
                className="w-full h-auto rounded-lg"
              />
              <figcaption className="text-zinc-400 text-sm mt-3">
                At the frigate&apos;s wheel
              </figcaption>
            </figure>
          </Section>

          <Section
            title="How it's made"
            intro="Most of the work is in the systems underneath: the water, the physics, and the tools that build the world."
          >
            <ul className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {engineering.map((e) => (
                <li key={e.title}>
                  <h3 className="text-white text-lg font-medium">{e.title}</h3>
                  <p className="text-zinc-400 mt-2 leading-relaxed">{e.text}</p>
                  <p className="text-sm mt-2" style={{ color }}>
                    {e.stack.join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            title="A world of 100 islands"
            intro="Six seas, each with its own landscape and dangers. This is one possible layout, and some places are left off the chart on purpose."
          >
            <a href={src("chart")} aria-label="Open the sea chart full size">
              <img
                src={src("chart")}
                alt="Sea chart of the game's islands in colored seas, with fog over the uncharted waters in the middle"
                width={1600}
                height={1600}
                loading="lazy"
                className="w-full h-auto rounded-lg"
              />
            </a>
            <figure className="mt-8">
              <img
                src={src("island")}
                alt="A crescent-shaped sandbar with palms, a cliff and a rock stack, seen from the air"
                width={1120}
                height={630}
                loading="lazy"
                className="w-full h-auto rounded-lg"
              />
              <figcaption className="text-zinc-400 text-sm mt-3">
                Comet Spit, one of the smaller islands, before its final
                textures
              </figcaption>
            </figure>
          </Section>

          <Section
            title="Creatures"
            intro="A few of the animals and monsters made so far. The red figure is 1.8 m tall, for scale."
          >
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
              {creatures.map((c) => (
                <Picture key={c.img} img={c.img} name={c.name} height={648}>
                  {c.text}
                </Picture>
              ))}
            </ul>
          </Section>

          <Section
            title="Gear"
            intro="Each sea has its own style of weapons, tools and ship parts."
          >
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {gear.map((g) => (
                <Picture key={g.img} img={g.img} name={g.name} height={630}>
                  {g.text}
                </Picture>
              ))}
            </ul>
          </Section>
        </main>

        <footer className="border-t border-zinc-800 py-8 text-zinc-400">
          <a href="/" className="hover:underline" style={{ color }}>
            See my other work
          </a>
        </footer>
      </div>
    </div>
  );
}
