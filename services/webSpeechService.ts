/**
 * Service to handle pronunciation of Japanese characters and words
 * using the browser's Web Speech API (speechSynthesis).
 */

export interface SpeechOptions {
  rate?: number;  // Speaking rate (0.1 to 10)
  pitch?: number; // Pitch (0 to 2)
  volume?: number; // Volume (0 to 1)
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Pronounces the given Japanese text using Web Speech API (speechSynthesis).
 * It dynamically searches for available Japanese voices to ensure accurate accent and phonetic reproduction.
 */
export const speakJapanese = (text: string, options: SpeechOptions = {}): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn("Speech Synthesis is not supported in this browser.");
      reject(new Error("Web Speech API not supported"));
      return;
    }

    // Cancel any currently playing speech immediately for responsiveness
    window.speechSynthesis.cancel();

    // Create a new utterance
    // For hiragana/katakana or standalone letters, sometimes adding a Japanese context wrapper
    // helps the speech engine pick the correct pronunciation. But usually just the text is fine.
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Explicitly set language to Japanese
    utterance.lang = 'ja-JP';

    // Configure options with defaults optimized for language learning
    utterance.rate = options.rate ?? Number(localStorage.getItem('nihongo_speech_rate') || '0.85'); // default slightly slower for clear hearing
    utterance.pitch = options.pitch ?? 1.0;
    utterance.volume = options.volume ?? 1.0;

    // Retrieve Japanese voices
    const getJapaneseVoice = (): SpeechSynthesisVoice | null => {
      const voices = window.speechSynthesis.getVoices();
      
      // Look for a voice that is explicitly ja-JP
      let jpVoice = voices.find(voice => voice.lang === 'ja-JP' || voice.lang.replace('_', '-').toLowerCase() === 'ja-jp');
      
      // Fallback: look for any voice with 'ja' in the language descriptor
      if (!jpVoice) {
        jpVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('ja'));
      }
      
      // Fallback: look for Google or Microsoft Japanese voices which are common and high quality
      if (!jpVoice) {
        jpVoice = voices.find(voice => voice.name.toLowerCase().includes('japanese') || voice.name.toLowerCase().includes('nihongo'));
      }

      return jpVoice || null;
    };

    // Chrome loads voices asynchronously
    const setVoiceAndSpeak = () => {
      const voice = getJapaneseVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.onend = () => {
        activeUtterance = null;
        resolve();
      };

      utterance.onerror = (event) => {
        activeUtterance = null;
        console.error("Speech Synthesis Error:", event);
        reject(event);
      };

      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      // If voices are not loaded yet, wait for them
      window.speechSynthesis.onvoiceschanged = () => {
        setVoiceAndSpeak();
        // Clear listener to avoid memory leaks
        window.speechSynthesis.onvoiceschanged = null;
      };
    } else {
      setVoiceAndSpeak();
    }
  });
};

/**
 * Stops any active speech playback
 */
export const stopSpeaking = () => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

/**
 * Gets currently speaking state
 */
export const isSpeaking = (): boolean => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    return window.speechSynthesis.speaking;
  }
  return false;
};
