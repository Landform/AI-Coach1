import { searchCities, City } from "../data/cities";
import type { Language } from "../i18n/types";

// Parse natural language date
export function parseDate(text: string, language: Language = 'en'): Date | null {
  const lower = text.toLowerCase().trim();

  // Japanese date formats
  if (language === 'ja' || /[年月日]/.test(text)) {
    // Pattern: "1990年3月15日" or "1990年3月" or "1990年"
    const jaFullDate = text.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
    if (jaFullDate) {
      const year = parseInt(jaFullDate[1]);
      const month = parseInt(jaFullDate[2]) - 1;
      const day = parseInt(jaFullDate[3]);
      if (year >= 1900 && year <= 2100 && month >= 0 && month <= 11 && day >= 1 && day <= 31) {
        return new Date(year, month, day);
      }
    }

    // Pattern: "1990年3月" (year and month only)
    const jaYearMonth = text.match(/(\d{4})年(\d{1,2})月/);
    if (jaYearMonth && !jaFullDate) {
      const year = parseInt(jaYearMonth[1]);
      const month = parseInt(jaYearMonth[2]) - 1;
      if (year >= 1900 && year <= 2100 && month >= 0 && month <= 11) {
        return new Date(year, month, 15);
      }
    }

    // Pattern: "1990年" (year only)
    const jaYearOnly = text.match(/(\d{4})年/);
    if (jaYearOnly && !jaYearMonth) {
      const year = parseInt(jaYearOnly[1]);
      if (year >= 1900 && year <= 2100) {
        return new Date(year, 5, 15); // June 15
      }
    }

    // Japanese seasons: "1988年夏" or "1988年の夏"
    const jaSeasonMatch = text.match(/(\d{4})年(?:の)?(春|夏|秋|冬)/);
    if (jaSeasonMatch) {
      const year = parseInt(jaSeasonMatch[1]);
      const jaSeasonMonths: Record<string, number> = {
        '春': 3,  // Spring - April
        '夏': 6,  // Summer - July
        '秋': 9,  // Fall - October
        '冬': 0,  // Winter - January
      };
      return new Date(year, jaSeasonMonths[jaSeasonMatch[2]], 15);
    }
  }

  // Try direct date formats
  const directDate = new Date(text);
  if (!isNaN(directDate.getTime()) && directDate.getFullYear() > 1900) {
    return directDate;
  }

  // Month names
  const months: Record<string, number> = {
    january: 0,
    jan: 0,
    february: 1,
    feb: 1,
    march: 2,
    mar: 2,
    april: 3,
    apr: 3,
    may: 4,
    june: 5,
    jun: 5,
    july: 6,
    jul: 6,
    august: 7,
    aug: 7,
    september: 8,
    sep: 8,
    sept: 8,
    october: 9,
    oct: 9,
    november: 10,
    nov: 10,
    december: 11,
    dec: 11,
  };

  // Pattern: "March 15, 1990" or "15 March 1990" or "March 15 1990"
  for (const [monthName, monthNum] of Object.entries(months)) {
    const patterns = [
      new RegExp(
        `${monthName}\\s+(\\d{1,2})(?:st|nd|rd|th)?[,\\s]+(\\d{4})`,
        "i",
      ),
      new RegExp(
        `(\\d{1,2})(?:st|nd|rd|th)?\\s+${monthName}[,\\s]+(\\d{4})`,
        "i",
      ),
    ];

    for (const pattern of patterns) {
      const match = lower.match(pattern);
      if (match) {
        const day = parseInt(match[1]);
        const year = parseInt(match[2]);
        if (day >= 1 && day <= 31 && year >= 1900 && year <= 2100) {
          return new Date(year, monthNum, day);
        }
      }
    }
  }

  // Pattern: "1990" alone (assume mid-year)
  const yearOnly = lower.match(/\b(19|20)\d{2}\b/);
  if (yearOnly && lower.length < 20) {
    return new Date(parseInt(yearOnly[0]), 5, 15); // June 15
  }

  // Seasons (English)
  const seasonMatch = lower.match(
    /(spring|summer|fall|autumn|winter)\s+(?:of\s+)?(\d{4})/i,
  );
  if (seasonMatch) {
    const year = parseInt(seasonMatch[2]);
    const seasonMonths: Record<string, number> = {
      spring: 3,
      summer: 6,
      fall: 9,
      autumn: 9,
      winter: 0,
    };
    return new Date(year, seasonMonths[seasonMatch[1].toLowerCase()], 15);
  }

  return null;
}

