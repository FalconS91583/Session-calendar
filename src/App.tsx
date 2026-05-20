import { useMemo, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SubjectCard from "./components/SubjectCard";

import { useSubjects } from "./hooks/useSubjects";
import { useCompletedTerms } from "./hooks/useCompletedTerms";

import { getEarliestDate } from "./utils/getEarliestDate";

export default function App() {
  const [search, setSearch] =
    useState("");

  const {
    subjects,
    lastUpdate,
  } = useSubjects();

const {
  termStatuses,
  togglePassed,
  toggleFailed,
} = useCompletedTerms();

  const filteredSubjects =
    useMemo(() => {
      return subjects
        .filter((subject) =>
          subject.Przedmiot
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
        )
        .sort((a, b) => {
          return (
            getEarliestDate(
              a
            ).getTime() -
            getEarliestDate(
              b
            ).getTime()
          );
        });
    }, [subjects, search]);

  return (
    <div className="min-h-screen text-white overflow-hidden relative">

{/* TŁO */}
<div className="fixed inset-0 -z-10 overflow-hidden">

  {/* baza */}
  <div
    className="
      absolute
      inset-0
      bg-[radial-gradient(circle_at_top_left,#12121A_0%,#09090D_45%,#050507_100%)]
    "
  />

  {/* grid */}
  <div
    className="
      absolute
      inset-0
      opacity-[0.035]
      bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
      bg-[size:42px_42px]
    "
  />

  {/* gradient top */}
  <div
    className="
      absolute
      top-[-250px]
      left-[-150px]
      w-[700px]
      h-[700px]
      rounded-full
      bg-violet-500/5
      blur-3xl
    "
  />

  {/* gradient bottom */}
  <div
    className="
      absolute
      bottom-[-300px]
      right-[-200px]
      w-[700px]
      h-[700px]
      rounded-full
      bg-cyan-500/9
      blur-3xl
    "
  />

</div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        <Header
          lastUpdate={lastUpdate}
        />

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <div className="grid gap-6">

          {filteredSubjects.map(
            (subject) => (
              <SubjectCard
                key={
                  subject.Przedmiot
                }
                subject={subject}
               termStatuses={
                termStatuses
              }
              onTogglePassed={
                togglePassed
              }
              onToggleFailed={
                toggleFailed
              }
              />
            )
          )}

        </div>

      </div>

    </div>
  );
}