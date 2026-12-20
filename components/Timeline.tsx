export type TimelineItem = {
  duration: string;
  title: string;
  description: string;
};

export type TimelineProps = {
  items: TimelineItem[];
};

function TimelineEntry({
  item,
  isLast,
}: {
  item: TimelineItem;
  isLast: boolean;
}) {
  return (
    <li className="flex gap-2 lg:ml-32 lg:gap-6">
      <p className="w-25 shrink-0 whitespace-nowrap font-sans text-body text-muted lg:w-27">
        {item.duration}
      </p>

      <div
        aria-hidden="true"
        className="relative flex w-2 shrink-0 justify-center"
      >
        <span className="relative z-10 mt-2 h-2 w-2 rounded-full bg-ink" />
        {isLast ? null : (
          <span className="absolute top-4 bottom-0 w-1 bg-line" />
        )}
      </div>

      <div>
        <h3 className="mb-2 font-display text-label-heading text-ink">
          {item.title}
        </h3>
        <p className="mb-10 font-sans text-body text-muted">{item.description}</p>
      </div>
    </li>
  );
}

export function Timeline({ items }: TimelineProps) {
  return (
    <ol>
      {items.map((item, index) => (
        <TimelineEntry
          key={`${item.duration}-${item.title}`}
          item={item}
          isLast={index === items.length - 1}
        />
      ))}
    </ol>
  );
}
