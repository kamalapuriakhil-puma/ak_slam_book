
import React from 'react';
import { SlamEntry } from '../types';

interface EntryCardProps {
  entry: SlamEntry;
  onDelete: (id: string) => void;
}

export const EntryCard: React.FC<EntryCardProps> = ({ entry, onDelete }) => {
  return (
    <div className="bg-white rounded-3xl paper-shadow p-6 mb-8 border-4 border-dashed border-pink-200 relative transform hover:scale-[1.01] transition-all">
      <button 
        onClick={() => onDelete(entry.id)}
        className="absolute top-4 right-4 text-pink-300 hover:text-red-500 transition-colors"
      >
        <i className="fa-solid fa-trash-can text-xl"></i>
      </button>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <h2 className="marker-font text-3xl text-pink-600 mb-1">{entry.name}</h2>
          {entry.aiTitle && (
            <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              ✨ {entry.aiTitle}
            </span>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Nickname</p>
              <p className="text-gray-700 italic">"{entry.nickname || 'None'}"</p>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Birthday</p>
              <p className="text-gray-700">{entry.birthday || 'Mystery'}</p>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <section>
              <h4 className="font-bold text-pink-500 border-b border-pink-100 mb-1">Favorites</h4>
              <p className="text-sm"><span className="font-semibold text-gray-500">Food:</span> {entry.favFood || 'Everything!'}</p>
              <p className="text-sm"><span className="font-semibold text-gray-500">Movie:</span> {entry.favMovie || 'Too many to name'}</p>
              <p className="text-sm"><span className="font-semibold text-gray-500">Hobby:</span> {entry.hobby || 'Being awesome'}</p>
            </section>

            <section>
              <h4 className="font-bold text-pink-500 border-b border-pink-100 mb-1">Our Best Memory</h4>
              <p className="text-gray-700 italic bg-pink-50 p-3 rounded-lg text-sm">
                {entry.bestMemory || 'Every moment we spend together!'}
              </p>
            </section>

            <section>
              <h4 className="font-bold text-pink-500 border-b border-pink-100 mb-1">A Little Secret</h4>
              <p className="text-gray-700 blur-[2px] hover:blur-0 transition-all cursor-help bg-gray-50 p-3 rounded-lg text-sm">
                {entry.secret || 'My lips are sealed...'}
              </p>
              <p className="text-[10px] text-gray-400 mt-1 italic">(Hover to reveal the secret)</p>
            </section>

            <section>
              <h4 className="font-bold text-pink-500 border-b border-pink-100 mb-1">Message for Me</h4>
              <p className="marker-font text-lg text-indigo-600">
                {entry.message}
              </p>
            </section>
          </div>
        </div>

        {entry.aiVibe && (
          <div className="md:w-64 bg-indigo-50 rounded-2xl p-4 border-2 border-indigo-100">
            <h5 className="font-bold text-indigo-700 text-xs uppercase tracking-widest mb-2 flex items-center">
              <i className="fa-solid fa-sparkles mr-2"></i> AI Friendship Vibe
            </h5>
            <p className="text-sm text-indigo-800 leading-relaxed italic">
              "{entry.aiVibe}"
            </p>
          </div>
        )}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100 text-[10px] text-gray-400 flex justify-between">
        <span>Recorded: {new Date(entry.timestamp).toLocaleDateString()}</span>
        <span>ID: {entry.id.substring(0, 8)}</span>
      </div>
    </div>
  );
};
