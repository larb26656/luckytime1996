import { AboutNotes } from "@/components/AboutNotes";
import { Button } from "@/components/Button";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroLanyard } from "@/components/HeroLanyard";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import { SideProjectCard } from "@/components/SideProjectCard";
import { LandingTicker } from "@/components/TextLoop/LandingTicker";
import { Timeline } from "@/components/Timeline";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangkok",
  },
  sameAs: ["https://github.com/larb26656"],
};

const sideProjects = [
  {
    title: "My feed",
    description:
      "A self-hosted reader that brings RSS Sources and links you collect into one place. Read Entries, track what is unread, and bookmark favorites in Saved.",
    imageSrc: "/projects/my-feed.png",
    imageAlt: "My feed showing the main reading stream and Source navigation",
    tags: ["React", "Go", "Self-hosted"],
    demoHref: "https://my-feed.luckytime1996.dev",
    githubHref: "https://github.com/larb26656/my-feed",
  },
  {
    title: "Adventurez",
    description:
      "A text-based learning site that turns courses into adventures, with cheatsheets and field notes you can follow as you go.",
    imageSrc: "/projects/adventurez.png",
    imageAlt: "Adventurez homepage with a ship illustration and course list",
    tags: ["React", "Astro", "Self-hosted"],
    demoHref: "https://adventurez.luckytime1996.dev",
    githubHref: "https://github.com/larb26656/adventurez",
  },
  {
    title: "Dev utility",
    description:
      "A powerful developer utility application that provides a collection of essential tools for developers",
    imageSrc: "/projects/dev-utility.png",
    imageAlt: "Dev utility home screen with hash and text tools",
    tags: ["React"],
    demoHref: "https://utility.luckytime1996.dev",
    githubHref: "https://github.com/larb26656/dev-utility",
  },
];

const timelines = [
  {
    duration: "2024 - Present",
    title: "Solution Architect & Development Director",
    description:
      "Design system architecture and lead the development team, turning business requirements into reliable systems while improving development practices and delivery.",
  },
  {
    duration: "2021 - 2024",
    title: "Senior Full Stack Developer",
    description:
      "Built and maintained web and mobile applications, designed APIs, and improved the team's development workflow with CI/CD and automated testing.",
  },
  {
    duration: "2019 - 2021",
    title: "Junior Full Stack Developer",
    description:
      "Developed web applications, APIs, and mobile apps for logistics and other business operations using Angular, Spring Boot, and Flutter.",
  },
  {
    duration: "2018",
    title: "Junior Java Developer",
    description:
      "Developed backend functionality and integrated APIs for mobile applications, including employee services, authentication, and notifications.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <div className="mx-auto w-full px-6 md:px-8 max-w-content">
          <section
            id="home"
            className="relative grid scroll-mt-24 items-center gap-6 py-8 md:gap-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-24"
          >
            <div>
              <h1 className="font-display text-display text-ink">
                Always curious.
                <br />
                Always building.
              </h1>

              <p className="mt-6 max-w-md font-sans text-body text-muted">
                A Full Stack Developer who enjoys building things, experimenting
                with technology, and turning ideas into software that solves
                real problems.
              </p>

              <Button href="#projects" className="mt-8">
                Explore my work
              </Button>
            </div>
            <HeroLanyard />
          </section>
        </div>

        <LandingTicker />

        <div className="mx-auto w-full px-6 md:px-8 max-w-content">
          <section className="py-8 md:py-10 lg:py-12">
            <SectionHeader label="01 / TECHNICAL PROFILE" />

            <div className="grid items-start gap-10 lg:grid-cols-[minmax(22rem,1fr)_auto] lg:gap-8">
              <div>
                <h2 className="font-display text-heading text-ink">
                  About me.
                </h2>

                <p className="mt-6 max-w-[280px] font-sans text-body text-muted">
                  A little about what I do, what I love, and what keeps me
                  curious.
                </p>
              </div>

              <div className="flex h-auto items-center justify-center py-4 lg:h-[412px] lg:py-0">
                <AboutNotes />
              </div>
            </div>
          </section>

          <section
            id="projects"
            className="scroll-mt-24 py-8 md:py-10 lg:py-12"
          >
            <SectionHeader
              label="02 / Things I've made"
              action={
                <Button href="#" variant="secondary">
                  View all
                </Button>
              }
            />

            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {sideProjects.map((project) => (
                <SideProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="scroll-mt-24 py-8 md:py-10 lg:py-12"
          >
            <div className="[&>div]:mb-4 [&_p]:uppercase lg:[&>div]:mb-10 lg:[&_p]:normal-case">
              <SectionHeader
                label="03 / Experience & Timeline "
                action={
                  <span className="hidden lg:block">
                    <Button href="#" variant="secondary">
                      View CV
                    </Button>
                  </span>
                }
              />
            </div>

            <div className="relative mb-8 flex items-center lg:hidden">
              <h2 className="font-display text-[clamp(2.5rem,11vw,3rem)] leading-none font-black tracking-[-0.07em] text-ink">
                My journey.
              </h2>
              <div aria-hidden="true" className="relative ml-4 h-12 w-12 shrink-0 rotate-12 bg-[#fff1ba] shadow-md">
                <span className="absolute -top-1.5 left-3 h-3 w-7 bg-[#edc6c5]/80" />
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="absolute inset-2 h-8 w-8">
                  <path d="M16 12C10 4 5 10 10 15C2 17 5 23 12 21C11 29 17 30 18 22C24 28 29 23 23 18C31 14 27 8 20 12C19 5 13 5 16 12Z" />
                  <path d="M17 20l-2 7" />
                </svg>
              </div>
            </div>
            <Timeline items={timelines} />
            <Button href="#" variant="secondary" className="mt-3 flex h-12 w-full justify-center !text-base lg:hidden">
              View CV
            </Button>
          </section>
        </div>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
