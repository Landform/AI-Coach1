import { BirthData, BirthChart } from "../types";

function toJulianDay(
  date: Date,
  hours: number,
  minutes: number,
  timezone: number,
): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const utcHours = hours - timezone + minutes / 60;

  let y = year,
    m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }

  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);

  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    utcHours / 24 +
    B -
    1524.5
  );
}

function getAyanamsa(jd: number): number {
  return 23.85 + (0.0137 * (jd - 2415020)) / 365.25;
}

function getSunLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  let L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
  if (L0 < 0) L0 += 360;

  let M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360;
  const Mrad = (M * Math.PI) / 180;

  const C =
    (1.914602 - 0.004817 * T) * Math.sin(Mrad) + 0.019993 * Math.sin(2 * Mrad);
  let sunLong = (L0 + C) % 360;
  if (sunLong < 0) sunLong += 360;
  return sunLong;
}

function getMoonLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  let Lp = (218.3164477 + 481267.88123421 * T) % 360;
  if (Lp < 0) Lp += 360;

  const D = (((297.8501921 + 445267.1114034 * T) % 360) * Math.PI) / 180;
  const M = (((357.5291092 + 35999.0502909 * T) % 360) * Math.PI) / 180;
  const Mp = (((134.9633964 + 477198.8675055 * T) % 360) * Math.PI) / 180;
  const F = (((93.272095 + 483202.0175233 * T) % 360) * Math.PI) / 180;

  let moonLong =
    Lp +
    6.289 * Math.sin(Mp) +
    1.274 * Math.sin(2 * D - Mp) +
    0.658 * Math.sin(2 * D) +
    0.214 * Math.sin(2 * Mp) -
    0.186 * Math.sin(M) -
    0.114 * Math.sin(2 * F);
  moonLong = moonLong % 360;
  if (moonLong < 0) moonLong += 360;
  return moonLong;
}

function getAscendant(jd: number, latitude: number, longitude: number): number {
  const T = (jd - 2451545.0) / 36525;
  let GMST = (280.46061837 + 360.98564736629 * (jd - 2451545.0)) % 360;
  if (GMST < 0) GMST += 360;

  let LST = (GMST + longitude) % 360;
  if (LST < 0) LST += 360;

  const LSTrad = (LST * Math.PI) / 180;
  const latRad = (latitude * Math.PI) / 180;
  const eps = ((23.439291 - 0.0130042 * T) * Math.PI) / 180;

  const y = -Math.cos(LSTrad);
  const x = Math.sin(eps) * Math.tan(latRad) + Math.cos(eps) * Math.sin(LSTrad);
  let asc = ((Math.atan2(y, x) * 180) / Math.PI) % 360;
  if (asc < 0) asc += 360;
  return asc;
}

function toSidereal(tropical: number, ayanamsa: number): number {
  let s = tropical - ayanamsa;
  if (s < 0) s += 360;
  return s;
}

const RASHIS = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];
const NAKSHATRAS = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
];
const RULERS: Record<string, string> = {
  Aries: "Mars",
  Taurus: "Venus",
  Gemini: "Mercury",
  Cancer: "Moon",
  Leo: "Sun",
  Virgo: "Mercury",
  Libra: "Venus",
  Scorpio: "Mars",
  Sagittarius: "Jupiter",
  Capricorn: "Saturn",
  Aquarius: "Saturn",
  Pisces: "Jupiter",
};

export function calculateBirthChart(birthData: BirthData): BirthChart | null {
  if (!birthData.date) return null;

  const hours = birthData.time ? parseInt(birthData.time.split(":")[0]) : 12;
  const minutes = birthData.time ? parseInt(birthData.time.split(":")[1]) : 0;

  const jd = toJulianDay(birthData.date, hours, minutes, birthData.timezone);
  const ayanamsa = getAyanamsa(jd);

  const sunSidereal = toSidereal(getSunLongitude(jd), ayanamsa);
  const moonSidereal = toSidereal(getMoonLongitude(jd), ayanamsa);
  const ascSidereal = toSidereal(
    getAscendant(jd, birthData.latitude, birthData.longitude),
    ayanamsa,
  );

  const lagna = RASHIS[Math.floor(ascSidereal / 30) % 12];
  const moonSign = RASHIS[Math.floor(moonSidereal / 30) % 12];
  const sunSign = RASHIS[Math.floor(sunSidereal / 30) % 12];
  const nakshatra = NAKSHATRAS[Math.floor(moonSidereal / (360 / 27)) % 27];
  const nakshatraPada =
    Math.floor((moonSidereal % (360 / 27)) / (360 / 27 / 4)) + 1;

  return {
    lagna,
    lagnaLord: RULERS[lagna],
    moonSign,
    sunSign,
    nakshatra,
    nakshatraPada,
  };
}
