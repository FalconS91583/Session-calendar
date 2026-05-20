import { useMemo, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SubjectCard from "./components/SubjectCard";
import TimelineView from "./components/TimelineView";
import CalendarView from "./components/CalendarView";
import AuthModal from "./components/AuthModal";
import LinkEditor from "./components/LinkEditor";
import SubjectDetailsModal from "./components/SubjectDetailsModal";

import { useSubjects } from "./hooks/useSubjects";
import { useCompletedTerms } from "./hooks/useCompletedTerms";
import { useAuth } from "./hooks/useAuth";

import { getEarliestDate } from "./utils/getTerms";

export default function App() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"list" | "timeline" | "calendar">("timeline");
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const [editingSubject, setEditingSubject] = useState<{name: string, links: any[]} | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<{name: string, links: any[]} | null>(null);

  const {
    subjects,
    lastUpdate,
    updateSubjectLinks
  } = useSubjects();

  const { isAdmin, login, logout } = useAuth();

  const {
    termStatuses,
    togglePassed,
    toggleFailed,
  } = useCompletedTerms();

  const filteredSubjects = useMemo(() => {
    return subjects
      .filter((subject) =>
        subject.Przedmiot
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .sort((a, b) => {
        return (
          getEarliestDate(a).getTime() -
          getEarliestDate(b).getTime()
        );
      });
  }, [subjects, search]);

  return (
    <div className="min-h-screen text-white overflow-hidden relative">
      {/* ... background same as before ... */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#12121A_0%,#09090D_45%,#050507_100%)]" />
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:42px_42px]" />
        <div className="absolute top-[-200px] left-[-100px] w-[800px] h-[800px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-[-250px] right-[-150px] w-[800px] h-[800px] rounded-full bg-cyan-600/15 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-start mb-4">
          <Header lastUpdate={lastUpdate} />
          <button 
            onClick={() => isAdmin ? logout() : setShowAuthModal(true)}
            className={`hidden sm:block px-4 py-2 rounded-xl border text-sm transition ${isAdmin ? 'border-red-500/20 bg-red-500/10 text-red-400' : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'}`}
          >
            {isAdmin ? 'Wyloguj' : 'Panel Admina'}
          </button>
        </div>

        {/* View Switcher */}
        <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl mb-8 w-fit mx-auto sm:mx-0">
          <button
            onClick={() => setView("timeline")}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition ${view === "timeline" ? "bg-white/10 text-white shadow-lg" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            Terminarz
          </button>
          <button
            onClick={() => setView("calendar")}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition ${view === "calendar" ? "bg-white/10 text-white shadow-lg" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            Kalendarz
          </button>
          <button
            onClick={() => setView("list")}
            className={`px-6 py-2 rounded-xl text-sm font-medium transition ${view === "list" ? "bg-white/10 text-white shadow-lg" : "text-zinc-400 hover:text-zinc-200"}`}
          >
            Lista
          </button>
        </div>

        {view === "list" ? (
          <>
            <SearchBar value={search} onChange={setSearch} />
            <div className="grid gap-6">
              {filteredSubjects.map((subject) => (
                <SubjectCard
                  key={subject.Przedmiot}
                  subject={subject}
                  isAdmin={isAdmin}
                  onEditLinks={(name, links) => setEditingSubject({name, links})}
                  termStatuses={termStatuses}
                  onTogglePassed={togglePassed}
                  onToggleFailed={toggleFailed}
                />
              ))}
            </div>
          </>
        ) : view === "timeline" ? (
          <TimelineView 
            subjects={subjects} 
            isAdmin={isAdmin}
            onEditLinks={(name, links) => setEditingSubject({name, links})}
            onSelectSubject={(name, links) => setSelectedSubject({name, links})}
          />
        ) : (
          <CalendarView 
            subjects={subjects} 
            isAdmin={isAdmin}
            onEditLinks={(name, links) => setEditingSubject({name, links})}
            onSelectSubject={(name, links) => setSelectedSubject({name, links})}
          />
        )}
      </div>

      {showAuthModal && (
        <AuthModal 
          onLogin={login} 
          onClose={() => setShowAuthModal(false)} 
        />
      )}

      {editingSubject && (
        <LinkEditor
          links={editingSubject.links}
          onSave={(links) => {
            updateSubjectLinks(editingSubject.name, links);
            setEditingSubject(null);
          }}
          onClose={() => setEditingSubject(null)}
        />
      )}

      {selectedSubject && (
        <SubjectDetailsModal
          subjectName={selectedSubject.name}
          links={selectedSubject.links}
          onClose={() => setSelectedSubject(null)}
        />
      )}
    </div>
  );
}