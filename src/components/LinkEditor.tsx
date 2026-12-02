import { useState } from 'react';
import type { Link } from '../types/Subject';

type Props = {
  links: Link[];
  onSave: (links: Link[]) => void;
  onClose: () => void;
};

export default function LinkEditor({ links, onSave, onClose }: Props) {
  const [editedLinks, setEditedLinks] = useState<Link[]>(links);

  const handleAdd = () => {
    setEditedLinks([...editedLinks, { label: '', url: '' }]);
  };

  const handleRemove = (index: number) => {
    setEditedLinks(editedLinks.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof Link, value: string) => {
    const newLinks = [...editedLinks];
    newLinks[index][field] = value;
    setEditedLinks(newLinks);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <div className="w-full max-w-lg rounded-[32px] border border-white/20 bg-zinc-900/60 backdrop-blur-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-violet-500/10 blur-[80px]" />
        
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20">
              <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            Edytuj linki
          </h3>
          
          <div className="space-y-4 max-h-[50vh] overflow-y-auto mb-8 pr-2 custom-scrollbar">
            {editedLinks.map((link, index) => (
              <div key={index} className="flex gap-3 items-start bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group/item">
                <div className="flex-1 space-y-3">
                  <input
                    type="text"
                    placeholder="Etykieta (np. Teams)"
                    value={link.label}
                    onChange={(e) => handleChange(index, 'label', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all placeholder:text-zinc-600"
                  />
                  <input
                    type="text"
                    placeholder="URL"
                    value={link.url}
                    onChange={(e) => handleChange(index, 'url', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all placeholder:text-zinc-600"
                  />
                </div>
                <button
                  onClick={() => handleRemove(index)}
                  className="p-2.5 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                  title="Usuń link"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
            
            <button
              onClick={handleAdd}
              className="w-full py-4 border-2 border-dashed border-white/5 rounded-2xl text-zinc-500 hover:text-zinc-300 hover:border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-2 group/add"
            >
              <div className="p-1 rounded-full bg-zinc-800 group-hover/add:bg-zinc-700 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              Dodaj link
            </button>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3.5 rounded-2xl border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition font-medium"
            >
              Anuluj
            </button>
            <button
              onClick={() => onSave(editedLinks.filter(l => l.label && l.url))}
              className="flex-1 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 transition-all font-semibold shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]"
            >
              Zapisz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
