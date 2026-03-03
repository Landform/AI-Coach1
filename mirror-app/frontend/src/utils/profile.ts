import { BirthChart, PersonalityProfile } from "../types";
import { getCreatureData } from "../data/creatures";

export function generateProfile(chart: BirthChart): PersonalityProfile | null {
  const creatureData = getCreatureData(chart.nakshatra);
  if (!creatureData) return null;

  return {
    chart,
    creature: creatureData.creature,
    avatar: {
      animal: creatureData.creature.name,
      element: creatureData.creature.element,
    },
    conversationStyle: {
      preferred: creatureData.communication.preferred,
      avoids: creatureData.communication.avoids,
      pacePreference: creatureData.communication.pace,
    },
    emotionalPattern: {
      primaryNeed: creatureData.emotional.primaryNeed,
      underStress: creatureData.emotional.underStress,
      blindSpots: creatureData.traits.blindSpots,
      naturalTensions: creatureData.traits.naturalTensions,
    },
    driveStructure: {
      coreHunger: creatureData.drive.coreHunger,
      fearUnderneath: creatureData.drive.fearUnderneath,
      satisfactionSource: creatureData.drive.satisfactionSource,
    },
    promptingAngles: creatureData.promptingAngles,
  };
}
