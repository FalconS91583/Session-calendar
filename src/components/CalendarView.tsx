import { useMemo, useState } from 'react';
import type { Subject } from '../types/Subject';
import { getTerms } from '../utils/getTerms';
import { parsePolishDate } from '../utils/parsePolishDate';

type Props = {
  subjects: Subject[];
  isAdmin: boolean;
  onEditLinks: (subjectName: string, links: any[]) => void;
  onSelectSubject: (subjectName: string, links: any[]) => void;
};

export default function CalendarView({ subjects, isAdmin, onEditLinks, onSelectSubject }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const events = useMemo(() => {
    const allEvents: any[] = [];
    subjects.forEach(subject => {
      const terms = getTerms(subject);
      terms.forEach(term => {
        const date = parsePolishDate(term.value || '');
        if (date) {
          allEvents.push({
            subjectName: subject.Przedmiot,
            termLabel: term.label,
            date,
            links: subject.links || []
          });
        }
      });
    });
    return allEvents;
  }, [subjects]);

  const monthData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const startDay = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = lastDay.getDate();
    
    const calendarDays = [];
    
    // Padding for previous month
    for (let i = 0; i < startDay; i++) {
      calendarDays.push(null);
    }
    
    // Days of current month
    for (let i = 1; i <= daysInMonth; i++) {
      calendarDays.push(new Date(year, month, i));
    }
    
    return calendarDays;
  }, [currentDate]);

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));

  return (
    <div className="max-w-5xl mx-auto px-4 pb-20">
      <div className="flex items-center justify-between mb-8 bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-xl">
        <button onClick={prevMonth} className="p-3 hover:bg-white/10 rounded-2xl transition text-zinc-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold capitalize">
          {currentDate.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={nextMonth} className="p-3 hover:bg-white/10 rounded-2xl transition text-zinc-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-3">
        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(day => (
          <div key={day} className="text-center py-2 text-sm font-bold text-zinc-500 uppercase tracking-widest mb-2">
            {day}
          </div>
        ))}
        
        {monthData.map((date, idx) => {
          if (!date) return <div key={`empty-${idx}`} className="aspect-square" />;
          
          const dayEvents = events.filter(e => e.date.toDateString() === date.toDateString());
          const isToday = date.toDateString() === new Date().toDateString();

          return (
            <div 
              key={idx} 
              onClick={() => {
                if (dayEvents.length > 0) {
                  if (dayEvents.length === 1) {
                    onSelectSubject(dayEvents[0].subjectName, dayEvents[0].links);
                  } else {
                    // Create a virtual subject that lists all exams for that day
                    const title = `${date.getDate()} ${currentDate.toLocaleDateString('pl-PL', { month: 'long' })}`;
                    
                    // We prepare a special structure for SubjectDetailsModal to handle multi-subject lists
                    // Instead of just flattening, let's create clear labels.
                    const multiLinks = dayEvents.flatMap(e => {
                      const subjectHeader = { label: `📌 ${e.subjectName} (${e.termLabel})`, url: '', isHeader: true };
                      if (e.links.length === 0) {
                        return [subjectHeader, { label: 'Brak materiałów', url: '', isDisabled: true }];
                      }
                      return [subjectHeader, ...e.links];
                    });
                    
                    onSelectSubject(title, multiLinks);
                  }
                }
              }}
              className={`
                aspect-square rounded-2xl md:rounded-3xl border p-1 md:p-3 transition-all relative overflow-hidden group cursor-pointer
                ${isToday ? 'border-cyan-500/50 bg-cyan-500/10' : 'border-white/5 bg-white/[0.02]'}
                hover:border-white/20 hover:bg-white/[0.05]
              `}
            >
              {/* Event counter - Desktop only */}
              {dayEvents.length > 0 && (
                <div className="hidden md:flex absolute top-2 right-2 w-5 h-5 items-center justify-center rounded-full bg-white/10 border border-white/10 text-[10px] font-bold text-cyan-400">
                  {dayEvents.length}
                </div>
              )}

              <span className={`text-sm md:text-lg font-bold absolute top-1 md:top-auto md:relative right-2 md:right-auto ${isToday ? 'text-cyan-400' : 'text-zinc-500'}`}>
                {date.getDate()}
              </span>
              
              {/* Mobile: Dot indicator */}
              {dayEvents.length > 0 && (
                <div className="md:hidden absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {dayEvents.slice(0, 3).map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-cyan-400" />
                  ))}
                  {dayEvents.length > 3 && <div className="w-1 h-1 rounded-full bg-white/30" />}
                </div>
              )}

              {/* Desktop: Event list */}
              <div className="hidden md:block mt-2 space-y-1 overflow-y-auto max-h-[calc(100%-2rem)] scrollbar-hide">
                {dayEvents.map((event, eIdx) => (
                  <div 
                    key={eIdx}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSubject(event.subjectName, event.links);
                    }}
                    className="text-[10px] p-1.5 rounded-lg bg-white/5 border border-white/5 leading-tight hover:border-cyan-500/30 hover:bg-white/10 transition-all"
                  >
                    <div className="font-bold text-zinc-200 truncate">{event.subjectName}</div>
                    <div className="text-zinc-500 truncate">{event.termLabel}</div>
                    {isAdmin && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditLinks(event.subjectName, event.links);
                        }}
                        className="mt-1 text-[8px] text-cyan-400/50 hover:text-cyan-400 flex items-center gap-1"
                      >
                        <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Edytuj
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
