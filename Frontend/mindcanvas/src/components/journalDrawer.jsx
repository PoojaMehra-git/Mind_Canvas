import { Trash2 } from "lucide-react";

export default function JournalDrawer({ isOpen, onClose, entries = [], onDelete }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif text-gray-800">Past Journals</h2>
              <p className="text-xs text-gray-400 mt-1">{entries.length} reflections saved</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition"
            >
              ✕
            </button>
          </div>

          {/* Entries List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {entries.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm">
                No past journals yet. Save your first reflection! 🌿
              </div>
            ) : (
              entries.map((entry) => (
                <div 
                  key={entry.id} 
                  className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100/60 hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {entry.mood || 'Reflective'}
                    </span>
                    <span className="text-xs text-gray-400">{entry.dateFormatted}</span>
                    <button
                     onClick={() => onDelete(entry.id)}
                     className="text-gray-400 hover:text-red-500 text-xs p-1 transition"
                     title="Delete entry" 
                    >
                     <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 italic mb-2 line-clamp-2">
                    "{entry.rawThought}"
                  </p>

                  <p className="text-sm text-gray-700 leading-relaxed font-serif">
                    {entry.reflection}
                  </p>

                  {entry.microActions && entry.microActions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-amber-200/40">
                      <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                        Micro-action
                      </p>
                      <p className="text-xs text-gray-600">
                        • {entry.microActions[0]}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
}