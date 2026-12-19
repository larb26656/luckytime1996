import { AboutNotes } from "@/components/AboutNotes";
import { Button } from "@/components/Button";
import { HeroLanyard } from "@/components/HeroLanyard";
import Lanyard from "@/components/Lanyard/Lanyard";
import { SectionHeader } from "@/components/SectionHeader";

export default function Home() {
  return (
    <>
      <header className="border-b border-line">
        <nav className="mx-auto flex h-16 w-full max-w-nav items-center justify-between px-6 md:px-8">
          ...
        </nav>
      </header>
      <main className="mx-auto w-full px-6 md:px-8 max-w-content">
        <section className="relative grid items-center gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h1 className="font-display text-display text-ink">
              Always curious.
              <br />
              Always building.
            </h1>

            <p className="mt-6 max-w-md font-sans text-body text-muted">
              A Full Stack Developer who enjoys building things, experimenting
              with technology, and turning ideas into software that solves real
              problems.
            </p>

            <Button href="#projects" className="mt-8">
              Explore my work
            </Button>
          </div>
          <HeroLanyard />
        </section>

        <section className="py-20">
          <SectionHeader
            label="01 / TECHNICAL PROFILE"
            action={
              <Button href="#" variant="secondary">
                View all
              </Button>
            }
          />

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(22rem,1fr)_auto] lg:gap-8">
            <div>
              <h2 className="font-display text-heading text-ink">
                A little about me.
              </h2>

              <p className="mt-6 max-w-[280px] font-sans text-body text-muted">
                A little about what I do, what I love, and what keeps me
                curious.
              </p>
            </div>

            <div className="flex items-center justify-center h-[412px]">
              <AboutNotes />
            </div>
          </div>
        </section>

        {/* Hero อยู่ตรงนี้ */}
      </main>
    </>
  );
}
