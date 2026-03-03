import { useState, useEffect, useRef } from 'react';
import { JournalEntry, PersonalityProfile } from '../../types';
import { useTranslation } from '../../i18n';

interface Props {
  date: string;
  entry: JournalEntry | undefined;
  profile: PersonalityProfile;
  onUpdateEntry: (entry: JournalEntry) => void;
  onRequestReflection: (entryId: string, content: string) => Promise<string>;
}

export function JournalPage({ date, entry, profile, onUpdateEntry, onRequestReflection }: Props) {
  const [content, setContent] = useState(entry?.content || '');
  const [reflection, setReflection] = useState(entry?.reflection || null);
  const [isReflecting, setIsReflecting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { t } = useTranslation();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.max(300, textareaRef.current.scrollHeight) + 'px';
    }
  }, [content]);

  // Auto-save with debounce
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      if (content.trim() || entry) {
        const updatedEntry: JournalEntry = {
          id: entry?.id || `entry-${date}`,
          date,
          content,
          reflection: reflection,
          createdAt: entry?.createdAt || new Date(),
          updatedAt: new Date(),
        };
        onUpdateEntry(updatedEntry);
      }
    }, 1000);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [content, date, entry, onUpdateEntry, reflection]);

  const handleRequestReflection = async () => {
    if (!content.trim() || isReflecting) return;
    
    setIsReflecting(true);
    try {
      const entryId = entry?.id || `entry-${date}`;
      const newReflection = await onRequestReflection(entryId, content);
      setReflection(newReflection);
    } catch (err) {
      console.error('Reflection error:', err);
    } finally {
      setIsReflecting(false);
    }
  };

  const placeholder = profile.promptingAngles[0] || "What's present for you today?";

  return (
    <div className="p-6 md:p-12">
      {/* Writing area */}
      <div className="mb-12">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder}
          className="w-full journal-lines text-lg leading-8 placeholder:text-[var(--color-text-muted)] placeholder:italic"
          style={{ minHeight: '300px' }}
        />
      </div>

      {/* Reflection area */}
      {content.trim().length > 20 && (
        <div className="border-t border-[var(--color-border)] pt-8">
          {reflection ? (
            <div className="animate-fade-in">
              <p className="font-serif text-lg text-[var(--color-text-secondary)] leading-relaxed italic whitespace-pre-wrap">
                "{reflection}"
              </p>
              <p className="text-sm text-[var(--color-text-muted)] mt-4">
                {t.journal.yourReflection}
              </p>
              <button
                onClick={handleRequestReflection}
                disabled={isReflecting}
                className="mt-6 text-sm text-[var(--color-accent)] hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                {isReflecting ? t.journal.reflecting : t.journal.askReflection}
              </button>
            </div>
          ) : (
            <button
              onClick={handleRequestReflection}
              disabled={isReflecting}
              className="flex items-center gap-3 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors disabled:opacity-50"
            >
              {isReflecting ? (
                <>
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span className="font-serif italic">{t.journal.reflecting}</span>
                </>
              ) : (
                <>
                  <span className="text-xl">✧</span>
                  <span className="font-serif italic">{t.journal.receiveReflection}</span>
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}