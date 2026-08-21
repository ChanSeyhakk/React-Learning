export function LessonCard({ lesson, done, onSelect, onToggle }) {
  const colors = {
    coral: "bg-[#ff745c]",
    mint: "bg-[#a9e5ce]",
    yellow: "bg-[#f4d36b]",
    blue: "bg-[#a5d9ef]",
  };
  return (
    <article
      onClick={() => onSelect(lesson)}
      className="group flex cursor-pointer items-center gap-3 border-b border-[#d9d8cf] py-4 transition hover:bg-[#eceae1] sm:gap-4"
    >
      <div
        className={`grid size-[42px] shrink-0 place-items-center font-mono text-xs ${colors[lesson.color]}`}
      >
        {done ? "✓" : lesson.level}
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#777b72]">
            {lesson.type}
          </span>
          <h3
            className={`mt-1 text-sm font-semibold ${done ? "text-[#777b72] line-through" : ""}`}
          >
            {lesson.title}
          </h3>
        </div>
        <span className="hidden text-[10px] text-[#777b72] sm:block">
          ◷ {lesson.summary}
        </span>
      </div>
      <button
        onClick={(event) => {
          event.stopPropagation();
          onToggle(lesson.id);
        }}
        aria-label={`Toggle ${lesson.title} complete`}
        className={`grid size-7 shrink-0 place-items-center rounded-full border text-sm ${done ? "border-[#15211d] bg-[#15211d] text-[#c8f26b]" : "border-[#bfc2b8] text-[#777b72]"}`}
      >
        {done ? "✓" : "○"}
      </button>
    </article>
  );
}
