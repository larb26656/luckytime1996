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
  isCurrent,
}: {
  item: TimelineItem;
  isLast: boolean;
  isCurrent: boolean;
}) {
  return (
    <li className="relative flex gap-4 pb-7 pl-6 lg:ml-32 lg:gap-6 lg:pb-0 lg:pl-0">
      <p className="absolute left-6 top-0  text-base leading-5 text-muted lg:static lg:w-27 lg:shrink-0 lg:whitespace-nowrap lg:text-body lg:leading-normal ">
        <span
          className={isCurrent ? "rounded-full bg-[#fff1ba] px-2" : undefined}
        >
          {item.duration}
        </span>
      </p>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 flex w-2 justify-center lg:relative lg:w-2 lg:shrink-0"
      >
        <span className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-ink lg:mt-2 lg:h-2 lg:w-2" />
        <span
          className={`absolute top-3 bottom-0 w-0.5 bg-[#dedbd8] lg:top-4 lg:w-1 lg:bg-line ${isLast ? "lg:hidden" : ""}`}
        />
      </div>

      <div className="min-w-0 pt-7 lg:pt-0">
        <h3 className="mb-1 font-display text-[22px] leading-[1.08] font-black tracking-[-0.04em] text-ink lg:mb-2 lg:text-label-heading lg:tracking-normal">
          {item.title}
        </h3>
        <p className="font-sans text-base leading-[1.25] text-[#5b5353] lg:mb-10 lg:text-body lg:leading-normal lg:text-muted">
          {item.description}
        </p>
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
          isCurrent={index === 0}
        />
      ))}
    </ol>
  );
}
