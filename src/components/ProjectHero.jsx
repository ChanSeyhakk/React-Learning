export function ProjectHero({ onStart }) {
  return (
    <section className="mb-16 grid min-h-87.5 overflow-hidden bg-[#15211d] text-[#f6f5ee] lg:grid-cols-[.9fr_1.1fr]">
      <div className="p-8 sm:p-11">
        <div className="font-mono text-[10px] tracking-[1.2px] text-[#c8f26b]">
          <span className="mr-2 inline-block size-2 rounded-full bg-[#ff745c]" />
          40-LESSON REACT PATH
        </div>
        <h2 className="mt-7 text-[clamp(32px,3.5vw,46px)] font-bold leading-none tracking-[-2px]">
          Build a personal
          <br />
          command center.
        </h2>
        <p className="mt-4 max-w-82.5 text-xs leading-relaxed text-[#aeb7ae]">
          Every lesson feeds the same project. Learn a concept, use it
          immediately, and watch the app grow.
        </p>
        <div className="my-6 flex flex-wrap gap-4 font-mono text-[10px] text-[#d5dbd0]">
          <span>↗ 40 lessons</span>
          <span>◷ beginner to advanced</span>
        </div>
        <button
          onClick={onStart}
          className="bg-[#c8f26b] px-4 py-3 text-[11px] font-bold text-[#15211d] transition-transform hover:-translate-y-0.5"
        >
          Start lesson one <span className="ml-3 text-lg">→</span>
        </button>
      </div>
      <div className="relative grid min-h-70 place-items-center overflow-hidden bg-[#ff745c]">
        <div className="absolute size-105 rounded-full border border-[#15211d]/25" />
        <div className="relative w-[73%] -rotate-3 bg-[#ecede3] text-[#15211d] shadow-[14px_18px_0_rgba(21,33,29,.18)]">
          <div className="flex h-8 items-center gap-1 bg-[#15211d] px-3">
            <i className="size-1.5 rounded-full bg-[#ff745c]" />
            <i className="size-1.5 rounded-full bg-[#f4d36b]" />
            <i className="size-1.5 rounded-full bg-[#c8f26b]" />
            <b className="ml-2 font-mono text-[8px] text-[#929b91]">
              command_center.jsx
            </b>
          </div>
          <div className="flex h-44">
            <div className="w-[18%] border-r border-[#d9dcd1] p-5">
              <i className="mb-4 block h-1.5 w-full bg-[#ff745c]" />
              <i className="mb-4 block h-1.5 w-3/4 bg-[#d4d8cc]" />
              <i className="mb-4 block h-1.5 w-2/3 bg-[#d4d8cc]" />
            </div>
            <div className="flex-1 p-5">
              <div className="text-sm font-bold">
                Good morning, Alex <small className="text-[#ff745c]">↗</small>
              </div>
              <div className="mt-5 flex gap-2">
                <i className="h-8 w-1/4 bg-[#c8f26b]" />
                <i className="h-8 w-1/4 bg-[#a5d9ef]" />
                <i className="h-8 w-1/4 bg-[#f4d36b]" />
              </div>
              <div className="mt-4 flex h-12 items-end gap-2 border-b border-[#c9cdc1]">
                <i className="h-1/3 w-3 bg-[#15211d]" />
                <i className="h-2/3 w-3 bg-[#15211d]" />
                <i className="h-1/2 w-3 bg-[#15211d]" />
                <i className="h-full w-3 bg-[#15211d]" />
                <i className="h-3/4 w-3 bg-[#15211d]" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[12%] right-[9%] grid size-17.5 rotate-6 place-content-center rounded-full bg-[#c8f26b] text-center font-mono text-[11px] leading-none">
          ship
          <br />
          <b className="font-sans text-lg">it.</b>
        </div>
      </div>
    </section>
  );
}
