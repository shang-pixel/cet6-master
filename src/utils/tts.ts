import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

export interface SpeakOptions {
  text: string;
  lang?: 'en-US' | 'en-GB';
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

class TtsService {
  private currentId: string | null = null;
  private listeners = new Set<(speakingId: string | null) => void>();

  subscribe(listener: (speakingId: string | null) => void): () => void {
    this.listeners.add(listener);
    listener(this.currentId);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setSpeakingId(id: string | null) {
    this.currentId = id;
    this.listeners.forEach((fn) => fn(id));
  }

  getSpeakingId(): string | null {
    return this.currentId;
  }

  async stop(): Promise<void> {
    this.setSpeakingId(null);
    if (Capacitor.isNativePlatform()) {
      try {
        await TextToSpeech.stop();
      } catch {
        // ignore native stop error
      }
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  async speak(id: string, options: SpeakOptions): Promise<void> {
    // Toggle off if tapping the currently speaking item
    if (this.currentId === id) {
      await this.stop();
      return;
    }

    await this.stop();
    const lang = options.lang ?? 'en-US';
    const rate = options.rate ?? 0.95;

    this.setSpeakingId(id);
    options.onStart?.();

    if (Capacitor.isNativePlatform()) {
      try {
        await TextToSpeech.speak({
          text: options.text,
          lang,
          rate,
          pitch: 1.0,
          volume: 1.0,
          category: 'ambient',
        });
        if (this.currentId === id) {
          this.setSpeakingId(null);
        }
        options.onEnd?.();
      } catch {
        if (this.currentId === id) {
          this.setSpeakingId(null);
        }
        options.onError?.();
      }
      return;
    }

    // Browser / PWA fallback using Web Speech API
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.setSpeakingId(null);
      options.onError?.();
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(options.text);
      utterance.lang = lang;
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        if (this.currentId === id) {
          this.setSpeakingId(null);
        }
        options.onEnd?.();
      };
      utterance.onerror = () => {
        if (this.currentId === id) {
          this.setSpeakingId(null);
        }
        options.onError?.();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      this.setSpeakingId(null);
      options.onError?.();
    }
  }
}

export const ttsService = new TtsService();
