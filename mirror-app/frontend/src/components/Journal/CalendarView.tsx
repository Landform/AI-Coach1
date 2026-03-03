import { JournalEntry } from '../../types';
import { useLanguage } from '../../i18n';

interface Props {
  entries: JournalEntry[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function CalendarView({ entries, selectedDate, onSelectDate }: Props) {
  const today = new Date();
  const currentMonth = new Date(selectedDate + 'T12:00:00');
  const { t, language, formatDate } = useLanguage();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const entryDates = new Set(entries.map(e => e.date));

  const days = [];
  
  // Empty cells for days before month starts
  for (let i = 0; i < startingDay; i++) {
    days.push(<div key={`empty-${i}`} className="h-12" />);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const hasEntry = entryDates.has(dateStr);
    const isSelected = dateStr === selectedDate;
    const isToday = dateStr === today.toISOString().split('T')[0];
    const isFuture = new Date(dateStr) > today;

    days.push(
      <button
        key={day}
        onClick={() => !isFuture && onSelectDate(dateStr)}
        disabled={isFuture}
        className={`
          h-12 rounded-lg flex items-center justify-center relative transition-all
          ${isSelected ? 'bg-[var(--color-accent)] text-[var(--color-bg)]' : ''}
          ${!isSelected && hasEntry ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}
          ${!isSelected && !isFuture ? 'hover:bg-[var(--color-bg-hover)]' : ''}
          ${isFuture ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
          ${isToday && !isSelected ? 'ring-1 ring-[var(--color-accent)]' : ''}
        `}
      >
        {day}
        {hasEntry && !isSelected && (
          <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-[var(--color-accent)]" />
        )}
      </button>
    );
  }

  const monthName = formatDate(currentMonth, { month: 'long', year: 'numeric' });

  return (
    <div className="p-6 md:p-12">
      <h2 className="font-serif text-2xl text-[var(--color-text)] text-center mb-8">{monthName}</h2>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {t.calendar.weekdays.map(d => (
          <div key={d} className="h-8 flex items-center justify-center text-xs text-[var(--color-text-muted)] uppercase">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>

      {/* Legend */}
      <div className="mt-8 flex items-center justify-center gap-6 text-xs text-[var(--color-text-muted)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
          <span>{t.journal.entryWritten}</span>
        </div>
      </div>
    </div>
  );
}