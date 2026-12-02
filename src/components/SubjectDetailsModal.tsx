import type { Link } from '../types/Subject';

type Props = {
  subjectName: string;
  links: Link[];
  onClose: () => void;
};

export default function SubjectDetailsModal({ subjectName, links, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <div className="w-full max-w-md rounded-[32px] border border-white/20 bg-zinc-900/60 backdrop-blur-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-violet-500/10 blur-[60px]" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-white pr-8">{subjectName}</h2>
            <button 
              onClick={onClose} 
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-widest ml-1">Linki i materiały</h3>
            
            {links.length > 0 ? (
              <div className="grid gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {links.map((link: any, idx) => {
                  if (link.isHeader) {
                    return (
                      <div key={idx} className="mt-4 first:mt-0 mb-1 px-1">
                        <span className="text-xs font-bold text-cyan-400/80 uppercase tracking-wider">{link.label}</span>
                      </div>
                    );
                  }

                  if (link.isDisabled) {
                    return (
                      <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5 opacity-50">
                        <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700">
                          <svg className="w-5 h-5 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                        </div>
                        <span className="text-sm text-zinc-500 italic">{link.label}</span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20">
                          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                        <span className="font-semibold text-zinc-200 group-hover:text-white transition-colors">{link.label}</span>
                      </div>
                      <svg className="w-5 h-5 text-zinc-600 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-zinc-500 bg-white/5 rounded-2xl border border-dashed border-white/10">
                Brak przypisanych linków do tego przedmiotu.
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-8 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all font-semibold"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
}
