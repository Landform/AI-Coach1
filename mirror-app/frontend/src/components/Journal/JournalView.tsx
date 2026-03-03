import { useState } from 'react';
import { UserState, JournalEntry } from '../../types';
import { JournalPage } from './JournalPage';
import { CalendarView } from './CalendarView';
import { ChatInterface } from '../ChatInterface';
import { useChatConversation } from '../../hooks/useChatConversation';
import { useLanguage } from '../../i18n';

interface Props {
  userState: UserState;
  onUpdateEntry: (entry: JournalEntry) => void;
  onNewReflection: (entryId: string, content: string) => Promise<string>;
}

export function JournalView({ userState, onUpdateEntry, onNewReflection }: Props) {
  const [view, setView] = useState<'journal' | 'calendar'>('journal');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const { t, formatRelativeDate } = useLanguage();

  const { messages, sendMessage, isLoading } = useChatConversation({
    profile: userState.profile,
  });

  const todayEntry = userState.entries.find(e => e.date === selectedDate);

  const goToDate = (direction: 'prev' | 'next') => {
    const current = new Date(selectedDate + 'T12:00:00');
    current.setDate(current.getDate() + (direction === 'next' ? 1 : -1));
    const today = new Date().toISOString().split('T')[0];
    const newDate = current.toISOString().split('T')[0];
    if (newDate <= today) {
      setSelectedDate(newDate);
    }
  };

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex">
      {/* Main journal area */}
      <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <button
            onClick={() => goToDate('prev')}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            ←
          </button>
          
          <button
            onClick={() => setView(view === 'journal' ? 'calendar' : 'journal')}
            className="text-center"
          >
            <h1 className="font-serif text-lg text-[var(--color-text)]">
              {formatRelativeDate(selectedDate)}
            </h1>
            <p className="text-xs text-[var(--color-text-muted)]">
              {view === 'journal' ? t.journal.viewCalendar : t.journal.backToJournal}
            </p>
          </button>
          
          <button
            onClick={() => goToDate('next')}
            disabled={isToday}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors disabled:opacity-30"
          >
            →
          </button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {view === 'journal' ? (
            <JournalPage
              date={selectedDate}
              entry={todayEntry}
              profile={userState.profile}
              onUpdateEntry={onUpdateEntry}
              onRequestReflection={onNewReflection}
            />
          ) : (
            <CalendarView
              entries={userState.entries}
              selectedDate={selectedDate}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setView('journal');
              }}
            />
          )}
        </div>
      </div>

      {/* Chat panel (desktop only) */}
      <div className="hidden lg:flex lg:flex-col w-96 border-l border-[var(--color-border)]">
        <ChatInterface
          profile={userState.profile}
          messages={messages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}