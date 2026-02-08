
import React, { useState, useEffect } from 'react';
import { ViewMode, SlamEntry } from './types';
import { SLAM_QUESTIONS, STORAGE_KEY } from './constants';
import { analyzeEntry } from './services/geminiService';
import { EntryCard } from './components/EntryCard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.HOME);
  const [entries, setEntries] = useState<SlamEntry[]>([]);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved entries", e);
      }
    }
  }, []);

  // Save entries to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleInputChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    setIsSubmitting(true);
    
    // Call AI for enrichment
    const aiResult = await analyzeEntry(formData as any);

    const newEntry: SlamEntry = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      name: formData.name,
      nickname: formData.nickname || '',
      birthday: formData.birthday || '',
      hobby: formData.hobby || '',
      favFood: formData.favFood || '',
      favMovie: formData.favMovie || '',
      bestMemory: formData.bestMemory || '',
      secret: formData.secret || '',
      message: formData.message || '',
      aiVibe: aiResult.vibe,
      aiTitle: aiResult.title,
    };

    setEntries(prev => [newEntry, ...prev]);
    setIsSubmitting(false);
    setFormData({});
    setView(ViewMode.BROWSE);
  };

  const deleteEntry = (id: string) => {
    if (window.confirm("Are you sure you want to remove this memory?")) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const filteredEntries = entries.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.nickname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-pink-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView(ViewMode.HOME)}
          >
            <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center text-white shadow-lg rotate-3">
              <i className="fa-solid fa-book-open text-xl"></i>
            </div>
            <h1 className="marker-font text-2xl text-pink-600 hidden sm:block">SlamBook</h1>
          </div>

          <nav className="flex gap-2">
            <button 
              onClick={() => setView(ViewMode.FILL)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${view === ViewMode.FILL ? 'bg-pink-500 text-white shadow-md' : 'bg-pink-50 text-pink-600 hover:bg-pink-100'}`}
            >
              <i className="fa-solid fa-pen-nib mr-2"></i> Write Entry
            </button>
            <button 
              onClick={() => setView(ViewMode.BROWSE)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${view === ViewMode.BROWSE ? 'bg-indigo-500 text-white shadow-md' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
            >
              <i className="fa-solid fa-eye mr-2"></i> View Book ({entries.length})
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        {view === ViewMode.HOME && (
          <div className="text-center py-12 md:py-24">
            <div className="relative inline-block mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-indigo-400 rounded-full blur opacity-75 animate-pulse"></div>
              <img 
                src="https://picsum.photos/seed/slambook/400/300" 
                alt="Nostalgic vibes" 
                className="relative rounded-3xl shadow-2xl border-4 border-white w-64 md:w-80 h-48 md:h-60 object-cover"
              />
            </div>
            <h2 className="marker-font text-4xl md:text-6xl text-pink-600 mb-6 drop-shadow-sm">
              Keep the memories <br/> alive, forever!
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed">
              Welcome to your digital Slam Book. A cozy corner of the web to collect thoughts, 
              secrets, and laughs from your best friends.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setView(ViewMode.FILL)}
                className="bg-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-xl hover:bg-pink-600 transform hover:-translate-y-1 transition-all"
              >
                Pass the Book <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
              <button 
                onClick={() => setView(ViewMode.BROWSE)}
                className="bg-white text-pink-600 border-2 border-pink-500 px-8 py-4 rounded-2xl font-bold text-xl shadow-lg hover:bg-pink-50 transform hover:-translate-y-1 transition-all"
              >
                Browse Memories
              </button>
            </div>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
               <img src="https://picsum.photos/seed/friend1/200/200" className="rounded-xl" alt="sticker1" />
               <img src="https://picsum.photos/seed/friend2/200/200" className="rounded-xl" alt="sticker2" />
               <img src="https://picsum.photos/seed/friend3/200/200" className="rounded-xl" alt="sticker3" />
               <img src="https://picsum.photos/seed/friend4/200/200" className="rounded-xl" alt="sticker4" />
            </div>
          </div>
        )}

        {view === ViewMode.FILL && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl paper-shadow p-8 mb-10 border-t-8 border-pink-500">
              <div className="mb-8">
                <h2 className="marker-font text-3xl text-gray-800">Fill the Book!</h2>
                <p className="text-gray-500">Don't be shy, tell me everything...</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {SLAM_QUESTIONS.map((q) => (
                  <div key={q.id}>
                    <label className="block text-sm font-bold text-gray-700 mb-2 px-1">
                      {q.label} {q.required && <span className="text-red-500">*</span>}
                    </label>
                    {q.type === 'textarea' ? (
                      <textarea
                        required={q.required}
                        value={formData[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        placeholder={q.placeholder}
                        rows={3}
                        className="w-full px-4 py-3 bg-pink-50 border-2 border-transparent focus:border-pink-300 focus:bg-white rounded-2xl outline-none transition-all resize-none"
                      />
                    ) : (
                      <input
                        type={q.type}
                        required={q.required}
                        value={formData[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        placeholder={q.placeholder}
                        className="w-full px-4 py-3 bg-pink-50 border-2 border-transparent focus:border-pink-300 focus:bg-white rounded-2xl outline-none transition-all"
                      />
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-pink-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-circle-notch animate-spin"></i>
                      AI is Reading your Mind...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-heart"></i>
                      Finish and Sign!
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

        {view === ViewMode.BROWSE && (
          <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
              <div>
                <h2 className="marker-font text-4xl text-gray-800">The Book of Us</h2>
                <p className="text-gray-500">{entries.length} friends have signed so far</p>
              </div>
              
              <div className="relative">
                <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input 
                  type="text"
                  placeholder="Search for a friend..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm outline-none focus:ring-2 focus:ring-pink-200 w-full md:w-64 transition-all"
                />
              </div>
            </div>

            {entries.length === 0 ? (
              <div className="text-center py-20 bg-white/50 rounded-3xl border-4 border-dashed border-gray-200">
                <i className="fa-solid fa-box-open text-6xl text-gray-200 mb-4"></i>
                <h3 className="text-xl font-bold text-gray-400">Your book is empty!</h3>
                <p className="text-gray-400 mb-6">Start by filling out an entry yourself.</p>
                <button 
                  onClick={() => setView(ViewMode.FILL)}
                  className="bg-pink-500 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-pink-600 transition-all"
                >
                  Be the First!
                </button>
              </div>
            ) : filteredEntries.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 italic">No friends found matching "{searchTerm}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredEntries.map(entry => (
                  <EntryCard key={entry.id} entry={entry} onDelete={deleteEntry} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Action for Mobiles */}
      {view !== ViewMode.FILL && (
        <button 
          onClick={() => setView(ViewMode.FILL)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-pink-500 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all z-40 md:hidden"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      )}
    </div>
  );
};

export default App;
