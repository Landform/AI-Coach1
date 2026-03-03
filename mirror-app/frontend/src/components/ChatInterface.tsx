import { useState, useRef, useEffect } from 'react';
import { ChatMessage, PersonalityProfile } from '../types';
import { useTranslation } from '../i18n';

interface Props {
  profile: PersonalityProfile;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export function ChatInterface({ profile, messages, onSendMessage, isLoading }: Props) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  const ANIMAL_EMOJI: Record<string, string> = {
    'Horse': '🐴', 'Elephant': '🐘', 'Sheep': '🐑', 'Serpent': '🐍', 'Dog': '🐕',
    'Cat': '🐱', 'Goat': '🐐', 'Rat': '🐀', 'Bull': '🐂', 'Buffalo': '🦬',
    'Tiger': '🐅', 'Deer': '🦌', 'Monkey': '🐒', 'Mongoose': '🦡', 'Lion': '🦁', 'Cow': '🐄',
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-900/30 to-indigo-900/30 flex items-center justify-center">
          {ANIMAL_EMOJI[profile.avatar.animal] || '✨'}
        </div>
        <div>
          <h2 className="text-sm font-medium text-[var(--color-text-primary)]">{t.auth.appName}</h2>
          <p className="text-xs text-[var(--color-text-muted)]">{isLoading ? t.chat.thinking : t.chat.here}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-[var(--color-text-muted)] text-sm text-center">{t.chat.startWhenReady}</p>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            <div className={`max-w-[85%] ${message.role === 'user' ? 'bg-[var(--color-bg-tertiary)] rounded-2xl rounded-br-md px-4 py-3' : 'py-2'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <span className="loading-dots text-[var(--color-text-muted)]">
              <span>●</span> <span>●</span> <span>●</span>
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-[var(--color-border)] p-4">
        <form onSubmit={handleSubmit} className="flex gap-3 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.chat.placeholder}
            rows={1}
            className="flex-1 resize-none bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm"
            style={{ minHeight: '48px', maxHeight: '150px' }}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-[var(--color-bg-tertiary)] text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}