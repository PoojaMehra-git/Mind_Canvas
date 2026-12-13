import {useEffect} from "react";
import{X, Calendar, Sparkles} from "lucide-react";

export default function EntryModel({entry, onClose}) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if(e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);        
    }, [onClose]);

    if(!entry) return null;

    return (
        <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-xs p-4"
        >
            <div
            onClick={(e) => e.stopPropagation()}    
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-stone-50 p-6 sm:p-8 shadow-xl border border-stone-200"
            >
              {/* Header: Date aur Close Button */}
              <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
            <Calendar className="w-4 h-4" />
            <span>{entry.dateFormatted}</span>
          </div>  
          <button
           onClick={onClose}
            aria-label="Close entry"
            className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700 transition"
            >
            <X className="w-5 h-5" />
          </button>
            </div>

           {/* Full Journal Entry */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xs uppercase tracking-wider text-stone-400 mb-2">
              Your Entry
            </h3>
            <p className="whitespace-pre-wrap text-stone-800 text-base leading-relaxed">
              {entry.rawThoughts || "No thoughts recorded."}
            </p>
          </div>

          {/* AI Reflection (agar entry mein saved hai toh) */}
          {entry.reflection && (
            <div className="rounded-xl bg-amber-50/70 border border-amber-200/60 p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>MindCanvas Reflection</span>
              </div>
              <p className="whitespace-pre-wrap text-stone-700 text-sm leading-relaxed">
                {entry.reflection}
              </p>
            </div>
          )}
        </div>
        </div>
    </div>
    );
}