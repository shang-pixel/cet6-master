import React from 'react';
import { Volume2, Square } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SpeakButtonProps {
  id: string;
  text: string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  id,
  text,
  label,
  size = 'sm',
  className = '',
}) => {
  const { speakingId, speak } = useApp();
  const isSpeaking = speakingId === id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    speak(id, text);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isSpeaking ? '停止朗读' : '语音朗读'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all active:scale-95 ${
        size === 'sm' ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-sm'
      } ${
        isSpeaking
          ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300 dark:ring-indigo-500/40'
          : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-300 dark:hover:bg-indigo-900/70'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className={size === 'sm' ? 'h-3.5 w-3.5 fill-current' : 'h-4 w-4 fill-current'} />
      ) : (
        <Volume2 className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      )}
      {label && <span>{isSpeaking ? '停止' : label}</span>}
    </button>
  );
};
