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

export interface SequenceOptions {
  lang?: 'en-US' | 'en-GB';
  rate?: number;
  pauseMs?: number;
  onLineChange?: (index: number) => void;
  onFinish?: () => void;
}

class TtsService {
  private currentId: string | null = null;
  private activeLineIndex: number | null = null;
  private sequenceToken = 0;
  private listeners = new Set<(state: { id: string | null; lineIndex: number | null }) => void>();

  subscribe(listener: (state: { id: string | null; lineIndex: number | null }) => void): () => void {
    this.listeners.add(listener);
    listener({ id: this.currentId, lineIndex: this.activeLineIndex });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(id: string | null, lineIndex: number | null = null) {
    this.currentId = id;
    this.activeLineIndex = lineIndex;
    this.listeners.forEach((fn) => fn({ id, lineIndex }));
  }

  getSpeakingId(): string | null {
    return this.currentId;
  }

  async stop(): Promise<void> {
    this.sequenceToken += 1;
    this.emit(null, null);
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

  private speakOneRaw(text: string, lang: 'en-US' | 'en-GB', rate: number): Promise<void> {
    if (Capacitor.isNativePlatform()) {
      return TextToSpeech.speak({
        text,
        lang,
        rate,
        pitch: 1.0,
        volume: 1.0,
        category: 'ambient',
      }).catch(() => undefined);
    }

    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(text);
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

        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        window.speechSynthesis.speak(utterance);
      } catch {
        resolve();
      }
    });
  }

  async speak(id: string, options: SpeakOptions): Promise<void> {
    if (this.currentId === id && this.activeLineIndex === null) {
      await this.stop();
      return;
    }

    await this.stop();
    const token = ++this.sequenceToken;
    const lang = options.lang ?? 'en-US';
    const rate = options.rate ?? 0.95;

    this.emit(id, null);
    options.onStart?.();

    await this.speakOneRaw(options.text, lang, rate);
    if (this.sequenceToken === token && this.currentId === id) {
      this.emit(null, null);
      options.onEnd?.();
    }
  }

  async speakSequence(id: string, lines: string[], options: SequenceOptions = {}): Promise<void> {
    if (this.currentId === id) {
      await this.stop();
      return;
    }

    await this.stop();
    const token = ++this.sequenceToken;
    const lang = options.lang ?? 'en-US';
    const rate = options.rate ?? 0.95;
    const pauseMs = options.pauseMs ?? 600;

    for (let i = 0; i < lines.length; i += 1) {
      if (this.sequenceToken !== token) return;
      this.emit(id, i);
      options.onLineChange?.(i);
      await this.speakOneRaw(lines[i], lang, rate);
      if (this.sequenceToken !== token) return;
      if (i < lines.length - 1 && pauseMs > 0) {
        await new Promise((r) => setTimeout(r, pauseMs));
      }
    }

    if (this.sequenceToken === token) {
      this.emit(null, null);
      options.onFinish?.();
    }
  }
}

export const ttsService = new TtsService();
