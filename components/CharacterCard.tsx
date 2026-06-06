
import React from 'react';
import { JapaneseChar } from '../types';

interface CharacterCardProps {
  char: JapaneseChar;
  onClick: (char: JapaneseChar) => void;
  isSpeaking?: boolean;
  onSpeak?: (char: JapaneseChar) => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ char, onClick, isSpeaking = false, onSpeak }) => {
  return (
    <div
      onClick={() => onClick(char)}
      className={`group relative flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border-2 cursor-pointer ${
        isSpeaking 
          ? 'border-pink-500 bg-pink-50/20 scale-102 ring-4 ring-pink-100' 
          : 'border-transparent hover:border-pink-300 active:scale-95'
      }`}
    >
      {/* Speaker Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSpeak?.(char);
        }}
        className={`absolute top-2 left-2 p-2 rounded-xl transition-all duration-200 z-10 ${
          isSpeaking 
            ? 'bg-pink-500 text-white scale-105 shadow-md shadow-pink-200' 
            : 'text-gray-400 hover:text-pink-500 hover:bg-pink-50 active:scale-90'
        }`}
        title="Nghe phát huy âm"
      >
        {isSpeaking ? (
          <span className="flex items-end justify-center space-x-[2px] h-4 w-4 pb-[2px]">
            <span className="w-[3px] h-2 bg-white rounded-full animate-bounce [animation-duration:1s]" />
            <span className="w-[3px] h-3 bg-white rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.15s]" />
            <span className="w-[3px] h-1.5 bg-white rounded-full animate-bounce [animation-duration:1.2s] [animation-delay:0.3s]" />
          </span>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      <span className={`text-4xl md:text-5xl font-bold mb-2 font-noto-sans-jp transition-colors ${
        isSpeaking ? 'text-pink-600 scale-105 transform' : 'text-gray-800'
      }`}>
        {char.char}
      </span>
      <span className={`text-sm font-semibold uppercase tracking-widest transition-colors ${
        isSpeaking ? 'text-pink-500' : 'text-gray-400'
      }`}>
        {char.romaji}
      </span>

      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </div>
    </div>
  );
};

export default CharacterCard;

