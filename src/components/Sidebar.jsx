export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-[#d9d8cf] bg-[#f0eee7] p-6 md:flex">
      <div className="flex items-center gap-2.5 text-[17px] font-extrabold tracking-[-.6px]">
        <span className="grid size-8 place-items-center bg-[#15211d] font-mono text-[13px] text-[#c8f26b]">
          R/
        </span>
        React Forge
      </div>
      <p className="mb-3 mt-16 px-3 font-mono text-[10px] uppercase tracking-[1.3px] text-[#777b72]">
        Your workspace
      </p>
      <nav className="grid gap-1">
        <button className="bg-[#c8f26b] px-3 py-3 text-left text-[13px] font-semibold">
          ◈ &nbsp;Learn
        </button>
        <button className="px-3 py-3 text-left text-[13px] font-semibold text-[#777b72]">
          □ &nbsp;Projects{" "}
          <span className="float-right font-mono text-[11px] text-[#15211d]">
            1
          </span>
        </button>
        <button className="px-3 py-3 text-left text-[13px] font-semibold text-[#777b72]">
          ≡ &nbsp;Notes
        </button>
      </nav>
      <div className="flex-1" />
      <div className="flex items-center gap-3 border-y border-[#d9d8cf] py-4">
        <span className="grid size-8 place-items-center bg-[#ff745c] text-white">
          ✦
        </span>
        <div>
          <strong className="block text-xs">4 day streak</strong>
          <span className="text-[10px] text-[#777b72]">Keep the momentum.</span>
        </div>
      </div>
      <div className="flex items-center gap-2.5 pt-5">
        <span className="grid size-9 place-items-center rounded-full bg-[#a5d9ef] font-mono text-[11px]">
          AK
        </span>
        <div>
          <strong className="block text-[11px]">Alex Kim</strong>
          <small className="text-[10px] text-[#777b72]">React learner</small>
        </div>
      </div>
    </aside>
  );
}
