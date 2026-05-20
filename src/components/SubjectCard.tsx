import type { Subject } from "../types/Subject";
import TermItem from "./TermItem";

import { getTerms } from "../utils/getEarliestDate";

type Props = {
  subject: Subject;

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
    border-white/[0.2]
    bg-[#11131A]/80
    backdrop-blur-2xl
    p-7
    transition-all
    duration-300
    hover:scale-[1.01]
    hover:border-white/20
    hover:bg-[#171A22]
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
      transition
      duration-500
      bg-gradient-to-r
      from-violet-500/7
      to-cyan-500/7
      pointer-events-none
    "
  />

  <div className="relative z-10">

        <div className="flex items-start justify-between gap-4 flex-wrap">

          <div>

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
                            bg-grey-500/10
                            border-grey-500/20
                            text-lightgrey-300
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