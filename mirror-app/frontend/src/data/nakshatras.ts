import { Nakshatra, Planet } from "../types";

export interface NakshatraData {
  name: Nakshatra;
  ruler: Planet;
  animal: string;
  element: "fire" | "earth" | "air" | "water" | "ether";

  traits: {
    strengths: string[];
    shadows: string[];
    blindSpots: string[];
    naturalTensions: string[];
  };

  communication: {
    preferred: string;
    avoids: string;
    humorType: string;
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

export const NAKSHATRA_DATA: Record<Nakshatra, NakshatraData> = {
  Ashwini: {
    name: "Ashwini",
    ruler: "Ketu",
    animal: "Horse",
    element: "fire",
    traits: {
      strengths: ["Quick action", "Healing ability", "Pioneering spirit"],
      shadows: ["Impatience", "Rushing decisions"],
      blindSpots: ["Overlooks details in rush to start"],
      naturalTensions: ["Speed vs thoroughness", "Independence vs intimacy"],
    },
    communication: {
      preferred: "direct",
      avoids: "over-explanation",
      humorType: "playful",
    },
    emotional: { primaryNeed: "freedom", underStress: "withdraws" },
    drive: {
      coreHunger: "freedom",
      fearUnderneath: "Being trapped or slowed down",
      satisfactionSource: "Starting new things, seeing quick results",
    },
    promptingAngles: [
      "What would you do if you had no obligations tomorrow?",
      "When did you last feel truly free?",
      "What are you rushing toward?",
    ],
  },

  Bharani: {
    name: "Bharani",
    ruler: "Venus",
    animal: "Elephant",
    element: "earth",
    traits: {
      strengths: ["Endurance", "Ability to transform", "Creative power"],
      shadows: ["Extremism", "Jealousy", "Possessiveness"],
      blindSpots: ["Intensity overwhelming others"],
      naturalTensions: ["Creation vs destruction", "Attachment vs letting go"],
    },
    communication: {
      preferred: "metaphorical",
      avoids: "small-talk",
      humorType: "dark",
    },
    emotional: { primaryNeed: "connection", underStress: "numbs" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Meaningless existence",
      satisfactionSource: "Deep transformation",
    },
    promptingAngles: [
      "What have you been holding onto that might be ready to die?",
      "When did you last feel truly alive?",
    ],
  },

  Krittika: {
    name: "Krittika",
    ruler: "Sun",
    animal: "Sheep",
    element: "fire",
    traits: {
      strengths: ["Sharp intellect", "Purifying nature", "Determination"],
      shadows: ["Harshness", "Critical nature"],
      blindSpots: ["Words cutting deeper than intended"],
      naturalTensions: ["Truth vs kindness", "Standards vs acceptance"],
    },
    communication: {
      preferred: "direct",
      avoids: "ambiguity",
      humorType: "dry",
    },
    emotional: { primaryNeed: "challenge", underStress: "lashes-out" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Mediocrity",
      satisfactionSource: "Cutting through to truth",
    },
    promptingAngles: [
      "What standard are you holding yourself to?",
      "When does your sharpness serve you?",
    ],
  },

  Rohini: {
    name: "Rohini",
    ruler: "Moon",
    animal: "Serpent",
    element: "earth",
    traits: {
      strengths: ["Creativity", "Magnetism", "Growth orientation"],
      shadows: ["Attachment", "Possessiveness"],
      blindSpots: ["Comfort zones becoming prisons"],
      naturalTensions: ["Desire vs contentment", "Growth vs stability"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "stability", underStress: "numbs" },
    drive: {
      coreHunger: "security",
      fearUnderneath: "Loss, instability",
      satisfactionSource: "Creating beauty, nurturing growth",
    },
    promptingAngles: [
      "What are you building right now?",
      "Where has comfort become stagnation?",
    ],
  },

  Mrigashira: {
    name: "Mrigashira",
    ruler: "Mars",
    animal: "Serpent",
    element: "air",
    traits: {
      strengths: ["Curiosity", "Seeking nature", "Gentle strength"],
      shadows: ["Restlessness", "Never satisfied"],
      blindSpots: ["The search becoming the avoidance"],
      naturalTensions: ["Seeking vs finding", "Curiosity vs commitment"],
    },
    communication: {
      preferred: "meandering",
      avoids: "over-explanation",
      humorType: "playful",
    },
    emotional: { primaryNeed: "novelty", underStress: "withdraws" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Missing out, settling",
      satisfactionSource: "Discovery, the chase itself",
    },
    promptingAngles: [
      "What are you searching for?",
      "What if you already found it?",
      "When did seeking become escaping?",
    ],
  },

  Ardra: {
    name: "Ardra",
    ruler: "Rahu",
    animal: "Dog",
    element: "water",
    traits: {
      strengths: ["Intensity", "Transformative power", "Resilience"],
      shadows: ["Destructiveness", "Cynicism"],
      blindSpots: ["Destruction as unprocessed pain"],
      naturalTensions: ["Destruction vs creation", "Depth vs connection"],
    },
    communication: {
      preferred: "analytical",
      avoids: "small-talk",
      humorType: "dark",
    },
    emotional: { primaryNeed: "validation", underStress: "lashes-out" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Being misunderstood",
      satisfactionSource: "Breaking through",
    },
    promptingAngles: [
      "What storm are you weathering?",
      "What needed to be destroyed for you to become who you are?",
    ],
  },

  Punarvasu: {
    name: "Punarvasu",
    ruler: "Jupiter",
    animal: "Cat",
    element: "air",
    traits: {
      strengths: ["Resilience", "Optimism", "Renewal ability"],
      shadows: ["Over-optimism", "Avoiding darkness"],
      blindSpots: ["Spiritual bypassing"],
      naturalTensions: ["Optimism vs realism", "Moving on vs processing"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "stability", underStress: "seeks-company" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Permanent loss",
      satisfactionSource: "Return, renewal",
    },
    promptingAngles: [
      "What keeps coming back in your life?",
      "What loss are you still processing?",
    ],
  },

  Pushya: {
    name: "Pushya",
    ruler: "Saturn",
    animal: "Goat",
    element: "water",
    traits: {
      strengths: ["Nourishing", "Patient", "Wise"],
      shadows: ["Self-neglect", "Martyrdom"],
      blindSpots: ["Giving to avoid receiving"],
      naturalTensions: ["Giving vs receiving", "Tradition vs evolution"],
    },
    communication: {
      preferred: "meandering",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "connection", underStress: "overworks" },
    drive: {
      coreHunger: "connection",
      fearUnderneath: "Being unnecessary",
      satisfactionSource: "Nurturing growth in others",
    },
    promptingAngles: ["Who nourishes you?", "When did giving become hiding?"],
  },

  Ashlesha: {
    name: "Ashlesha",
    ruler: "Mercury",
    animal: "Cat",
    element: "water",
    traits: {
      strengths: ["Penetrating insight", "Strategic mind", "Magnetic"],
      shadows: ["Manipulation", "Suspicion"],
      blindSpots: ["Self-protection becoming isolation"],
      naturalTensions: ["Control vs surrender", "Protection vs connection"],
    },
    communication: {
      preferred: "analytical",
      avoids: "emotional-depth",
      humorType: "dry",
    },
    emotional: { primaryNeed: "space", underStress: "withdraws" },
    drive: {
      coreHunger: "power",
      fearUnderneath: "Vulnerability",
      satisfactionSource: "Strategic mastery",
    },
    promptingAngles: [
      "What are you protecting?",
      "When did vigilance become prison?",
    ],
  },

  Magha: {
    name: "Magha",
    ruler: "Ketu",
    animal: "Rat",
    element: "fire",
    traits: {
      strengths: ["Leadership", "Dignity", "Authority"],
      shadows: ["Pride", "Elitism"],
      blindSpots: ["Heritage becoming burden"],
      naturalTensions: ["Past vs future", "Authority vs intimacy"],
    },
    communication: {
      preferred: "direct",
      avoids: "small-talk",
      humorType: "dry",
    },
    emotional: { primaryNeed: "validation", underStress: "withdraws" },
    drive: {
      coreHunger: "recognition",
      fearUnderneath: "Being forgotten",
      satisfactionSource: "Living up to legacy",
    },
    promptingAngles: [
      "What did you inherit that you didn't choose?",
      "Whose approval are you still seeking?",
    ],
  },

  "Purva Phalguni": {
    name: "Purva Phalguni",
    ruler: "Venus",
    animal: "Rat",
    element: "fire",
    traits: {
      strengths: ["Enjoyment", "Creativity", "Generosity"],
      shadows: ["Hedonism", "Laziness"],
      blindSpots: ["Pleasure as avoidance"],
      naturalTensions: ["Pleasure vs purpose", "Receiving vs earning"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "over-explanation",
      humorType: "playful",
    },
    emotional: { primaryNeed: "validation", underStress: "numbs" },
    drive: {
      coreHunger: "freedom",
      fearUnderneath: "Joylessness",
      satisfactionSource: "Beauty, pleasure, expression",
    },
    promptingAngles: [
      "What brings you joy without needing a reason?",
      "When did pleasure become escape?",
    ],
  },

  "Uttara Phalguni": {
    name: "Uttara Phalguni",
    ruler: "Sun",
    animal: "Bull",
    element: "fire",
    traits: {
      strengths: ["Reliability", "Leadership", "Friendship"],
      shadows: ["Rigidity", "Over-commitment"],
      blindSpots: ["Duty becoming identity"],
      naturalTensions: ["Duty vs desire", "Giving vs living"],
    },
    communication: {
      preferred: "direct",
      avoids: "ambiguity",
      humorType: "warm",
    },
    emotional: { primaryNeed: "connection", underStress: "overworks" },
    drive: {
      coreHunger: "connection",
      fearUnderneath: "Letting people down",
      satisfactionSource: "Honored commitments",
    },
    promptingAngles: [
      "What contracts are you bound by that you didn't sign?",
      "Who would you be if no one needed you?",
    ],
  },

  Hasta: {
    name: "Hasta",
    ruler: "Moon",
    animal: "Buffalo",
    element: "air",
    traits: {
      strengths: ["Skill", "Craftsmanship", "Cleverness"],
      shadows: ["Manipulation", "Restlessness"],
      blindSpots: ["Skill replacing feeling"],
      naturalTensions: ["Doing vs being", "Skill vs authenticity"],
    },
    communication: {
      preferred: "analytical",
      avoids: "emotional-depth",
      humorType: "playful",
    },
    emotional: { primaryNeed: "challenge", underStress: "overworks" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Incompetence",
      satisfactionSource: "Skillful creation",
    },
    promptingAngles: [
      "What are your hands building?",
      "What can't be fixed with skill?",
    ],
  },

  Chitra: {
    name: "Chitra",
    ruler: "Mars",
    animal: "Tiger",
    element: "fire",
    traits: {
      strengths: ["Creativity", "Vision", "Beauty creation"],
      shadows: ["Perfectionism", "Narcissism"],
      blindSpots: ["Creation as identity"],
      naturalTensions: ["Creation vs destruction", "Surface vs depth"],
    },
    communication: {
      preferred: "metaphorical",
      avoids: "over-explanation",
      humorType: "playful",
    },
    emotional: { primaryNeed: "validation", underStress: "lashes-out" },
    drive: {
      coreHunger: "recognition",
      fearUnderneath: "Being ordinary",
      satisfactionSource: "Creating something remarkable",
    },
    promptingAngles: [
      "What are you trying to make beautiful?",
      "What would remain if no one saw your work?",
    ],
  },

  Swati: {
    name: "Swati",
    ruler: "Rahu",
    animal: "Buffalo",
    element: "air",
    traits: {
      strengths: ["Independence", "Flexibility", "Diplomacy"],
      shadows: ["Scattered energy", "Commitment issues"],
      blindSpots: ["Freedom as isolation"],
      naturalTensions: ["Freedom vs belonging", "Independence vs intimacy"],
    },
    communication: {
      preferred: "meandering",
      avoids: "confrontation",
      humorType: "playful",
    },
    emotional: { primaryNeed: "freedom", underStress: "withdraws" },
    drive: {
      coreHunger: "freedom",
      fearUnderneath: "Being trapped",
      satisfactionSource: "Self-sufficiency",
    },
    promptingAngles: [
      "What are you free from? What are you free for?",
      "What would you commit to if you couldn't leave?",
    ],
  },

  Vishakha: {
    name: "Vishakha",
    ruler: "Jupiter",
    animal: "Tiger",
    element: "fire",
    traits: {
      strengths: ["Determination", "Goal focus", "Transformation"],
      shadows: ["Obsession", "Tunnel vision"],
      blindSpots: ["Goals becoming prisons"],
      naturalTensions: ["Goal vs journey", "Achievement vs presence"],
    },
    communication: {
      preferred: "direct",
      avoids: "small-talk",
      humorType: "dry",
    },
    emotional: { primaryNeed: "challenge", underStress: "overworks" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Failure",
      satisfactionSource: "Achieving the impossible",
    },
    promptingAngles: [
      "What goal has become a prison?",
      "What would remain if you achieved everything?",
    ],
  },

  Anuradha: {
    name: "Anuradha",
    ruler: "Saturn",
    animal: "Deer",
    element: "water",
    traits: {
      strengths: ["Devotion", "Organization", "Friendship"],
      shadows: ["Over-attachment", "Jealousy"],
      blindSpots: ["Devotion becoming dependency"],
      naturalTensions: ["Devotion vs freedom", "Structure vs spontaneity"],
    },
    communication: {
      preferred: "meandering",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "connection", underStress: "seeks-company" },
    drive: {
      coreHunger: "connection",
      fearUnderneath: "Isolation",
      satisfactionSource: "Deep lasting bonds",
    },
    promptingAngles: [
      "Who do you belong to?",
      "When did devotion become losing yourself?",
    ],
  },

  Jyeshtha: {
    name: "Jyeshtha",
    ruler: "Mercury",
    animal: "Deer",
    element: "air",
    traits: {
      strengths: ["Leadership", "Protection", "Courage"],
      shadows: ["Arrogance", "Paranoia"],
      blindSpots: ["Protection becoming control"],
      naturalTensions: ["Power vs connection", "Protection vs trust"],
    },
    communication: {
      preferred: "direct",
      avoids: "ambiguity",
      humorType: "dry",
    },
    emotional: { primaryNeed: "validation", underStress: "lashes-out" },
    drive: {
      coreHunger: "power",
      fearUnderneath: "Being surpassed",
      satisfactionSource: "Protective leadership",
    },
    promptingAngles: [
      "What throne are you protecting?",
      "Who are you when you're not in charge?",
    ],
  },

  Mula: {
    name: "Mula",
    ruler: "Ketu",
    animal: "Dog",
    element: "air",
    traits: {
      strengths: ["Getting to root causes", "Transformation", "Research"],
      shadows: ["Destruction", "Nihilism"],
      blindSpots: ["Destruction as unprocessed rage"],
      naturalTensions: ["Roots vs freedom", "Destruction vs creation"],
    },
    communication: {
      preferred: "analytical",
      avoids: "small-talk",
      humorType: "dark",
    },
    emotional: { primaryNeed: "space", underStress: "withdraws" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Meaninglessness",
      satisfactionSource: "Finding the root",
    },
    promptingAngles: [
      "What are you trying to uproot?",
      "What's at the bottom of the bottom?",
    ],
  },

  "Purva Ashadha": {
    name: "Purva Ashadha",
    ruler: "Venus",
    animal: "Monkey",
    element: "water",
    traits: {
      strengths: ["Invincibility in purpose", "Purification", "Persuasion"],
      shadows: ["Over-confidence", "Stubbornness"],
      blindSpots: ["Invincibility as denial"],
      naturalTensions: ["Victory vs peace", "Confidence vs arrogance"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "validation", underStress: "numbs" },
    drive: {
      coreHunger: "recognition",
      fearUnderneath: "Defeat",
      satisfactionSource: "Triumphant victory",
    },
    promptingAngles: [
      "What battle are you fighting that's already over?",
      "What would surrender look like?",
    ],
  },

  "Uttara Ashadha": {
    name: "Uttara Ashadha",
    ruler: "Sun",
    animal: "Mongoose",
    element: "air",
    traits: {
      strengths: ["Final victory", "Leadership", "Integrity"],
      shadows: ["Loneliness at top", "Excessive seriousness"],
      blindSpots: ["Leadership becoming isolation"],
      naturalTensions: ["Victory vs connection", "Leadership vs belonging"],
    },
    communication: {
      preferred: "direct",
      avoids: "small-talk",
      humorType: "dry",
    },
    emotional: { primaryNeed: "challenge", underStress: "overworks" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Compromising integrity",
      satisfactionSource: "Victory that serves all",
    },
    promptingAngles: [
      "What are you willing to stand alone for?",
      "What victory would actually satisfy you?",
    ],
  },

  Shravana: {
    name: "Shravana",
    ruler: "Moon",
    animal: "Monkey",
    element: "air",
    traits: {
      strengths: ["Listening", "Learning", "Connection"],
      shadows: ["Gossip", "Over-sensitivity"],
      blindSpots: ["Listening becoming passivity"],
      naturalTensions: ["Listening vs speaking", "Learning vs acting"],
    },
    communication: {
      preferred: "meandering",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "connection", underStress: "seeks-company" },
    drive: {
      coreHunger: "connection",
      fearUnderneath: "Being unheard",
      satisfactionSource: "Being truly heard",
    },
    promptingAngles: [
      "What are you listening for?",
      "What would you say if you knew you'd be heard?",
    ],
  },

  Dhanishta: {
    name: "Dhanishta",
    ruler: "Mars",
    animal: "Lion",
    element: "ether",
    traits: {
      strengths: ["Rhythm", "Wealth creation", "Adaptability"],
      shadows: ["Emptiness despite success", "Materialism"],
      blindSpots: ["Success without satisfaction"],
      naturalTensions: ["Wealth vs meaning", "Rhythm vs presence"],
    },
    communication: {
      preferred: "direct",
      avoids: "emotional-depth",
      humorType: "playful",
    },
    emotional: { primaryNeed: "novelty", underStress: "withdraws" },
    drive: {
      coreHunger: "mastery",
      fearUnderneath: "Poverty, irrelevance",
      satisfactionSource: "Abundant creation",
    },
    promptingAngles: [
      "What rhythm are you dancing to?",
      "What would wealth actually give you?",
    ],
  },

  Shatabhisha: {
    name: "Shatabhisha",
    ruler: "Rahu",
    animal: "Horse",
    element: "ether",
    traits: {
      strengths: ["Healing", "Mystery", "Independence"],
      shadows: ["Isolation", "Secretiveness"],
      blindSpots: ["Healing others to avoid self"],
      naturalTensions: ["Hiding vs being seen", "Healing vs feeling"],
    },
    communication: {
      preferred: "analytical",
      avoids: "emotional-depth",
      humorType: "dark",
    },
    emotional: { primaryNeed: "space", underStress: "withdraws" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Being truly seen",
      satisfactionSource: "Hidden knowledge",
    },
    promptingAngles: [
      "What are you hiding?",
      "Who would you be if you had no secrets?",
    ],
  },

  "Purva Bhadrapada": {
    name: "Purva Bhadrapada",
    ruler: "Jupiter",
    animal: "Lion",
    element: "ether",
    traits: {
      strengths: ["Spiritual intensity", "Transformation", "Vision"],
      shadows: ["Extremism", "Self-torture"],
      blindSpots: ["Transformation as self-destruction"],
      naturalTensions: [
        "Spiritual vs material",
        "Transformation vs acceptance",
      ],
    },
    communication: {
      preferred: "metaphorical",
      avoids: "small-talk",
      humorType: "dark",
    },
    emotional: { primaryNeed: "challenge", underStress: "lashes-out" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Ordinary existence",
      satisfactionSource: "Transcendent breakthrough",
    },
    promptingAngles: [
      "What fire are you walking through?",
      "What would peace look like?",
    ],
  },

  "Uttara Bhadrapada": {
    name: "Uttara Bhadrapada",
    ruler: "Saturn",
    animal: "Cow",
    element: "ether",
    traits: {
      strengths: ["Wisdom", "Depth", "Compassion"],
      shadows: ["Withdrawal", "Coldness"],
      blindSpots: ["Wisdom becoming detachment"],
      naturalTensions: ["Depth vs engagement", "Wisdom vs living"],
    },
    communication: {
      preferred: "meandering",
      avoids: "confrontation",
      humorType: "dry",
    },
    emotional: { primaryNeed: "space", underStress: "withdraws" },
    drive: {
      coreHunger: "meaning",
      fearUnderneath: "Shallow existence",
      satisfactionSource: "Deep wisdom",
    },
    promptingAngles: [
      "What depth are you swimming in?",
      "What would it mean to surface?",
    ],
  },

  Revati: {
    name: "Revati",
    ruler: "Mercury",
    animal: "Elephant",
    element: "ether",
    traits: {
      strengths: ["Nurturing", "Safe travel", "Completion"],
      shadows: ["Over-sensitivity", "Escapism"],
      blindSpots: ["Nurturing avoiding own needs"],
      naturalTensions: ["Ending vs beginning", "Giving vs protecting self"],
    },
    communication: {
      preferred: "storytelling",
      avoids: "confrontation",
      humorType: "warm",
    },
    emotional: { primaryNeed: "stability", underStress: "seeks-company" },
    drive: {
      coreHunger: "security",
      fearUnderneath: "Being lost",
      satisfactionSource: "Safe arrival",
    },
    promptingAngles: [
      "What journey are you completing?",
      "What needs to end for something to begin?",
    ],
  },
};

export function getNakshatraData(nakshatra: Nakshatra): NakshatraData {
  return NAKSHATRA_DATA[nakshatra];
}