// Parse natural language time
export function parseTime(text: string, language: Language = 'en'): {
  time: string | null;
  isApproximate: boolean;
} {
  const lower = text.toLowerCase().trim();

  // Japanese time formats
  if (language === 'ja' || /[午前後時分]/.test(text)) {
    // Pattern: "午前3時30分" or "午後3時30分"
    const jaFullTime = text.match(/(午前|午後)?(\d{1,2})時(\d{1,2})分/);
    if (jaFullTime) {
      let hours = parseInt(jaFullTime[2]);
      const minutes = parseInt(jaFullTime[3]);
      const period = jaFullTime[1];

      if (period === '午後' && hours < 12) hours += 12;
      if (period === '午前' && hours === 12) hours = 0;

      if (hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60) {
        return {
          time: `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`,
          isApproximate: false,
        };
      }
    }

    // Pattern: "午前3時" or "午後3時" (hour only)
    const jaHourOnly = text.match(/(午前|午後)?(\d{1,2})時/);
    if (jaHourOnly && !jaFullTime) {
      let hours = parseInt(jaHourOnly[2]);
      const period = jaHourOnly[1];

      if (period === '午後' && hours < 12) hours += 12;
      if (period === '午前' && hours === 12) hours = 0;

      if (hours >= 0 && hours < 24) {
        return {
          time: `${hours.toString().padStart(2, "0")}:00`,
          isApproximate: false,
        };
      }
    }

    // Japanese descriptive times
    const jaDescriptive: Record<string, string> = {
      '夜明け': '05:30',
      '早朝': '06:00',
      '朝': '09:00',
      '正午': '12:00',
      '正午頃': '12:00',
      '昼': '12:00',
      '午後': '14:00',
      '夕方': '18:00',
      '夜': '21:00',
      '深夜': '03:00',
      '真夜中': '00:00',
    };

    for (const [phrase, time] of Object.entries(jaDescriptive)) {
      if (text.includes(phrase)) {
        return { time, isApproximate: true };
      }
    }

    // Japanese "don't know"
    if (text.includes('わかりません') || text.includes('知りません') || text.includes('不明')) {
      return { time: '12:00', isApproximate: true };
    }
  }

  // Explicit times: "3:30 am", "15:30", "3 pm"
  const timePattern = /(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i;
  const match = lower.match(timePattern);

  if (match) {
    let hours = parseInt(match[1]);
    const minutes = match[2] ? parseInt(match[2]) : 0;
    const meridiem = match[3]?.toLowerCase().replace(".", "");

    if (meridiem === "pm" && hours < 12) hours += 12;
    if (meridiem === "am" && hours === 12) hours = 0;

    if (hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60) {
      return {
        time: `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`,
        isApproximate: false,
      };
    }
  }

  // Descriptive times (English)
  const descriptive: Record<string, string> = {
    dawn: "05:30",
    sunrise: "06:00",
    "early morning": "06:00",
    morning: "09:00",
    "mid-morning": "10:00",
    midmorning: "10:00",
    noon: "12:00",
    midday: "12:00",
    afternoon: "14:00",
    evening: "18:00",
    dusk: "18:30",
    sunset: "18:30",
    night: "21:00",
    "late night": "23:00",
    midnight: "00:00",
    "middle of the night": "03:00",
    "before dawn": "04:30",
    "still dark": "04:00",
    dark: "03:00",
  };

  for (const [phrase, time] of Object.entries(descriptive)) {
    if (lower.includes(phrase)) {
      return { time, isApproximate: true };
    }
  }

  // Don't know (English)
  if (
    lower.includes("don't know") ||
    lower.includes("not sure") ||
    lower.includes("no idea") ||
    lower.includes("never knew")
  ) {
    return { time: "12:00", isApproximate: true };
  }

  return { time: null, isApproximate: false };
}

// Parse place from natural text
export function parsePlace(text: string): City | null {
  const lower = text.toLowerCase();

  // Check against our city database
  for (const city of searchCities(text)) {
    if (lower.includes(city.name.toLowerCase())) {
      return city;
    }
  }

  // Try each word
  const words = text.split(/[\s,]+/);
  for (const word of words) {
    if (word.length >= 3) {
      const results = searchCities(word);
      if (results.length > 0) {
        return results[0];
      }
    }
  }

  return null;
}
