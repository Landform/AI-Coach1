import { PersonalityProfile } from '../../types';
import { useTranslation } from '../../i18n';

interface Props {
  profile: PersonalityProfile;
  stage: 'reveal' | 'description';
  onAdvance: () => void;
  onComplete: () => void;
}

const CREATURE_SYMBOLS: Record<string, string> = {
  'Pegasus': '🐎', 'Phoenix': '🔥', 'Salamander': '🔥', 'Kirin': '✨',
  'Ceryneian Hind': '🦌', 'Thunderbird': '⚡', 'Bennu': '🌅', 'Kamadhenu': '🐄',
  'Naga': '🐍', 'Griffin': '🦁', 'Siren': '🧜', 'Centaur': '🏹',
  'Automaton': '⚙️', 'Sphinx': '🔮', 'Sylph': '💨', 'Chimera': '🔱',
  'Unicorn': '🦄', 'Nemean Lion': '👑', 'Fenrir': '🐺', 'Leviathan': '🌊',
  'Dragon': '🐉', 'Oracle': '👁️', 'Gandharva': '🎵', 'Djinn': '💫',
  'Ifrit': '🔥', 'Jörmungandr': '🐍', 'Anzu': '🦅',
};

const ELEMENT_COLORS: Record<string, string> = {
  'fire': 'from-orange-500/20 to-red-500/20 border-orange-500/30',
  'water': 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
  'air': 'from-sky-500/20 to-indigo-500/20 border-sky-500/30',
  'earth': 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  'ether': 'from-violet-500/20 to-purple-500/20 border-violet-500/30',
};

export function CreatureReveal({ profile, stage, onAdvance, onComplete }: Props) {
  const { creature } = profile;
  const symbol = CREATURE_SYMBOLS[creature.name] || '✨';
  const colorClass = ELEMENT_COLORS[creature.element] || ELEMENT_COLORS['ether'];
  const { t } = useTranslation();

  if (stage === 'reveal') {
    return (
      <div
        className="min-h-[70vh] flex flex-col items-center justify-center text-center cursor-pointer select-none"
        onClick={onAdvance}
      >
        {/* Creature circle */}
        <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${colorClass} border-2 flex items-center justify-center mb-8 animate-float animate-glow`}>
          <span className="text-6xl">{symbol}</span>
        </div>

        {/* Name */}
        <h1 className="font-serif text-3xl md:text-4xl text-[var(--color-text)] mb-3 animate-fade-in">
          {creature.name}
        </h1>

        {/* Essence */}
        <p className="font-serif text-xl text-[var(--color-accent)] italic animate-fade-in">
          {creature.essence}
        </p>

        <p className="mt-16 text-[var(--color-text-muted)] text-sm animate-pulse">
          {t.common.tapToContinue}
        </p>
      </div>
    );
  }

  // Description stage
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center animate-fade-up">
      {/* Small creature icon */}
      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${colorClass} border flex items-center justify-center mb-8 animate-float`}>
        <span className="text-4xl">{symbol}</span>
      </div>

      <h2 className="font-serif text-2xl text-[var(--color-text)] mb-6 text-center">
        {creature.name}
      </h2>

      {/* Description */}
      <p className="font-serif text-lg text-[var(--color-text-secondary)] text-center max-w-md leading-relaxed mb-12">
        {creature.description}
      </p>

      {/* Element badge */}
      <div className="flex items-center gap-2 mb-12">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">{t.onboarding.reveal.elementLabel}</span>
        <span className="text-xs uppercase tracking-wider text-[var(--color-accent)]">{creature.element}</span>
      </div>

      {/* Begin button */}
      <button
        onClick={onComplete}
        className="px-8 py-4 bg-[var(--color-accent)] text-[var(--color-bg)] rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        {t.onboarding.reveal.beginJournal}
      </button>
    </div>
  );
}