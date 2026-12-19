import { Button } from "@/components/Button";
import { HeroLanyard } from "@/components/HeroLanyard";
import Lanyard from "@/components/Lanyard/Lanyard";

export default function Home() {
  return (
    <>
      <header className="border-b border-line">
        <nav className="mx-auto flex h-16 w-full max-w-nav items-center justify-between px-6 md:px-8">
          ...
        </nav>
      </header>
      <main className="mx-auto w-full max-w-content px-6 md:px-8">
        <section className="relative grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_auto]">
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

        {/* Hero อยู่ตรงนี้ */}
      </main>
    </>
  );
}
