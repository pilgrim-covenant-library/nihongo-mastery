/**
 * Text-to-Speech Service for Japanese
 * Uses Web Speech API with ja-JP voice
 */

// Check if TTS is available
export function isTTSAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

// Get available Japanese voices
export function getJapaneseVoices(): SpeechSynthesisVoice[] {
  if (!isTTSAvailable()) return [];

  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.startsWith('ja'));
}

// Get the best Japanese voice available
export function getBestJapaneseVoice(): SpeechSynthesisVoice | null {
  const voices = getJapaneseVoices();

  if (voices.length === 0) return null;

  // Prefer these voices in order (common high-quality voices)
  const preferredVoices = [
    'Google 日本語',
    'Kyoko',
    'Otoya',
    'O-Ren',
    'Hattori',
    'Microsoft Haruka',
    'Microsoft Ichiro',
  ];

  for (const preferred of preferredVoices) {
    const match = voices.find((v) => v.name.includes(preferred));
    if (match) return match;
  }

  // Return first available Japanese voice
  return voices[0];
}

// TTS options
export interface TTSOptions {
  rate?: number; // 0.1 to 10, default 1
  pitch?: number; // 0 to 2, default 1
  volume?: number; // 0 to 1, default 1
  voice?: SpeechSynthesisVoice;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: SpeechSynthesisErrorEvent) => void;
}

// Speak Japanese text
export function speak(text: string, options: TTSOptions = {}): void {
  if (!isTTSAvailable()) {
    console.warn('TTS not available');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // Set Japanese language
  utterance.lang = 'ja-JP';

  // Set voice
  const voice = options.voice ?? getBestJapaneseVoice();
  if (voice) {
    utterance.voice = voice;
  }

  // Set options
  utterance.rate = options.rate ?? 1;
  utterance.pitch = options.pitch ?? 1;
  utterance.volume = options.volume ?? 1;

  // Event handlers
  if (options.onStart) {
    utterance.onstart = options.onStart;
  }
  if (options.onEnd) {
    utterance.onend = options.onEnd;
  }
  if (options.onError) {
    utterance.onerror = options.onError;
  }

  // Speak
  window.speechSynthesis.speak(utterance);
}

// Stop speaking
export function stopSpeaking(): void {
  if (!isTTSAvailable()) return;
  window.speechSynthesis.cancel();
}

// Check if currently speaking
export function isSpeaking(): boolean {
  if (!isTTSAvailable()) return false;
  return window.speechSynthesis.speaking;
}

// Pause speaking
export function pauseSpeaking(): void {
  if (!isTTSAvailable()) return;
  window.speechSynthesis.pause();
}

// Resume speaking
export function resumeSpeaking(): void {
  if (!isTTSAvailable()) return;
  window.speechSynthesis.resume();
}

// TTS Hook for React
import { useState, useEffect, useCallback } from 'react';

interface UseTTSReturn {
  speak: (text: string) => void;
  stop: () => void;
  isSpeaking: boolean;
  isAvailable: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  setVoice: (voice: SpeechSynthesisVoice) => void;
  rate: number;
  setRate: (rate: number) => void;
}

export function useTTS(initialRate = 1): UseTTSReturn {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(initialRate);
  const [isAvailable, setIsAvailable] = useState(false);

  // Initialize voices
  useEffect(() => {
    if (!isTTSAvailable()) {
      setIsAvailable(false);
      return;
    }

    setIsAvailable(true);

    const loadVoices = () => {
      const japaneseVoices = getJapaneseVoices();
      setVoices(japaneseVoices);

      if (!selectedVoice && japaneseVoices.length > 0) {
        setSelectedVoice(getBestJapaneseVoice());
      }
    };

    // Load voices immediately
    loadVoices();

    // Some browsers load voices async
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoice]);

  const speakText = useCallback(
    (text: string) => {
      speak(text, {
        rate,
        voice: selectedVoice ?? undefined,
        onStart: () => setSpeaking(true),
        onEnd: () => setSpeaking(false),
        onError: () => setSpeaking(false),
      });
    },
    [rate, selectedVoice]
  );

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, []);

  return {
    speak: speakText,
    stop,
    isSpeaking: speaking,
    isAvailable,
    voices,
    selectedVoice,
    setVoice: setSelectedVoice,
    rate,
    setRate,
  };
}

// Speak a sentence with chunks (for learning)
export function speakSentence(
  chunks: { jp: string; romaji: string }[],
  options: TTSOptions & { pauseBetweenChunks?: number } = {}
): void {
  const fullText = chunks.map((c) => c.jp).join('');
  speak(fullText, options);
}

// Speak slowly for learning
export function speakSlowly(text: string, options: TTSOptions = {}): void {
  speak(text, { ...options, rate: 0.7 });
}

// Speak at normal speed
export function speakNormal(text: string, options: TTSOptions = {}): void {
  speak(text, { ...options, rate: 1 });
}

// Speak fast for advanced practice
export function speakFast(text: string, options: TTSOptions = {}): void {
  speak(text, { ...options, rate: 1.3 });
}
