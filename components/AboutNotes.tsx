import { StickyNote, type StickyNoteColor } from "@/components/StickyNote";

const notes: {
  color: StickyNoteColor;
  label: string;
  body: string;
  rotate: number;
  desktopClassName: string;
}[] = [
  {
    color: "yellow",
    label: "Current role",
    body: "Solution Architect\n& Development\nDirector",
    rotate: -2,
    desktopClassName: "lg:absolute lg:left-0 lg:top-2",
  },
  {
    color: "sage",
    label: "My toolbox",
    body: "Java / TypeScript\nGo / React\nDocker / K8S",
    rotate: 4,
    desktopClassName: "lg:absolute lg:left-[192px] lg:top-0",
  },
  {
    color: "blue",
    label: "Experience",
    body: "8 + Years\nof building\nsoftware.",
    rotate: -1,
    desktopClassName: "lg:absolute lg:left-[384px] lg:top-2.5",
  },
  {
    color: "peach",
    label: "What I care about",
    body: "Clean architecture\nReliable systems\nUseful software",
    rotate: 4,
    desktopClassName: "lg:absolute lg:left-[78px] lg:top-[142px]",
  },
  {
    color: "cream",
    label: "Currently exploring",
    body: "AI agents\nCreative coding\nAutomation",
    rotate: -1,
    desktopClassName: "lg:absolute lg:left-[300px] lg:top-[140px]",
  },
];

export function AboutNotes() {
  return (
    <div className="relative mx-auto flex w-full max-w-[580px] flex-wrap justify-center gap-4 lg:mx-0 lg:block lg:h-[276px] lg:w-[572px] lg:max-w-none">
      {notes.map((note) => (
        <StickyNote
          key={note.color}
          color={note.color}
          label={note.label}
          rotate={note.rotate}
          className={note.desktopClassName}
        >
          {note.body}
        </StickyNote>
      ))}
    </div>
  );
}
