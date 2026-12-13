import {useState} from "react";
import EntryModal from "./EntryModal";
import { Trash2, BookOpen, Search, X } from "lucide-react";

export default function JournalDrawer({ isOpen, onClose, entries = [], onDelete }) {
  const [selectedMood, setSelectedMood] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEntry, setSelectedEntry] = useState(null);

  const moods = ["All", ...new Set(entries.map((e) => e.mood || "Reflective"))];

  // const displayedEntries = selectedMood === "All" 
  // ? entries
  // : entries.filter((e) => (e.mood || "Reflective").toLowerCase() === selectedMood.toLowerCase());

  const filteredEntries = entries.filter((entry) => {
    const matchMood = selectedMood === "All" || 
    entry.mood?.toLowerCase() === selectedMood.toLowerCase();

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch = !query ||
    entry.thought?.toLowerCase().includes(query) ||
    entry.reflection?.toLowerCase().includes(query);

    return matchMood && matchesSearch;
  });

if (!isOpen && !selectedEntry) return null;

  return (
    <>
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

          {/* Search Bar */}
        
           <div className="px-6 pt-3 pb-2">
           <div className="relative">
             <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search thoughts or reflections..."
                className="w-full pl-9 pr-8 py-2 text-sm rounded-xl bg-[#FAF0D3]/60 border border-[#ebd0b0]/60 text-stone-700 placeholder:text-stone-400 focus:outline-none focus:border-[#2D5B27]/50"
              />
                {searchQuery && (
                 <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                 >
                   <X className="w-4 h-4" />
                 </button>
                )}
                </div>
             </div>

          {/* Mood Filter Chips */}
          {entries.length > 0 && (
            <div className="flex gap-2 px-6 py-2 overflow-x-auto border-b border-stone-100 no-scrollbar">
              {moods.map((mood) => {
                const isActive = selectedMood.toLowerCase() === mood.toLowerCase();
                return (
                  <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                 className={`text-xs px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
            isActive
              ? "bg-stone-800 text-white font-medium"
              : "bg-stone-100 text-stone-600 hover:bg-stone-200"
          }`}
                  >
                    {mood}
                  </button>
                );
              })}

            </div>

          )}

          {/* Entries List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {entries.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center px-4">
    <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
      <BookOpen className="w-6 h-6" />
    </div>
    <p className="text-stone-600 font-medium text-sm">No reflections saved yet</p>
    <p className="text-stone-400 text-xs mt-1 max-w-50">
      When you reflect and hit &quot;Save to Journal&quot;, your thoughts will appear here.
    </p>
  </div>
            ) : filteredEntries.length === 0 ? (
                <div className="text-center py-10 text-sm text-stone-500">
                  <p>No journal entries match your search.</p>
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="mt-2 text-[#2D5B27] font-medium hover:underline">
                    Clear search
                      </button>
                  )}
                </div>
              ) : (
              
              filteredEntries.map((entry) => (
                <div 
                  key={entry.id} 
                  onClick={() => setSelectedEntry(entry)}
                  className="p-4 rounded-2xl bg-[#F7E1C7]/50 border border-[#ebd0b0]/30 hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {entry.mood || 'Reflective'}
                    </span>
                    <span className="text-xs text-gray-400">{entry.dateFormatted}</span>
                    <button
                     onClick={(e) => { 
                      e.stopPropagation();
                      onDelete(entry.id)}}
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

    <EntryModal
      entry={selectedEntry}
      onClose={() => setSelectedEntry(null)}
    />
    </>
  );
}