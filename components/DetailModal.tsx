
import React, { useState, useEffect } from 'react';
import { JapaneseChar } from '../types';
import { generateMnemonicImage } from '../services/geminiService';
import { speakJapanese } from '../services/webSpeechService';

interface DetailModalProps {
  char: JapaneseChar | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ char, onClose }) => {
  const [mnemonicImage, setMnemonicImage] = useState<string | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    if (char) {
      const cacheKey = `mnemonic_img_${char.category}_${char.char}`;
      const cachedImg = localStorage.getItem(cacheKey);

      if (cachedImg) {
        setMnemonicImage(cachedImg);
      } else {
        setLoadingImage(true);
        generateMnemonicImage(char.mnemonicPrompt).then((imgUrl) => {
          setMnemonicImage(imgUrl);
          // Lưu vào cache để dùng cho lần sau
          if (imgUrl && !imgUrl.includes('placehold.co')) {
            localStorage.setItem(cacheKey, imgUrl);
          }
          setLoadingImage(false);
        });
      }
    } else {
      setMnemonicImage(null);
    }
  }, [char]);

  if (!char) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
        <div className="bg-gradient-to-br from-pink-500 to-rose-400 p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-9xl font-bold font-noto-sans-jp leading-none mb-2">{char.char}</h2>
              <p className="text-3xl font-medium opacity-90 tracking-widest">{char.romaji.toUpperCase()}</p>
            </div>
            <button
              onClick={() => speakJapanese(char.char)}
              className="mb-2 p-5 bg-white/20 hover:bg-white/30 rounded-full transition-all active:scale-90"
              title="Nghe phát âm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
              <span className="mr-2">🖼️</span> Mẹo nhớ hình ảnh (AI Vẽ)
            </h3>
            <div className="relative aspect-square w-full bg-pink-50 rounded-3xl overflow-hidden border border-pink-100 flex items-center justify-center">
              {loadingImage ? (
                <div className="flex flex-col items-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mb-4"></div>
                  <p className="text-pink-400 font-medium animate-pulse">AI đang vẽ mẹo nhớ...</p>
                </div>
              ) : mnemonicImage ? (
                <img src={mnemonicImage} alt="Mnemonic" className="w-full h-full object-cover" />
              ) : null}
            </div>
            <p className="mt-4 text-gray-700 text-center font-medium italic text-lg">
              "{char.mnemonic}"
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center">
              <span className="mr-2">📚</span> Ví dụ
            </h3>
            <div 
              className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer group border border-transparent hover:border-gray-200"
              onClick={() => speakJapanese(char.example.word)}
            >
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-gray-800 font-noto-sans-jp">{char.example.word}</span>
                  <span className="text-lg text-gray-500">[{char.example.reading}]</span>
                </div>
                <p className="text-gray-600 text-lg">{char.example.meaning}</p>
              </div>
              <div className="bg-pink-100 p-3 rounded-full text-pink-500 opacity-50 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              </div>
            </div>
          </section>
          
          <button
            onClick={onClose}
            className="w-full py-5 bg-gray-900 text-white text-lg font-bold rounded-2xl hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200"
          >
            Đã thuộc!
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
