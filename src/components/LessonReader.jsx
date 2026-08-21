import { useState } from "react";

export function LessonReader({ lesson, onComplete }) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  function checkAnswer() {
    const correct = answer.trim().toLowerCase().includes(lesson.answer);
    setFeedback(
      correct ? "Correct. Keep going." : `Hint: look for “${lesson.answer}”.`,
    );
    if (correct) onComplete(lesson.id);
  }
  return (
    <article
      id="lesson-reader"
      className="animate-[reveal_.35s_ease_both] bg-[#15211d] p-6 text-[#f6f5ee] sm:p-9"
    >
      <p className="font-mono text-[10px] tracking-widest text-[#c8f26b]">
        LESSON {lesson.level} / {lesson.type.toUpperCase()}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-[-1.8px]">
        {lesson.title}
      </h2>
      <p className="mt-2 text-xs text-[#aeb7ae]">{lesson.summary}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#c8f26b]">
            The idea
          </h3>
          <p className="text-sm leading-7 text-[#d3dbd1]">
            {lesson.explanation}
          </p>
          <div className="mt-7 border-t border-[#405142] pt-5">
            <span className="font-mono text-[9px] tracking-widest text-[#ff745c]">
              CHECKPOINT
            </span>
            <strong className="mt-2 block text-sm">{lesson.question}</strong>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && checkAnswer()}
                placeholder="Type your answer"
                className="min-w-0 flex-1 border border-[#536454] bg-[#253229] px-3 py-2 font-mono text-[11px] text-white outline-none focus:border-[#c8f26b]"
              />
              <button
                onClick={checkAnswer}
                className="bg-[#c8f26b] px-4 py-2 text-[11px] font-bold text-[#15211d]"
              >
                Check <span className="ml-2 text-base">→</span>
              </button>
            </div>
            {feedback && (
              <p
                className={`mt-3 font-mono text-[11px] ${feedback.startsWith("Correct") ? "text-[#c8f26b]" : "text-[#ff745c]"}`}
              >
                {feedback}
              </p>
            )}
          </div>
        </div>
        <div className="bg-[#253229]">
          <div className="flex justify-between border-b border-[#405142] px-3 py-2 font-mono text-[9px] text-[#7e8e81]">
            <span>Example.jsx</span>
            <span className="text-[#c8f26b]">READ</span>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap p-5 font-mono text-[11px] leading-7 text-[#dfe8da]">
            <code>{lesson.code}</code>
          </pre>
        </div>
      </div>
    </article>
  );
}
