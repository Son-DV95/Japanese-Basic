
import React, { useState, useMemo } from 'react';
import { AlphabetType, JapaneseChar } from './types';
import { hiraganaData, katakanaData } from './data/alphabet';
import CharacterCard from './components/CharacterCard';
import DetailModal from './components/DetailModal';
import { speakJapanese } from './services/webSpeechService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AlphabetType>('hiragana');
  const [selectedChar, setSelectedChar] = useState<JapaneseChar | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [speakingChar, setSpeakingChar] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(() => {
    return Number(localStorage.getItem('nihongo_speech_rate') || '0.85');
  });

  const handleSpeechRateChange = (rate: number) => {
    setSpeechRate(rate);
    localStorage.setItem('nihongo_speech_rate', rate.toString());
  };

  const handleSpeak = async (text: string) => {
    setSpeakingChar(text);
    try {
      await speakJapanese(text, { rate: speechRate });
    } catch (e) {
      console.error("Speech error", e);
    } finally {
      setSpeakingChar(null);
    }
  };

  const currentData = useMemo(() => {
    const data = activeTab === 'hiragana' ? hiraganaData : katakanaData;
    if (!searchQuery) return data;
    return data.filter(item => 
      item.char.includes(searchQuery) || 
      item.romaji.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header Section */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-pink-100 px-4 py-4 mb-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-pink-200">
              あ
            </div>
            <h1 className="text-xl font-bold text-gray-800">Nihongo Master</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Speed Controller */}
            <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-2xl text-xs md:text-sm shadow-inner">
              <span className="text-gray-500 px-2 font-medium hidden sm:inline">Tốc độ phát:</span>
              <button 
                onClick={() => handleSpeechRateChange(0.65)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  speechRate === 0.65 
                    ? 'bg-white text-pink-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Chậm (0.65x)"
              >
                🐢 Chậm
              </button>
              <button 
                onClick={() => handleSpeechRateChange(0.85)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  speechRate === 0.85 
                    ? 'bg-white text-pink-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Thường (0.85x)"
              >
                🚶 Thường
              </button>
              <button 
                onClick={() => handleSpeechRateChange(1.0)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                  speechRate === 1.0 
                    ? 'bg-white text-pink-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Nhanh (1.0x)"
              >
                ⚡ Nhanh
              </button>
            </div>

            {/* Tab Controller */}
            <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-2xl text-xs md:text-sm shadow-inner">
              <button
                onClick={() => setActiveTab('hiragana')}
                className={`px-6 py-2 rounded-xl font-semibold transition-all ${
                  activeTab === 'hiragana' 
                    ? 'bg-white text-pink-500 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Hiragana
              </button>
              <button
                onClick={() => setActiveTab('katakana')}
                className={`px-6 py-2 rounded-xl font-semibold transition-all ${
                  activeTab === 'katakana' 
                    ? 'bg-white text-pink-500 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Katakana
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        {/* Intro */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Khám phá thế giới <span className="text-pink-500">tiếng Nhật</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Học bảng chữ cái qua những hình ảnh gợi nhớ thú vị và nghe phát âm chuẩn từ AI của Google.
          </p>
        </section>

        {/* Search Bar */}
        <div className="mb-10 max-w-md mx-auto relative group">
          <input
            type="text"
            placeholder="Tìm kiếm chữ cái hoặc Romaji..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 bg-white rounded-2xl shadow-sm border border-pink-50 focus:border-pink-300 focus:ring-4 focus:ring-pink-50 transition-all outline-none"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Character Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {currentData.map((char) => (
            <CharacterCard 
              key={char.char} 
              char={char} 
              isSpeaking={speakingChar === char.char}
              onSpeak={(c) => handleSpeak(c.char)}
              onClick={(c) => {
                handleSpeak(c.char);
                setSelectedChar(c);
              }} 
            />
          ))}
        </div>

        {currentData.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <p className="text-gray-400 text-lg">Không tìm thấy chữ cái nào phù hợp...</p>
          </div>
        )}
      </main>

      {/* Footer Hint */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xs md:max-w-md px-4">
        <div className="bg-gray-900 text-white py-3 px-6 rounded-full text-center text-sm font-medium shadow-2xl backdrop-blur-sm opacity-90">
          Chạm vào một chữ cái để xem mẹo ghi nhớ! 💡
        </div>
      </footer>

      {/* Detail Modal */}
      <DetailModal 
        char={selectedChar} 
        onClose={() => setSelectedChar(null)} 
      />
    </div>
  );
};

export default App;
