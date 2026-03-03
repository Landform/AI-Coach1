import { PersonalityProfile } from '../../types';
import { useTranslation } from '../../i18n';

interface Props {
  profile: PersonalityProfile;
  level: number;
  xp: number;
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

export function CreaturePanel({ profile, level, xp }: Props) {
  const { creature } = profile;
  const symbol = CREATURE_SYMBOLS[creature.name] || '✨';
  const colorClass = ELEMENT_COLORS[creature.element] || ELEMENT_COLORS['ether'];
  const xpForNextLevel = level * 100;
  const xpProgress = (xp / xpForNextLevel) * 100;
  const { t } = useTranslation();

  return (
    <div className="p-6 flex flex-col items-center">
      {/* Creature display */}
      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${colorClass} border flex items-center justify-center mt-8 mb-4 animate-float`}>
        <span className="text-5xl">{symbol}</span>
      </div>

      <h2 className="font-serif text-xl text-[var(--color-text)] mb-1">{creature.name}</h2>
      <p className="text-sm text-[var(--color-accent)] italic mb-6">{creature.essence}</p>

      {/* Level & XP */}
      <div className="w-full max-w-[200px] mb-8">
        <div className="flex justify-between text-xs text-[var(--color-text-muted)] mb-1">
          <span>{t.creature.level} {level}</span>
          <span>{xp}/{xpForNextLevel} {t.creature.xp}</span>
        </div>
        <div className="h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${colorClass.replace('/20', '/60')} rounded-full transition-all duration-500`}
            style={{ width: `${xpProgress}%` }}
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[var(--color-text-secondary)] text-center leading-relaxed px-4">
        {creature.description}
      </p>

      {/* Element */}
      <div className="mt-8 flex items-center gap-2">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">{t.creature.element}</span>
        <span className="text-xs uppercase tracking-wider text-[var(--color-accent)]">{creature.element}</span>
      </div>
    </div>
  );
}