import type { Metadata } from "next";
import { StickyNote } from "@/components/StickyNote";

export const metadata: Metadata = {
  title: "StickyNote preview",
  robots: {
    index: false,
    follow: false,
  },
};

const notes = [
  {
    color: "yellow" as const,
    label: "Current role",
    body: "Solution Architect\n& Development\nDirector",
  },
  {
    color: "sage" as const,
    label: "My toolbox",
    body: "Java / TypeScript\nGo / React\nDocker / K8S",
  },
  {
    color: "blue" as const,
    label: "Experience",
    body: "8 + Years\nof building\nsoftware.",
  },
  {
    color: "peach" as const,
    label: "What I care about",
    body: "Clean architecture\nReliable systems\nUseful software",
  },
  {
    color: "cream" as const,
    label: "Currently exploring",
    body: "AI agents\nCreative coding\nAutomation",
  },
];

export default function StickyNotePreviewPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-content flex-col gap-10 px-6 py-16 md:px-8">
      <div>
        <h1 className="font-display text-title text-ink">StickyNote</h1>
        <p className="mt-3 font-sans text-body text-muted">
          Standalone preview. This route is not part of the homepage.
        </p>
      </div>

      <section className="flex flex-wrap gap-6">
        {notes.map((note) => (
          <StickyNote key={note.color} color={note.color} label={note.label}>
            {note.body}
          </StickyNote>
        ))}
      </section>
    </main>
  );
}
