import { useMemo } from 'react';
import type { Subject } from '../types/Subject';
import { getTerms } from '../utils/getTerms';
import { parsePolishDate } from '../utils/parsePolishDate';

type Props = {
  subjects: Subject[];
  isAdmin: boolean;
  onEditLinks: (subjectName: string, links: any[]) => void;
  onSelectSubject: (subjectName: string, links: any[]) => void;
};

type CalendarEvent = {
  subjectName: string;
  termLabel: string;
  date: Date;
  dateStr: string;
  links: any[];
};

export default function TimelineView({ subjects, isAdmin, onEditLinks, onSelectSubject }: Props) {
  const events = useMemo(() => {
    const allEvents: CalendarEvent[] = [];
    
    subjects.forEach(subject => {
      const terms = getTerms(subject);
      terms.forEach(term => {
        const date = parsePolishDate(term.value || '');
        if (date) {
          allEvents.push({
            subjectName: subject.Przedmiot,
            termLabel: term.label,
            date,
            dateStr: term.value || '',
            links: subject.links || []
          });
        }
      });
    });

    return allEvents.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [subjects]);

  const groupedEvents = useMemo(() => {
    const groups: Record<string, CalendarEvent[]> = {};
    events.forEach(event => {
      const key = event.date.toDateString();
      if (!groups[key]) groups[key] = [];
      groups[key].push(event);
    });
    return groups;
  }, [events]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getColorClass = (date: Date) => {
    const diff = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return 'border-zinc-800 bg-zinc-900/40 text-zinc-500';
    if (diff === 0) return 'border-red-500/50 bg-red-500/10 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.1)]';
    
    const ratio = Math.min(diff / 21, 1); // 3 weeks horizon
    
    if (ratio < 0.25) return 'border-red-500/30 bg-red-500/5 text-red-400';
    if (ratio < 0.5) return 'border-orange-500/30 bg-orange-500/5 text-orange-400';
    if (ratio < 0.75) return 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400';
    return 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      <div className="space-y-8">
        {Object.entries(groupedEvents).map(([dateStr, dayEvents]) => {
          const date = dayEvents[0].date;
          const isToday = date.toDateString() === today.toDateString();
          const colorClass = getColorClass(date);

          return (
            <div key={dateStr} className={`relative pl-8 border-l-2 ${isToday ? 'border-red-500' : 'border-white/10'}`}>
              <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ${isToday ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-white/20'}`} />
              
              <div className="mb-4">
                <h3 className={`text-lg font-bold ${isToday ? 'text-red-400' : 'text-zinc-400'}`}>
                  {date.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })}
                  {isToday && <span className="ml-3 text-xs uppercase tracking-widest bg-red-500 text-white px-2 py-0.5 rounded">Dzisiaj</span>}
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {dayEvents.map((event, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => onSelectSubject(event.subjectName, event.links)}
                    className={`p-5 rounded-[28px] border backdrop-blur-md transition-all duration-300 hover:scale-[1.02] cursor-pointer hover:bg-white/5 ${colorClass}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-bold text-xl group-hover:text-white">{event.subjectName}</div>
                      {isAdmin && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditLinks(event.subjectName, event.links);
                          }}
                          className="p-1.5 text-zinc-500 hover:text-cyan-400 transition"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                        </button>
                      )}
                    </div>
                    <div className="text-sm opacity-80 flex justify-between items-center">
                      <span>{event.termLabel}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                        {event.dateStr}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {events.length === 0 && (
        <div className="text-center py-20 text-zinc-500">
          Brak nadchodzących terminów w kalendarzu.
        </div>
      )}
    </div>
  );
}
