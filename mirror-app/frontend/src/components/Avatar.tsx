import { PersonalityProfile } from '../types';

const ANIMAL_EMOJI: Record<string, string> = {
  'Horse': '🐴', 'Elephant': '🐘', 'Sheep': '🐑', 'Serpent': '🐍', 'Dog': '🐕',
  'Cat': '🐱', 'Goat': '🐐', 'Rat': '🐀', 'Bull': '🐂', 'Buffalo': '🦬',
  'Tiger': '🐅', 'Deer': '🦌', 'Monkey': '🐒', 'Mongoose': '🦡', 'Lion': '🦁', 'Cow': '🐄',
};

const ELEMENT_BG: Record<string, string> = {
  'fire': 'from-orange-900/20 to-red-900/20',
  'earth': 'from-green-900/20 to-emerald-900/20',
  'air': 'from-cyan-900/20 to-sky-900/20',
  'water': 'from-blue-900/20 to-indigo-900/20',
  'ether': 'from-violet-900/20 to-purple-900/20',
};

interface AvatarProps {
  profile: PersonalityProfile;
  size?: 'small' | 'medium' | 'large';
}

export function Avatar({ profile, size = 'medium' }: AvatarProps) {
  const emoji = ANIMAL_EMOJI[profile.avatar.animal] || '✨';
  const bgClass = ELEMENT_BG[profile.avatar.element] || 'from-gray-900/20 to-gray-800/20';
  
  const sizeClasses = {
    small: 'w-12 h-12 text-2xl',
    medium: 'w-20 h-20 text-4xl',
    large: 'w-32 h-32 text-6xl',
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${bgClass} border-2 border-white/10 flex items-center justify-center animate-float`}>
        <span>{emoji}</span>
      </div>
      {size === 'large' && (
        <div className="text-sm text-[var(--color-text-secondary)] mt-1">
          {profile.avatar.animal}
        </div>
      )}
    </div>
  );
}