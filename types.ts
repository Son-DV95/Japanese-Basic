
export interface JapaneseChar {
  char: string;
  romaji: string;
  mnemonic: string;
  mnemonicPrompt: string; // Detailed prompt for generating the mnemonic image
  example: {
    word: string;
    reading: string;
    meaning: string;
  };
  category: 'hiragana' | 'katakana';
}

export type AlphabetType = 'hiragana' | 'katakana';
