import {Lock, Sparkles,  RefreshCw} from "lucide-react";
import {useState} from "react";
import { saveNewEntry, getSavedEntries, deleteEntry } from "./utils/storage";
import JournalDrawer from "./components/JournalDrawer";
import EntryModal from "./components/EntryModal";


export default function App() {
  const [isReflected, setIsReflected] = useState(false);
  const [thoughts, setThoughts] = useState("");
  const [reflection, setReflection] = useState(null);
  const [loading, setLoading] = useState(false);
  // const[error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [savedEntries, setSavedEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);

// Drawer open karte waqt fresh entries load karne ke liye
const openDrawer = () => {
  setSavedEntries(getSavedEntries());
  setIsDrawerOpen(true);
};

const handleDeleteEntry = (id) => {
  const updated = deleteEntry(id);
  setSavedEntries(updated);
};

  const handleSaveToJournal = () => {
    if (!reflection) return;

    const entryData = saveNewEntry({
      rawThoughts: thoughts,
      mood: reflection.mood,
      reflection: reflection.reflection,
      microAction: reflection.microAction,
    });

    if (entryData) {
      setIsSaved(true);
      console.log("Entry saved:", entryData);
    }
  }

  const handleGenerateReflection = async () => {
    if (!thoughts.trim()) return;

    setLoading(true);
    // setError(null);

    try {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/reflect`, {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
       body: JSON.stringify({ journalText: thoughts }),
      });

      if(!res.ok) throw new Error("failed to generate reflection");

      const data = await res.json();
      setReflection(data);
      setIsReflected(true);
    } catch(err){
      // setError(err.message);
       console.error("Error generating reflection:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setThoughts("");
    setReflection(null);
    setIsReflected(false);
    // setError(null);
    setIsSaved(false);
  };

  return (
    <>
    <div className="flex flex-col min-h-screen bg-[#FAF0D3]">
      {/* Navbar */}
         <header className="flex items-center justify-between w-full p-4 shadow-amber-100 border-b border-[#ebd0b0]">
          <div className="flex items-center space-x-2">
          <span className="text-xl">🌿</span>
          <span className="font-serif font-semibold text-xl tracking-tight">MindCanvas</span>
          </div>

          <button
           onClick={openDrawer}
           className="flex items-center space-x-2 px-4 py-2  text-[#2D5B27] rounded-3xl hover:bg-[#cceda8]/50 focus:outline-none focus:ring-2 focus:ring-[#f5faf5]">
            <span className="font-medium">Past Journals</span>
          </button>
         </header>
              {/* Main Content */}
              <main className="flex flex-col items-center p-4 bg-[#FAF0D3] max-w-2xl mx-auto flex-1 justify-center">
                {isReflected ? (
                    <div className="w-full flex flex-col items-center">
                      {/*Mood badge*/ }
                     <span className="text-xs bg-[#E8F3EC] text-[#2D5A3E] rounded-full px-4 py-1.5 font-medium mb-4 ">
                          {reflection?.mood || "Calm"}
                     </span>
                     {/*Reflection content */}
                     <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#EBEAE5] w-full">
                      <p className="font-serif text-lg leading-relaxed text-[#2D312E] mb-6">
                            {reflection?.reflection || "Take a moment to reflect on your thoughts and feelings."}
                        </p>

                       {/* Micro-Action Box (Card ke andar) */}
                          <div className="text-sm p-4 rounded-xl bg-[#F9FAFB] text-[#4B5563] border border-[#F0EFEB]">
                             <span className="font-medium text-[#2D5A3E] block mb-1">🌱 Gentle Next Step</span>
                              <p>{reflection?.microAction || "Consider taking a short walk or practicing deep breathing to clear your mind."}</p>
                              </div>
                     </div>
                      {/*Button group*/ }  
                      <div className="flex items-center gap-3 mt-6">
                          <button 
                          onClick={handleSaveToJournal}
                          disabled={isSaved}
                          className="bg-[#3F5E4D] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#305B43]"
                          >
                            {isSaved ? "Saved to Journal" : "Save to Journal"}
                          </button>  
                           <button
                            onClick={handleReset}
                            className="bg-[#b3cabd] text-[#262926] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#b3cabd]/80"
                          >Write Another</button>   
                      </div>
                    </div>
                ) : (
                  <div className="w-full flex flex-col items-center">
                   
                 <span className="text-sm text-[#2D5B27] bg-[#d7ebd4]/60 rounded-full px-3 py-1 mb-5">
                  A quiet space to untangle your mind.
                 </span>
                 <h1 className="text-2xl md:text-4xl font-serif text-center font-normal mb-12 text-[#1F2421]">
                  What is sitting with you today?
                 </h1>
                 
                 <div className="w-full bg-white rounded-2xl shadow-sm p-6 border border-[#EBEAE5]">
                  <textarea
                  value={thoughts}
                  onChange={(e)=>setThoughts(e.target.value)}

                  placeholder="Type freely... your thoughts are safe, uncensored, and private."
                  className="w-full h-36 bg-transparent resize-none outline-none text-[#2D312E] placeholder-[#9E9D98]"
                  />
                  <div className="flex items-center justify-between pt-4 border-t border-[#F4F3F0] mt-2">
                     <span className="text-sm  text-[#9E9D98] flex items-center">
                      <Lock className="w-3.5 h-3.5" />
                      <span>100% Private</span>
                     </span>
      
                  <button 
                   disabled={loading || !thoughts.trim()}
                   onClick={handleGenerateReflection}
                  className="bg-[#2D5B27] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#23471E] disabled:opacity-40 disabled:cursor-not-allowed">
                       
                 {loading ? (<>
                       <RefreshCw className="w-4 h-4 animate-spin" />
                        <span className="ml-2">Reflecting...</span>
                  </>) : (
                    <>
                    <div className="flex items-center gap-1">
                    <Sparkles className="w-5 h-5" />
                    <span className="ml-2">Reflect & Unload</span>
                    </div>
                    </>
                  )}
                 
                  </button>
                  </div>
                 </div>
                 </div>
                   )}
          </main>
          <JournalDrawer 
         isOpen={isDrawerOpen} 
         onClose={() => setIsDrawerOpen(false)} 
         entries={savedEntries} 
         onDelete={handleDeleteEntry}
         onSelectEntry={(entry) => setSelectedEntry(entry)}
/>

<EntryModal
  entry={selectedEntry}
  onClose={() => setSelectedEntry(null)}
/>
    </div>
    </>
  );
}