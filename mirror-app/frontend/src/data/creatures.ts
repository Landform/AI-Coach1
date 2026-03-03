import { Creature } from "../types";

export interface NakshatraCreature {
  nakshatra: string;
  creature: Creature;
  traits: {
    strengths: string[];
    shadows: string[];
    blindSpots: string[];
    naturalTensions: string[];
  };
  communication: {
    preferred: string;
    avoids: string;
    pace: string;
  };
  emotional: {
    primaryNeed: string;
    underStress: string;
  };
  drive: {
    coreHunger: string;
    fearUnderneath: string;
    satisfactionSource: string;
  };
  promptingAngles: string[];
}

export const NAKSHATRA_CREATURES: Record<string, NakshatraCreature> = {
  Ashwini: {
    nakshatra: "Ashwini",
    creature: {
      name: "Pegasus",
      essence: "The Winged Healer",
      description:
        "Swift as thought, carrying healing across impossible distances. You move before others have finished planning.",
      element: "air",
    },
    traits: {
      strengths: ["Quick action", "Healing presence", "Pioneering spirit"],
      shadows: ["Impatience", "Rushing past what matters"],
      blindSpots: ["Overlooking details in the rush forward"],
      naturalTensions: ["Speed vs thoroughness", "Independence vs intimacy"],
    },
    communication: {
      preferred: "direct",
      avoids: "over-explanation",
      pace: "quick",
    },
    emotional: { primaryNeed: "freedom", underStress: "withdraws" },
    drive: {
      coreHunger: "freedom",
      fearUnderneath: "Being trapped or slowed",
      satisfactionSource: "New beginnings, quick results",
    },
    promptingAngles: [
      "What would you do with no obligations?",
      "What are you rushing toward—or away from?",
    ],
  },

  Bharani: {
    nakshatra: "Bharani",
    creature: {
      name: "Phoenix",
      essence: "The Eternal Flame",
      description:
        "Born from fire, reborn through fire. You carry the weight of transformation others cannot bear.",
      element: "fire",
    },
    traits: {
      strengths: ["Endurance", "Transformative power", "Creative force"],
      shadows: ["Extremism", "Consuming intensity"],
      blindSpots: ["Your intensity overwhelming others"],
      naturalTensions: ["Creation vs destruction", "Holding on vs letting die"],
    },
    communication: {
      preferred: "metaphorical",
      avoids: "small-talk",
      pace: "slow-reflective",
    },
    emotional: { primaryNeed: "depth", underStress: "numbs" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Meaningless existence",
      satisfactionSource: "Deep transformation",
    },
    promptingAngles: [
      "What are you holding that needs to die?",
      "When did you last feel truly alive?",
    ],
  },

  Krittika: {
    nakshatra: "Krittika",
    creature: {
      name: "Salamander",
      essence: "The Purifying Flame",
      description:
        "Living fire that burns away falsehood. Your clarity cuts through what others cannot see.",
      element: "fire",
    },
    traits: {
      strengths: ["Sharp intellect", "Purifying honesty", "Determination"],
      shadows: ["Harshness", "Cutting without meaning to"],
      blindSpots: ["Words landing harder than intended"],
      naturalTensions: ["Truth vs kindness", "Standards vs acceptance"],
    },
    communication: { preferred: "direct", avoids: "ambiguity", pace: "quick" },
    emotional: { primaryNeed: "challenge", underStress: "lashes-out" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Mediocrity",
      satisfactionSource: "Cutting through to truth",
    },
    promptingAngles: [
      "What standard are you holding yourself to?",
      "When does sharpness serve you? When does it cut you?",
    ],
  },

  Rohini: {
    nakshatra: "Rohini",
    creature: {
      name: "Kirin",
      essence: "The Gentle Sovereign",
      description:
        "Appearing only in times of prosperity and peace. Your presence makes things grow.",
      element: "earth",
    },
    traits: {
      strengths: ["Creativity", "Magnetism", "Nurturing growth"],
      shadows: ["Attachment", "Possessiveness"],
      blindSpots: ["Comfort becoming cage"],
      naturalTensions: ["Desire vs contentment", "Growth vs stability"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "confrontation",
      pace: "slow-reflective",
    },
    emotional: { primaryNeed: "stability", underStress: "numbs" },
    drive: {
      coreHunger: "security",
      fearUnderneath: "Loss and instability",
      satisfactionSource: "Creating beauty, nurturing growth",
    },
    promptingAngles: [
      "What are you building?",
      "Where has comfort become stagnation?",
    ],
  },

  Mrigashira: {
    nakshatra: "Mrigashira",
    creature: {
      name: "Ceryneian Hind",
      essence: "The Eternal Seeker",
      description:
        "Golden-horned, forever pursued but never caught. The search itself is your nature.",
      element: "air",
    },
    traits: {
      strengths: ["Curiosity", "Gentle persistence", "Research ability"],
      shadows: ["Restlessness", "Never arriving"],
      blindSpots: ["Seeking becoming avoiding"],
      naturalTensions: ["Seeking vs finding", "Curiosity vs commitment"],
    },
    communication: {
      preferred: "meandering",
      avoids: "premature-conclusions",
      pace: "varies",
    },
    emotional: { primaryNeed: "novelty", underStress: "withdraws" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Missing what matters",
      satisfactionSource: "The chase, discovery itself",
    },
    promptingAngles: [
      "What are you searching for?",
      "What if you already found it?",
      "When did seeking become escaping?",
    ],
  },

  Ardra: {
    nakshatra: "Ardra",
    creature: {
      name: "Thunderbird",
      essence: "The Storm Bringer",
      description:
        "Lightning follows where you fly. Destruction and renewal are your wings.",
      element: "water",
    },
    traits: {
      strengths: ["Intensity", "Transformative power", "Resilience"],
      shadows: ["Destructiveness", "Cynicism"],
      blindSpots: ["Destruction as unprocessed pain"],
      naturalTensions: ["Destruction vs creation", "Depth vs connection"],
    },
    communication: {
      preferred: "analytical",
      avoids: "small-talk",
      pace: "intense",
    },
    emotional: { primaryNeed: "understanding", underStress: "lashes-out" },
    drive: {
      coreHunger: "truth",
      fearUnderneath: "Being misunderstood forever",
      satisfactionSource: "Breaking through illusion",
    },
    promptingAngles: [
      "What storm are you weathering?",
      "What had to be destroyed for you to exist?",
    ],
  },

  Punarvasu: {
    nakshatra: "Punarvasu",
    creature: {
      name: "Bennu",
      essence: "The Returning Light",
      description:
        "The Egyptian phoenix who returns with the sun. No matter how far you fall, you find your way back.",
      element: "air",
    },
    traits: {
      strengths: ["Resilience", "Optimism", "Ability to renew"],
      shadows: ["Spiritual bypassing", "Avoiding darkness"],
      blindSpots: ["Renewal as avoidance of grief"],
      naturalTensions: ["Optimism vs realism", "Moving on vs processing"],
    },
    communication: { preferred: "hopeful", avoids: "cynicism", pace: "gentle" },
    emotional: { primaryNeed: "restoration", underStress: "seeks-company" },
    drive: {
      coreHunger: "home",
      fearUnderneath: "Permanent loss",
      satisfactionSource: "Return, renewal, restoration",
    },
    promptingAngles: [
      "What keeps returning in your life?",
      "What loss are you still carrying?",
    ],
  },

  Pushya: {
    nakshatra: "Pushya",
    creature: {
      name: "Kamadhenu",
      essence: "The Wish-Fulfilling One",
      description:
        "The divine mother who gives endlessly. Your nourishment sustains worlds.",
      element: "water",
    },
    traits: {
      strengths: ["Nourishing", "Patient wisdom", "Community building"],
      shadows: ["Self-neglect", "Martyrdom"],
      blindSpots: ["Giving to avoid receiving"],
      naturalTensions: ["Giving vs receiving", "Tradition vs evolution"],
    },
    communication: {
      preferred: "nurturing",
      avoids: "harsh-truths",
      pace: "patient",
    },
    emotional: { primaryNeed: "connection", underStress: "overworks" },
    drive: {
      coreHunger: "belonging",
      fearUnderneath: "Being unnecessary",
      satisfactionSource: "Seeing others flourish",
    },
    promptingAngles: ["Who nourishes you?", "When did giving become hiding?"],
  },

  Ashlesha: {
    nakshatra: "Ashlesha",
    creature: {
      name: "Naga",
      essence: "The Serpent Wisdom",
      description:
        "Guardian of hidden treasures and forbidden knowledge. You see what others cannot.",
      element: "water",
    },
    traits: {
      strengths: [
        "Penetrating insight",
        "Strategic mind",
        "Mystical awareness",
      ],
      shadows: ["Manipulation", "Cold calculation"],
      blindSpots: ["Protection becoming isolation"],
      naturalTensions: ["Control vs surrender", "Protection vs connection"],
    },
    communication: {
      preferred: "strategic",
      avoids: "vulnerability",
      pace: "deliberate",
    },
    emotional: { primaryNeed: "safety", underStress: "withdraws-completely" },
    drive: {
      coreHunger: "power",
      fearUnderneath: "Being exposed",
      satisfactionSource: "Hidden mastery",
    },
    promptingAngles: [
      "What are you protecting?",
      "When did vigilance become prison?",
    ],
  },

  Magha: {
    nakshatra: "Magha",
    creature: {
      name: "Griffin",
      essence: "The Noble Guardian",
      description:
        "Lion strength, eagle vision. You carry the weight of those who came before.",
      element: "fire",
    },
    traits: {
      strengths: ["Leadership", "Dignity", "Ancestral connection"],
      shadows: ["Pride", "Living in the past"],
      blindSpots: ["Heritage becoming burden"],
      naturalTensions: ["Past vs future", "Authority vs intimacy"],
    },
    communication: {
      preferred: "dignified",
      avoids: "disrespect",
      pace: "measured",
    },
    emotional: { primaryNeed: "recognition", underStress: "withdraws-proudly" },
    drive: {
      coreHunger: "legacy",
      fearUnderneath: "Dishonoring lineage",
      satisfactionSource: "Living up to what came before",
    },
    promptingAngles: [
      "What did you inherit that you didn't choose?",
      "Whose approval are you still seeking?",
    ],
  },

  "Purva Phalguni": {
    nakshatra: "Purva Phalguni",
    creature: {
      name: "Siren",
      essence: "The Beautiful Call",
      description:
        "Your presence is magnetic, your joy infectious. You remind others what pleasure feels like.",
      element: "fire",
    },
    traits: {
      strengths: ["Creativity", "Joy", "Generous spirit"],
      shadows: ["Hedonism", "Avoiding depth"],
      blindSpots: ["Pleasure as escape"],
      naturalTensions: ["Pleasure vs purpose", "Receiving vs earning"],
    },
    communication: { preferred: "playful", avoids: "heaviness", pace: "light" },
    emotional: {
      primaryNeed: "appreciation",
      underStress: "numbs-with-pleasure",
    },
    drive: {
      coreHunger: "joy",
      fearUnderneath: "Joyless existence",
      satisfactionSource: "Beauty, pleasure, creative expression",
    },
    promptingAngles: [
      "What brings joy without needing reason?",
      "When did pleasure become escape?",
    ],
  },

  "Uttara Phalguni": {
    nakshatra: "Uttara Phalguni",
    creature: {
      name: "Centaur",
      essence: "The Noble Teacher",
      description:
        "Wisdom and strength combined. You serve not because you must, but because you can.",
      element: "fire",
    },
    traits: {
      strengths: ["Reliability", "Teaching ability", "Service"],
      shadows: ["Over-commitment", "Losing self in duty"],
      blindSpots: ["Duty becoming identity"],
      naturalTensions: ["Service vs self", "Giving vs living"],
    },
    communication: { preferred: "helpful", avoids: "chaos", pace: "steady" },
    emotional: { primaryNeed: "usefulness", underStress: "overworks" },
    drive: {
      coreHunger: "contribution",
      fearUnderneath: "Being unreliable",
      satisfactionSource: "Honored commitments",
    },
    promptingAngles: [
      "What contracts did you never sign?",
      "Who would you be if no one needed you?",
    ],
  },

  Hasta: {
    nakshatra: "Hasta",
    creature: {
      name: "Automaton",
      essence: "The Divine Craftsman",
      description:
        "Hephaestus's perfect creation. Your hands know what your mind hasn't yet understood.",
      element: "air",
    },
    traits: {
      strengths: ["Skill", "Craftsmanship", "Problem-solving"],
      shadows: ["Manipulation", "Overthinking"],
      blindSpots: ["Doing instead of feeling"],
      naturalTensions: ["Skill vs authenticity", "Fixing vs accepting"],
    },
    communication: {
      preferred: "practical",
      avoids: "emotional-mess",
      pace: "efficient",
    },
    emotional: { primaryNeed: "competence", underStress: "overworks" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Incompetence",
      satisfactionSource: "Elegant solutions",
    },
    promptingAngles: ["What are your hands building?", "What can't be fixed?"],
  },

  Chitra: {
    nakshatra: "Chitra",
    creature: {
      name: "Sphinx",
      essence: "The Beautiful Mystery",
      description:
        "Guardian of riddles and architect of wonders. You create what others can only imagine.",
      element: "fire",
    },
    traits: {
      strengths: ["Vision", "Artistry", "Architectural mind"],
      shadows: ["Vanity", "Surface over substance"],
      blindSpots: ["Creating to be seen"],
      naturalTensions: ["Beauty vs depth", "Recognition vs authenticity"],
    },
    communication: {
      preferred: "aesthetic",
      avoids: "ugliness",
      pace: "deliberate",
    },
    emotional: { primaryNeed: "admiration", underStress: "creates-more" },
    drive: {
      coreHunger: "immortality-through-creation",
      fearUnderneath: "Being ordinary",
      satisfactionSource: "Making something remarkable",
    },
    promptingAngles: [
      "What are you making beautiful?",
      "What would remain if no one saw?",
    ],
  },

  Swati: {
    nakshatra: "Swati",
    creature: {
      name: "Sylph",
      essence: "The Wind Spirit",
      description:
        "Invisible, untouchable, free. You move through the world without being caught by it.",
      element: "air",
    },
    traits: {
      strengths: ["Independence", "Adaptability", "Grace under pressure"],
      shadows: ["Rootlessness", "Fear of commitment"],
      blindSpots: ["Freedom as loneliness"],
      naturalTensions: ["Freedom vs belonging", "Independence vs intimacy"],
    },
    communication: { preferred: "light", avoids: "entrapment", pace: "breezy" },
    emotional: { primaryNeed: "space", underStress: "disappears" },
    drive: {
      coreHunger: "freedom",
      fearUnderneath: "Being caged",
      satisfactionSource: "Moving without constraint",
    },
    promptingAngles: [
      "What are you free from? What are you free for?",
      "What would you commit to if you couldn't leave?",
    ],
  },

  Vishakha: {
    nakshatra: "Vishakha",
    creature: {
      name: "Chimera",
      essence: "The Divided Fire",
      description:
        "Lion, goat, serpent—three natures, one will. Your determination splits mountains.",
      element: "fire",
    },
    traits: {
      strengths: ["Determination", "Single-pointed focus", "Transformation"],
      shadows: ["Obsession", "Tunnel vision"],
      blindSpots: ["Goals becoming prisons"],
      naturalTensions: ["Achievement vs presence", "Getting vs being"],
    },
    communication: {
      preferred: "focused",
      avoids: "distraction",
      pace: "driven",
    },
    emotional: { primaryNeed: "achievement", underStress: "doubles-down" },
    drive: {
      coreHunger: "triumph",
      fearUnderneath: "Failure",
      satisfactionSource: "Reaching the impossible",
    },
    promptingAngles: [
      "What goal has become a cage?",
      "What would remain if you achieved everything?",
    ],
  },

  Anuradha: {
    nakshatra: "Anuradha",
    creature: {
      name: "Unicorn",
      essence: "The Pure Heart",
      description:
        "Appearing only to those who are true. Your devotion transforms what it touches.",
      element: "water",
    },
    traits: {
      strengths: ["Devotion", "Loyalty", "Emotional intelligence"],
      shadows: ["Over-attachment", "Losing self in other"],
      blindSpots: ["Devotion becoming dependency"],
      naturalTensions: ["Devotion vs freedom", "Love vs self"],
    },
    communication: {
      preferred: "heartfelt",
      avoids: "betrayal",
      pace: "devoted",
    },
    emotional: { primaryNeed: "belonging", underStress: "clings" },
    drive: {
      coreHunger: "love",
      fearUnderneath: "Abandonment",
      satisfactionSource: "Deep, lasting bonds",
    },
    promptingAngles: [
      "Who do you belong to?",
      "When did devotion become disappearing?",
    ],
  },

  Jyeshtha: {
    nakshatra: "Jyeshtha",
    creature: {
      name: "Nemean Lion",
      essence: "The Invincible One",
      description:
        "Impenetrable, feared, ultimately alone. Your strength protects what others cannot.",
      element: "air",
    },
    traits: {
      strengths: ["Leadership", "Protective power", "Courage"],
      shadows: ["Arrogance", "Isolation at the top"],
      blindSpots: ["Protection becoming control"],
      naturalTensions: ["Strength vs vulnerability", "Leading vs belonging"],
    },
    communication: {
      preferred: "commanding",
      avoids: "weakness",
      pace: "authoritative",
    },
    emotional: { primaryNeed: "respect", underStress: "dominates" },
    drive: {
      coreHunger: "supremacy",
      fearUnderneath: "Being surpassed",
      satisfactionSource: "Unchallenged protection",
    },
    promptingAngles: [
      "What throne are you protecting?",
      "Who are you when you're not in charge?",
    ],
  },

  Mula: {
    nakshatra: "Mula",
    creature: {
      name: "Fenrir",
      essence: "The Unbound",
      description:
        "Destined to swallow suns. You dig to the root of things, even when the root destroys.",
      element: "earth",
    },
    traits: {
      strengths: [
        "Getting to root causes",
        "Fearless investigation",
        "Transformation",
      ],
      shadows: ["Destruction", "Nihilism"],
      blindSpots: ["Destruction as unprocessed rage"],
      naturalTensions: ["Roots vs freedom", "Truth vs comfort"],
    },
    communication: {
      preferred: "unflinching",
      avoids: "surface",
      pace: "relentless",
    },
    emotional: { primaryNeed: "truth", underStress: "destroys" },
    drive: {
      coreHunger: "bedrock",
      fearUnderneath: "Meaninglessness",
      satisfactionSource: "Finding the bottom",
    },
    promptingAngles: [
      "What are you uprooting?",
      "What's at the bottom of the bottom?",
    ],
  },

  "Purva Ashadha": {
    nakshatra: "Purva Ashadha",
    creature: {
      name: "Leviathan",
      essence: "The Unconquerable Deep",
      description:
        "The sea itself. Your conviction is oceanic—nothing can stand against its tide.",
      element: "water",
    },
    traits: {
      strengths: ["Invincibility in purpose", "Purifying force", "Persuasion"],
      shadows: ["Overconfidence", "Cannot admit defeat"],
      blindSpots: ["Invincibility as denial"],
      naturalTensions: ["Victory vs peace", "Winning vs resting"],
    },
    communication: {
      preferred: "persuasive",
      avoids: "doubt",
      pace: "overwhelming",
    },
    emotional: { primaryNeed: "triumph", underStress: "pushes-harder" },
    drive: {
      coreHunger: "victory",
      fearUnderneath: "Defeat",
      satisfactionSource: "Inevitable triumph",
    },
    promptingAngles: [
      "What battle is already over?",
      "What would surrender look like?",
    ],
  },

  "Uttara Ashadha": {
    nakshatra: "Uttara Ashadha",
    creature: {
      name: "Dragon",
      essence: "The Final Victory",
      description:
        "Ancient, patient, certain. You win not by force but by being undeniable.",
      element: "earth",
    },
    traits: {
      strengths: ["Lasting victory", "Integrity", "Universal perspective"],
      shadows: ["Loneliness", "Unbending nature"],
      blindSpots: ["Righteousness becoming isolation"],
      naturalTensions: ["Winning vs connecting", "Integrity vs flexibility"],
    },
    communication: {
      preferred: "certain",
      avoids: "pettiness",
      pace: "eternal",
    },
    emotional: { primaryNeed: "vindication", underStress: "waits" },
    drive: {
      coreHunger: "lasting-impact",
      fearUnderneath: "Compromising integrity",
      satisfactionSource: "Victory that serves all",
    },
    promptingAngles: [
      "What are you willing to stand alone for?",
      "What victory would actually satisfy you?",
    ],
  },

  Shravana: {
    nakshatra: "Shravana",
    creature: {
      name: "Oracle",
      essence: "The Listening One",
      description:
        "You hear what others cannot. The universe whispers its secrets to those who listen.",
      element: "air",
    },
    traits: {
      strengths: ["Deep listening", "Learning", "Connection"],
      shadows: ["Passivity", "Over-influenced by others"],
      blindSpots: ["Listening instead of living"],
      naturalTensions: ["Receiving vs acting", "Hearing vs speaking"],
    },
    communication: {
      preferred: "receptive",
      avoids: "noise",
      pace: "attentive",
    },
    emotional: { primaryNeed: "being-heard", underStress: "goes-silent" },
    drive: {
      coreHunger: "understanding",
      fearUnderneath: "Never being understood",
      satisfactionSource: "True hearing, being truly heard",
    },
    promptingAngles: [
      "What are you listening for?",
      "What would you say if you knew you'd be heard?",
    ],
  },

  Dhanishta: {
    nakshatra: "Dhanishta",
    creature: {
      name: "Gandharva",
      essence: "The Celestial Musician",
      description:
        "Divine artist of the heavens. Your rhythm moves through all things.",
      element: "ether",
    },
    traits: {
      strengths: ["Rhythm", "Abundance", "Adaptability"],
      shadows: ["Emptiness despite success", "Superficial connections"],
      blindSpots: ["Achievement without satisfaction"],
      naturalTensions: ["Having vs being", "Success vs meaning"],
    },
    communication: {
      preferred: "rhythmic",
      avoids: "disharmony",
      pace: "musical",
    },
    emotional: { primaryNeed: "flow", underStress: "keeps-moving" },
    drive: {
      coreHunger: "abundance",
      fearUnderneath: "Emptiness",
      satisfactionSource: "Rhythmic mastery",
    },
    promptingAngles: [
      "What rhythm are you dancing to?",
      "What would fullness actually feel like?",
    ],
  },

  Shatabhisha: {
    nakshatra: "Shatabhisha",
    creature: {
      name: "Djinn",
      essence: "The Veiled Healer",
      description:
        "Bound yet boundless. You heal from the spaces between worlds.",
      element: "ether",
    },
    traits: {
      strengths: ["Healing power", "Mystical knowledge", "Independence"],
      shadows: ["Secrecy", "Isolation"],
      blindSpots: ["Healing others to avoid self"],
      naturalTensions: ["Hidden vs seen", "Serving vs living"],
    },
    communication: {
      preferred: "mysterious",
      avoids: "exposure",
      pace: "veiled",
    },
    emotional: { primaryNeed: "solitude", underStress: "vanishes" },
    drive: {
      coreHunger: "secret-knowledge",
      fearUnderneath: "Being truly seen",
      satisfactionSource: "Hidden mastery",
    },
    promptingAngles: [
      "What are you hiding?",
      "Who would you be with no secrets?",
    ],
  },

  "Purva Bhadrapada": {
    nakshatra: "Purva Bhadrapada",
    creature: {
      name: "Ifrit",
      essence: "The Sacred Fire",
      description:
        "Smokeless flame, fierce protector. Your spiritual intensity transforms or destroys.",
      element: "ether",
    },
    traits: {
      strengths: ["Spiritual intensity", "Transformative power", "Vision"],
      shadows: ["Extremism", "Self-destruction"],
      blindSpots: ["Transformation as punishment"],
      naturalTensions: ["Spirit vs body", "Burning vs living"],
    },
    communication: {
      preferred: "intense",
      avoids: "mediocrity",
      pace: "fierce",
    },
    emotional: { primaryNeed: "transcendence", underStress: "burns-brighter" },
    drive: {
      coreHunger: "enlightenment",
      fearUnderneath: "Ordinary existence",
      satisfactionSource: "Breakthrough",
    },
    promptingAngles: [
      "What fire are you walking through?",
      "What would peace look like?",
    ],
  },

  "Uttara Bhadrapada": {
    nakshatra: "Uttara Bhadrapada",
    creature: {
      name: "Jörmungandr",
      essence: "The World Serpent",
      description:
        "Encircling all that is. Your depth holds the world together.",
      element: "ether",
    },
    traits: {
      strengths: ["Profound wisdom", "Cosmic perspective", "Compassion"],
      shadows: ["Withdrawal", "Detachment from life"],
      blindSpots: ["Wisdom as escape"],
      naturalTensions: ["Depth vs surface", "Knowing vs living"],
    },
    communication: {
      preferred: "deep",
      avoids: "shallowness",
      pace: "oceanic",
    },
    emotional: { primaryNeed: "meaning", underStress: "submerges" },
    drive: {
      coreHunger: "ultimate-truth",
      fearUnderneath: "Superficial existence",
      satisfactionSource: "Touching the infinite",
    },
    promptingAngles: [
      "What depths are you swimming in?",
      "What would it mean to surface?",
    ],
  },

  Revati: {
    nakshatra: "Revati",
    creature: {
      name: "Anzu",
      essence: "The Guide Home",
      description:
        "Lion-headed eagle who stole the tablets of destiny. You lead souls to where they belong.",
      element: "ether",
    },
    traits: {
      strengths: ["Safe guidance", "Completion", "Nurturing journeys"],
      shadows: ["Over-giving", "Losing self in others' journeys"],
      blindSpots: ["Guiding others while lost yourself"],
      naturalTensions: ["Others vs self", "Ending vs beginning"],
    },
    communication: {
      preferred: "guiding",
      avoids: "abandonment",
      pace: "gentle",
    },
    emotional: { primaryNeed: "completion", underStress: "gives-more" },
    drive: {
      coreHunger: "safe-arrival",
      fearUnderneath: "Being lost forever",
      satisfactionSource: "Bringing others home",
    },
    promptingAngles: ["What journey are you completing?", "Who guides you?"],
  },
};

export function getCreatureData(nakshatra: string): NakshatraCreature | null {
  return NAKSHATRA_CREATURES[nakshatra] || null;
}
