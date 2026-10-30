const STORAGE_KEY = 'mindcanvas_storage';

// To fetch all saved journals
export const getSavedEntries = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];                        
  } catch (error) {
    console.error('Failed to load entries from localStorage:', error);
    return [];
  }
};

// To save a new journal entry
export const saveNewEntry = (entryData) => {
  try {
    const existingEntries = getSavedEntries();

    const newEntry = {
        id: `entry_${Date.now()}`,
        createdAt: new Date().toISOString(),
        dateFormatted: new Intl.DateTimeFormat('en-IN', {
            day: 'numeric',
            month: 'short',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
        }).format(new Date()),
        ...entryData,
    };

    const updatedEntries = [...existingEntries, newEntry];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return newEntry;
  } catch (error) {
    console.error('Failed to save entry to localStorage:', error);
    return null;
  }

};

 // To delete a journal entry 
  export const deleteEntry = (id) => {
    const currentEntries = getSavedEntries();
    const updatedEntries = currentEntries.filter((entry) => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    return updatedEntries;
    
  };