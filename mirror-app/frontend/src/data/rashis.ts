import { Rashi, Planet } from "../types";

export interface RashiData {
  name: Rashi;
  ruler: Planet;
  element: "fire" | "earth" | "air" | "water";
  emotionalStyle: string;
  communicationNotes: string;
  sensitiveAreas: string[];
}

export const RASHI_DATA: Record<Rashi, RashiData> = {
  Aries: {
    name: "Aries",
    ruler: "Mars",
    element: "fire",
    emotionalStyle: "Quick to feel, quick to move on",
    communicationNotes: "Appreciates directness",
    sensitiveAreas: ["Being controlled", "Feeling ineffective"],
  },
  Taurus: {
    name: "Taurus",
    ruler: "Venus",
    element: "earth",
    emotionalStyle: "Slow to react, deep feelings",
    communicationNotes: "Needs time to process",
    sensitiveAreas: ["Instability", "Rushed decisions"],
  },
  Gemini: {
    name: "Gemini",
    ruler: "Mercury",
    element: "air",
    emotionalStyle: "Intellectualizes emotions",
    communicationNotes: "Enjoys back-and-forth",
    sensitiveAreas: ["Being seen as superficial", "Boredom"],
  },
  Cancer: {
    name: "Cancer",
    ruler: "Moon",
    element: "water",
    emotionalStyle: "Deep feeling, protective of vulnerability",
    communicationNotes: "Needs emotional safety to open",
    sensitiveAreas: ["Rejection", "Feeling unwanted"],
  },
  Leo: {
    name: "Leo",
    ruler: "Sun",
    element: "fire",
    emotionalStyle: "Proud, generous, needs recognition",
    communicationNotes: "Responds to being seen",
    sensitiveAreas: ["Being ignored", "Disrespect"],
  },
  Virgo: {
    name: "Virgo",
    ruler: "Mercury",
    element: "earth",
    emotionalStyle: "Contained, expressed through service",
    communicationNotes: "Appreciates precision",
    sensitiveAreas: ["Chaos", "Being seen as flawed"],
  },
  Libra: {
    name: "Libra",
    ruler: "Venus",
    element: "air",
    emotionalStyle: "Seeks equilibrium, attuned to others",
    communicationNotes: "Diplomatic, may avoid confrontation",
    sensitiveAreas: ["Unfairness", "Conflict"],
  },
  Scorpio: {
    name: "Scorpio",
    ruler: "Mars",
    element: "water",
    emotionalStyle: "Deep, intense, all-or-nothing",
    communicationNotes: "Values authenticity",
    sensitiveAreas: ["Betrayal", "Surface-level interaction"],
  },
  Sagittarius: {
    name: "Sagittarius",
    ruler: "Jupiter",
    element: "fire",
    emotionalStyle: "Optimistic, freedom-loving",
    communicationNotes: "Enjoys exploration of ideas",
    sensitiveAreas: ["Confinement", "Meaninglessness"],
  },
  Capricorn: {
    name: "Capricorn",
    ruler: "Saturn",
    element: "earth",
    emotionalStyle: "Reserved, earned vulnerability",
    communicationNotes: "Respects competence",
    sensitiveAreas: ["Failure", "Disrespect"],
  },
  Aquarius: {
    name: "Aquarius",
    ruler: "Saturn",
    element: "air",
    emotionalStyle: "Detached yet humanitarian",
    communicationNotes: "Appreciates originality",
    sensitiveAreas: ["Conformity pressure", "Being ordinary"],
  },
  Pisces: {
    name: "Pisces",
    ruler: "Jupiter",
    element: "water",
    emotionalStyle: "Porous, empathic, boundary-challenged",
    communicationNotes: "Responds to feeling tone",
    sensitiveAreas: ["Harsh reality", "Feeling unloved"],
  },
};

export function getRashiData(rashi: Rashi): RashiData {
  return RASHI_DATA[rashi];
}
