import type { Subject, Link } from "../types/Subject";
import TermItem from "./TermItem";

import { getTerms } from "../utils/getTerms";

type Props = {
  subject: Subject;
  isAdmin: boolean;
  onEditLinks: (subjectName: string, links: Link[]) => void;

termStatuses: Record<
  string,
  "passed" | "failed"
>;

onTogglePassed: (
  subject: string,
  label: string
) => void;

onToggleFailed: (
  subject: string,
  label: string
) => void;
};

export default function SubjectCard({
  subject,
  isAdmin,
  onEditLinks,
termStatuses,
onTogglePassed,
onToggleFailed,
}: Props) {
  const terms = getTerms(subject);

  return (
<div
  className="
    group
    relative
    overflow-hidden
    rounded-[32px]
    border
    border-white/10
    bg-zinc-950/40
    backdrop-blur-2xl
    p-7
    transition-all
    duration-500
    hover:scale-[1.01]
    hover:border-white/20
    hover:bg-zinc-900/50
    shadow-2xl
  "
>

  {/* glow hover */}
  <div
    className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition-opacity
      duration-700
      bg-gradient-to-br
      from-violet-500/10
      via-transparent
      to-cyan-500/10
      pointer-events-none
    "
  />

  <div className="relative z-10">

        <div className="flex items-start justify-between gap-4 flex-wrap">

          <div className="flex-1">

            <div className="flex items-center gap-4">
              <h2
                className="
                  text-2xl
                  md:text-3xl
                  font-bold
                  tracking-tight
                  text-zinc-100
                "
              >
                {subject.Przedmiot}
              </h2>
              {isAdmin && (
                <button
                  onClick={() => onEditLinks(subject.Przedmiot, subject.links || [])}
                  className="p-2 text-zinc-500 hover:text-cyan-400 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </button>
              )}
            </div>

            {subject.links && subject.links.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {subject.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition flex items-center gap-1.5"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {subject["Warunki"] && (
              <div
                className="
                  mt-5
                  inline-flex
                  items-start
                  gap-3
                  rounded-2xl
                  border
                  border-cyan-400/10
                  bg-cyan-400/[0.04]
                  px-4
                  py-3
                  max-w-4xl
                "
              >

                <div
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-cyan-400
                    shrink-0
                    mt-2
                  "
                />

                <p
                  className="
                    text-zinc-200
                    leading-relaxed
                  "
                >
                  {subject["Warunki"]}
                </p>

              </div>
            )}

          </div>

          <div
            className={`
              px-4
              py-2
              rounded-2xl
              border
              text-sm
              whitespace-nowrap

              ${
                terms.length === 0
                          ? `
                            bg-zinc-500/10
                            border-zinc-500/20
                            text-zinc-300
                          `
                          :
                terms.length === 1
                  ? `
                    bg-emerald-500/10
                    border-emerald-500/20
                    text-emerald-300
                  `
                  : terms.length === 2
                  ? `
                    bg-cyan-500/10
                    border-cyan-500/20
                    text-cyan-300
                  `
                  : terms.length === 3
                  ? `
                    bg-yellow-500/10
                    border-yellow-500/20
                    text-yellow-300
                  `
                  : `
                    bg-red-500/10
                    border-red-500/20
                    text-red-300
                  `
              }
            `}
          >
            {terms.length} terminów
          </div>

        </div>

        <div className="mt-7 grid gap-3">

          {terms.map((term) => {
                const status =
                termStatuses[
                    `${subject.Przedmiot}-${term.label}`
                ];

            return (
              <TermItem
                key={term.label}
                label={term.label}
                value={term.value}
                status={status}
                onLeftClick={() =>
                    onTogglePassed(
                    subject.Przedmiot,
                    term.label
                    )
                }
                onRightClick={() =>
                    onToggleFailed(
                    subject.Przedmiot,
                    term.label
                    )
                }
                />
            );
          })}

        </div>

      </div>

    </div>
  );
}