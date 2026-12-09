import React from 'react';
import { Volume2, Square } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SpeakButtonProps {
  id: string;
  text: string;
  label?: string;
  rateOverride?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  id,
  text,
  label,
  rateOverride,
  size = 'sm',
  className = '',
}) => {
  const { speakingId, speak } = useApp();
  const isSpeaking = speakingId === id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    speak(id, text, rateOverride);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isSpeaking ? '停止朗读' : '语音朗读'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all duration-150 active:scale-95 ${
        size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
      } ${
        isSpeaking
          ? 'bg-[#007AFF] dark:bg-[#0A84FF] text-white shadow-sm ring-4 ring-[#007AFF]/20'
          : 'bg-[#007AFF]/10 text-[#007AFF] hover:bg-[#007AFF]/15 dark:bg-[#0A84FF]/15 dark:text-[#64B5FF] dark:hover:bg-[#0A84FF]/25'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className={size === 'sm' ? 'h-3 w-3 fill-current' : 'h-3.5 w-3.5 fill-current'} />
      ) : (
        <Volume2 className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      )}
      {label && <span>{isSpeaking ? '停止' : label}</span>}
    </button>
  );
};
