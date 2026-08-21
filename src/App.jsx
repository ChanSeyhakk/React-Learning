import { useState } from "react";
import { filters, lessons } from "./data/lessons";
import { LessonCard } from "./components/LessonCard";
import { LessonReader } from "./components/LessonReader";
import { ProjectHero } from "./components/ProjectHero";
import { Sidebar } from "./components/Sidebar";

function App() {
  const [filter, setFilter] = useState("All lessons");
  const [selectedId, setSelectedId] = useState(1);
  const [completed, setCompleted] = useState([1]);
  const [search, setSearch] = useState("");
  const selected = lessons.find((lesson) => lesson.id === selectedId);
  const visibleLessons = lessons.filter((lesson) => {
    const matchesFilter = filter === "All lessons" || lesson.type === filter;
    const searchableText =
      `${lesson.title} ${lesson.type} ${lesson.summary}`.toLowerCase();
    return matchesFilter && searchableText.includes(search.toLowerCase());
  });
  const progress = Math.round((completed.length / lessons.length) * 100);

  function chooseLesson(lesson) {
    setSelectedId(lesson.id);
    window.setTimeout(
      () =>
        document
          .getElementById("lesson-reader")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      0,
    );
  }

  function toggleLesson(id) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <main className="flex min-h-screen overflow-hidden">
      <Sidebar />
      <section className="min-w-0 flex-1">
        <header className="flex h-17 items-center justify-between border-b border-[#d9d8cf] px-5 sm:h-20.5 sm:px-10 lg:px-20">
          <div className="flex items-center gap-2.5 text-sm font-extrabold md:hidden">
            <span className="grid size-8 place-items-center bg-[#15211d] font-mono text-[13px] text-[#c8f26b]">
              R/
            </span>
            React Forge
          </div>
          <div className="hidden gap-3 font-mono text-[11px] text-[#777b72] sm:flex">
            <span>Workspace</span>
            <b className="font-normal text-[#b4b4aa]">/</b>
            <strong className="font-medium text-[#15211d]">Learn</strong>
          </div>
          <div className="flex items-center gap-2">
            <label className="hidden items-center gap-2 border-b border-[#d9d8cf] px-1 py-1 sm:flex">
              <span aria-hidden="true" className="text-xl">
                ⌕
              </span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search lessons"
                className="w-32 bg-transparent font-mono text-[10px] outline-none placeholder:text-[#999b92]"
                aria-label="Search lessons"
              />
            </label>
            <button aria-label="Notifications" className="text-2xl">
              ♢
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-297.5 px-5 pb-8 pt-10 sm:px-10 sm:pt-14 lg:px-20">
          <section className="mb-10 flex items-end justify-between sm:mb-12">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[1.3px] text-[#777b72]">
                40 REACT LESSONS
              </p>
              <h1 className="text-[clamp(42px,5vw,68px)] font-bold leading-[.98] tracking-[-3.5px]">
                Learn by
                <br />
                <em className="not-italic text-[#ff745c]">building.</em>
              </h1>
              <p className="mt-5 max-w-95 text-xs leading-relaxed text-[#777b72]">
                A complete 40-lesson path from your first component to shipping
                a real React product.
              </p>
            </div>
            <div
              className="relative grid size-20 shrink-0 place-items-center rounded-full bg-[conic-gradient(#ff745c_var(--progress),#e3e1d8_0)] sm:size-28"
              style={{ "--progress": `${progress * 3.6}deg` }}
            >
              <div className="absolute inset-1.5 rounded-full bg-[#f5f3ed] sm:inset-2" />
              <div className="relative text-center">
                <strong className="block text-lg sm:text-xl">
                  {progress}%
                </strong>
                <span className="font-mono text-[8px] text-[#777b72]">
                  complete
                </span>
              </div>
            </div>
          </section>
          <ProjectHero onStart={() => chooseLesson(lessons[0])} />
          <section id="lessons">
            <div className="flex items-end justify-between">
              <div>
                <p className="mb-3 font-mono text-[10px] tracking-[1.3px] text-[#777b72]">
                  THE CURRICULUM
                </p>
                <h2 className="text-2xl font-bold tracking-[-1.4px] sm:text-[27px]">
                  A complete React path.
                </h2>
              </div>
              <span className="font-mono text-[10px] text-[#777b72]">
                {completed.length} / {lessons.length} done
              </span>
            </div>
            <div className="my-7 flex gap-2 overflow-x-auto pb-1">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`whitespace-nowrap border px-3 py-2 font-mono text-[10px] ${filter === item ? "border-[#15211d] bg-[#15211d] text-[#f5f3ed]" : "border-[#d9d8cf] text-[#777b72]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div>
              {visibleLessons.length > 0 ? (
                visibleLessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    done={completed.includes(lesson.id)}
                    onSelect={chooseLesson}
                    onToggle={toggleLesson}
                  />
                ))
              ) : (
                <p className="border-y border-[#d9d8cf] py-10 text-center text-sm text-[#777b72]">
                  No lessons match that search.
                </p>
              )}
            </div>
            <div className="mt-7">
              <LessonReader
                lesson={selected}
                onComplete={(id) => {
                  if (!completed.includes(id))
                    setCompleted((current) => [...current, id]);
                }}
              />
            </div>
          </section>
          <footer className="mt-16 flex justify-between font-mono text-[9px] text-[#777b72]">
            <span>Built slowly, shipped proudly.</span>
            <span>
              React Forge <b className="mx-1 text-[#ff745c]">·</b> v0.4
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default App;
