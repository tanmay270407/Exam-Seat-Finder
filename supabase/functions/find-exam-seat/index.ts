// Supabase Edge Function: find-exam-seat
// Purpose: Securely looks up examination seating records for a student
// using case-insensitive, whitespace-normalized matching on both admission number
// and student name against public.exam_seating, preserving Row Level Security (RLS).
// Dynamically sorts matching records: combines exam_date and shift_timing in Asia/Kolkata (IST).
// Exams whose end time has not passed are marked upcoming and sorted earliest to latest.
// Completed exams are placed below upcoming, sorted most recently completed first.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.8";

const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

// Normalizes leading/trailing spaces and collapses internal repeated spaces
function normalizeWhitespace(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ');
}

// Case-insensitive name matcher with multi-space and token tolerance
function isNameMatch(inputName: string, dbName: string): boolean {
  const normInput = normalizeWhitespace(inputName).toLowerCase();
  const normDb = normalizeWhitespace(dbName).toLowerCase();

  if (!normInput || !normDb) return false;

  // 1. Direct normalized case-insensitive match
  if (normInput === normDb) return true;

  // 2. Substring match
  if (normDb.includes(normInput) || normInput.includes(normDb)) return true;

  // 3. Word token match (all words in input exist in db name or vice-versa)
  const inputTokens = normInput.split(' ').filter(Boolean);
  const dbTokens = normDb.split(' ').filter(Boolean);

  if (inputTokens.length > 0 && inputTokens.every((token) => normDb.includes(token))) {
    return true;
  }
  if (dbTokens.length > 0 && dbTokens.every((token) => normInput.includes(token))) {
    return true;
  }

  return false;
}

// Validates real calendar dates (rejects impossible dates like 31-02-2026)
function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day
  );
}

// Parses date strings into { year, month (1-12), day }
function parseExamDateParts(dateStr: string | null | undefined): { year: number; month: number; day: number } | null {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const clean = dateStr.trim();
  if (!clean) return null;

  // 1. Check YYYY-MM-DD or YYYY/MM/DD or YYYY.MM.DD
  const ymd = clean.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (ymd) {
    const year = Number(ymd[1]);
    const month = Number(ymd[2]);
    const day = Number(ymd[3]);
    if (isValidCalendarDate(year, month, day)) {
      return { year, month, day };
    }
    return null;
  }

  // 2. Check DD-MMM-YYYY or DD MMM YYYY (e.g. 23-Oct-2026, 23 October 2026)
  const dmyAlpha = clean.match(/^(\d{1,2})[-/.\s]+([A-Za-z]+)[-/.\s]+(\d{4})/);
  if (dmyAlpha) {
    const monthNames: Record<string, number> = {
      jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
      jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
    };
    const m = monthNames[dmyAlpha[2].toLowerCase().slice(0, 3)];
    const year = Number(dmyAlpha[3]);
    const day = Number(dmyAlpha[1]);
    if (m && isValidCalendarDate(year, m, day)) {
      return { year, month: m, day };
    }
    return null;
  }

  // 3. Check DD-MM-YYYY or DD/MM/YYYY or DD.MM.YYYY
  const dmy = clean.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if (dmy) {
    const p1 = Number(dmy[1]);
    const p2 = Number(dmy[2]);
    const year = Number(dmy[3]);

    if (p1 > 12 && p2 <= 12) {
      return isValidCalendarDate(year, p2, p1) ? { year, month: p2, day: p1 } : null;
    }
    if (p2 > 12 && p1 <= 12) {
      return isValidCalendarDate(year, p1, p2) ? { year, month: p1, day: p2 } : null;
    }
    // Default to DD-MM-YYYY (standard Indian convention)
    return isValidCalendarDate(year, p2, p1) ? { year, month: p2, day: p1 } : null;
  }

  // 4. Fallback to standard JavaScript Date constructor evaluated in Asia/Kolkata (IST)
  const fallback = new Date(clean);
  if (!isNaN(fallback.getTime())) {
    const istParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(fallback);
    const getPart = (type: string) =>
      parseInt(istParts.find((p) => p.type === type)?.value || '0', 10);
    const year = getPart('year');
    const month = getPart('month');
    const day = getPart('day');
    if (isValidCalendarDate(year, month, day)) {
      return { year, month, day };
    }
  }

  return null;
}

// Default shift windows when timing is omitted or unparseable
const DEFAULT_SHIFT_TIMINGS: Record<number, { start: { hour: number; minute: number }; end: { hour: number; minute: number } }> = {
  1: { start: { hour: 9, minute: 30 }, end: { hour: 11, minute: 0 } },
  2: { start: { hour: 11, minute: 40 }, end: { hour: 13, minute: 10 } },
  3: { start: { hour: 13, minute: 50 }, end: { hour: 15, minute: 20 } },
  4: { start: { hour: 15, minute: 40 }, end: { hour: 17, minute: 10 } },
};

// Parses individual time tokens like "9:30 AM", "09.30 AM", "11:00 PM", "13:30"
function parseSingleTime(str: string): { hour: number; minute: number; rawMeridian: string | null } | null {
  if (!str) return null;
  const match = str.match(/(\d{1,2})(?:[:.](\d{2}))?(?::\d{2})?\s*([ap]\.?m\.?)?/i);
  if (!match) return null;

  let hour = parseInt(match[1], 10);
  const minute = match[2] ? parseInt(match[2], 10) : 0;
  const rawMeridian = match[3] ? match[3].replace(/\./g, '').toUpperCase() : null;

  if (rawMeridian === 'PM' && hour < 12) {
    hour += 12;
  } else if (rawMeridian === 'AM' && hour === 12) {
    hour = 0;
  }

  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute, rawMeridian };
}

// Parses shift timing strings like "9:30 AM - 11:00 AM", "09.30 AM to 11.00 AM"
function parseShiftTiming(
  timingStr: string | null | undefined,
  shiftStr?: string | null
): {
  start: { hour: number; minute: number };
  end: { hour: number; minute: number };
} | null {
  const shiftNum = parseShiftNumber(shiftStr);
  const fallback = DEFAULT_SHIFT_TIMINGS[shiftNum] || null;

  if (!timingStr || typeof timingStr !== 'string') return fallback;
  const clean = timingStr.trim();
  if (!clean) return fallback;

  // Split by '-', '–', '—', or 'to'
  const parts = clean.split(/\s*(?:[-–—]|\bto\b)\s*/i);
  if (parts.length < 2) return fallback;

  const start = parseSingleTime(parts[0]);
  const end = parseSingleTime(parts[1]);

  if (!start || !end) return fallback;

  if (!start.rawMeridian && end.rawMeridian) {
    if (end.rawMeridian === 'AM') {
      start.rawMeridian = 'AM';
      if (start.hour === 12) start.hour = 0;
    } else if (end.rawMeridian === 'PM') {
      if (start.hour >= 7 && start.hour <= 11) {
        start.rawMeridian = 'AM';
      } else {
        start.rawMeridian = 'PM';
        if (start.hour < 12) start.hour += 12;
      }
    }
  }

  // Detect and fix Excel 12-hour AM/PM typo (e.g. 09:30 AM - 11:00 PM for Shift 1)
  const rawDuration = (end.hour + end.minute / 60) - (start.hour + start.minute / 60);
  if (end.hour >= 12 && rawDuration > 4.5) {
    const correctedEndHour = end.hour - 12;
    const correctedDuration = (correctedEndHour + end.minute / 60) - (start.hour + start.minute / 60);
    if (correctedDuration >= 0.75 && correctedDuration <= 4) {
      end.hour = correctedEndHour;
    }
  }

  return {
    start: { hour: start.hour, minute: start.minute },
    end: { hour: end.hour, minute: end.minute }
  };
}

// Resolves exact start and end Date objects in Asia/Kolkata (IST = UTC+05:30)
function getExamTimingWindow(
  examDateStr: string | null | undefined,
  timingStr: string | null | undefined,
  shiftStr?: string | null
): { startTime: Date; endTime: Date; hasValidTiming: boolean } | null {
  const dateParts = parseExamDateParts(examDateStr);
  if (!dateParts) return null;

  const parsedTiming = parseShiftTiming(timingStr, shiftStr);
  const pad = (n: number) => String(n).padStart(2, '0');
  const y = String(dateParts.year).padStart(4, '0');
  const m = pad(dateParts.month);
  const d = pad(dateParts.day);

  let startH = 0;
  let startM = 0;
  let endH = 23;
  let endM = 59;

  if (parsedTiming) {
    startH = parsedTiming.start.hour;
    startM = parsedTiming.start.minute;
    endH = parsedTiming.end.hour;
    endM = parsedTiming.end.minute;
  }

  // Exact ISO 8601 string with Asia/Kolkata (+05:30) offset
  const startTime = new Date(`${y}-${m}-${d}T${pad(startH)}:${pad(startM)}:00+05:30`);
  const endTime = new Date(`${y}-${m}-${d}T${pad(endH)}:${pad(endM)}:00+05:30`);

  return { startTime, endTime, hasValidTiming: !!parsedTiming };
}

// Parses shift strings to numbers for secondary ordering (Shift 1, 2, 3, 4)
function parseShiftNumber(shiftStr: string | null | undefined): number {
  if (!shiftStr || typeof shiftStr !== 'string') return 999;
  const clean = shiftStr.trim().toLowerCase();

  const digitMatch = clean.match(/\d+/);
  if (digitMatch) {
    return parseInt(digitMatch[0], 10);
  }

  // Match longer Roman numerals first with word boundaries so 'shift ii/iii/iv' never match 'shift i'
  if (/\bshift\s+iv\b/.test(clean) || clean === 'iv') return 4;
  if (/\bshift\s+iii\b/.test(clean) || clean.includes('evening') || clean === 'iii') return 3;
  if (/\bshift\s+ii\b/.test(clean) || clean.includes('afternoon') || clean === 'ii') return 2;
  if (/\bshift\s+i\b/.test(clean) || clean.includes('morning') || clean === 'i') return 1;

  return 999;
}

const INVALID_COURSE_CODE_WORDS = new Set([
  'EXAM', 'EXAMS', 'EXAMINATION', 'DEBR', 'DEBARRED', 'MIDTERM', 'ENDTERM',
  'PRACTICAL', 'THEORY', 'SEC', 'SECTION', 'SEM', 'SEMESTER', 'BATCH',
  'YEAR', 'REGULAR', 'BACKLOG', 'REAPPEAR', 'SPECIAL', 'LAB'
]);

function cleanCourseCodeBleed(code: string): string {
  if (!code) return code;
  const bleedMatch = code.match(/^(?:I{2,3}|IV|VI{1,3})([A-Z]\d[A-Z0-9_-]+)$/i);
  if (bleedMatch) {
    return bleedMatch[1];
  }
  return code;
}

function isCourseCodeToken(token: string): boolean {
  if (!token) return false;
  const clean = token.trim();
  if (clean.length < 4 || clean.length > 15) return false;
  if (INVALID_COURSE_CODE_WORDS.has(clean.toUpperCase())) return false;
  if (!/[0-9]/.test(clean) || !/[A-Za-z]/.test(clean)) return false;
  if (/^\d{4}[-–/]\d{2,4}$/.test(clean)) return false;
  if (/^(?:SEC|SECTION|SEM|SEMESTER|BATCH|ROOM|YEAR|PART|GROUP|GRP|SLOT|SHIFT)[-_]?[A-Z0-9]+$/i.test(clean)) {
    return false;
  }
  return true;
}

function extractCourseCode(examName?: string | null): string | undefined {
  if (!examName || typeof examName !== 'string') return undefined;
  const raw = examName.trim();
  if (!raw) return undefined;

  if (raw.includes('&') && !raw.includes('|')) {
    const parts = raw.split('&').map((p) => p.trim());
    if (parts.length === 2 && isCourseCodeToken(parts[0]) && isCourseCodeToken(parts[1])) {
      return `${cleanCourseCodeBleed(parts[0])} & ${cleanCourseCodeBleed(parts[1])}`;
    }
  }

  if (raw.includes('|')) {
    const segments = raw.split('|').map((s) => s.trim()).filter(Boolean);
    for (let i = segments.length - 1; i >= 0; i--) {
      const seg = segments[i];
      if (isCourseCodeToken(seg)) {
        return cleanCourseCodeBleed(seg);
      }
      const tokens = seg.split(/\s+/).filter(Boolean);
      const lastToken = tokens[tokens.length - 1];
      if (lastToken && isCourseCodeToken(lastToken)) {
        return cleanCourseCodeBleed(lastToken);
      }
    }
  }

  if (isCourseCodeToken(raw)) {
    return cleanCourseCodeBleed(raw);
  }

  const tokens = raw.split(/\s+/).filter(Boolean);
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];
    if (isCourseCodeToken(token)) {
      return cleanCourseCodeBleed(token);
    }
  }

  if (!raw.includes('|') && !/\s/.test(raw) && !INVALID_COURSE_CODE_WORDS.has(raw.toUpperCase())) {
    return cleanCourseCodeBleed(raw);
  }

  return undefined;
}

/**
 * Deduplicates exam records while preserving legitimate multiple exams
 * across different dates, shifts, subjects, rooms, and seats for the same student.
 * Seamlessly handles case-insensitive admission numbers (e.g. SCSE, SCAT, SMAS, GSOB),
 * canonical shift representations (e.g. "Shift 2" vs "2"), date formats, and subject codes.
 */
function deduplicateExamRecords<T extends Record<string, any>>(records: T[]): T[] {
  if (!Array.isArray(records) || records.length <= 1) return records || [];

  const seenIds = new Set<string>();
  const seenExact = new Set<string>();
  const seenSubjectExam = new Set<string>();
  const seenSeatExam = new Set<string>();
  const uniqueRecords: T[] = [];

  const normalizeClean = (val: unknown): string => {
    if (val == null) return '';
    return String(val).trim().toLowerCase().replace(/\s+/g, ' ');
  };

  const canonicalAlphaNum = (val: unknown): string => {
    if (val == null) return '';
    return String(val).trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  };

  const getCanonicalDate = (val: unknown): string => {
    if (!val) return '';
    const parts = parseExamDateParts(String(val));
    if (parts) {
      const pad = (n: number) => String(n).padStart(2, '0');
      return `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`;
    }
    return normalizeClean(val);
  };

  const getCanonicalShift = (shiftVal: unknown, timingVal?: unknown): { shiftNum: number; key: string } => {
    const shiftStr = shiftVal != null ? String(shiftVal) : '';
    const num = parseShiftNumber(shiftStr);
    if (num !== 999) {
      return { shiftNum: num, key: `shift-${num}` };
    }
    // Attempt timing inference if shift label didn't have an explicit number
    if (timingVal != null) {
      const parsed = parseShiftTiming(String(timingVal), shiftStr);
      if (parsed) {
        for (const [sNumStr, defaultWindow] of Object.entries(DEFAULT_SHIFT_TIMINGS)) {
          const sNum = Number(sNumStr);
          if (
            Math.abs(defaultWindow.start.hour * 60 + defaultWindow.start.minute - (parsed.start.hour * 60 + parsed.start.minute)) <= 15 &&
            Math.abs(defaultWindow.end.hour * 60 + defaultWindow.end.minute - (parsed.end.hour * 60 + parsed.end.minute)) <= 15
          ) {
            return { shiftNum: sNum, key: `shift-${sNum}` };
          }
        }
      }
    }
    return { shiftNum: 999, key: normalizeClean(shiftVal) || 'shift-unknown' };
  };

  for (const rawRecord of records) {
    if (!rawRecord) continue;

    // Standardize shift field if numeric (e.g. '2' -> 'Shift 2')
    const shiftInfo = getCanonicalShift(rawRecord.shift, rawRecord.shift_timing);
    const standardShift = shiftInfo.shiftNum !== 999 ? `Shift ${shiftInfo.shiftNum}` : (rawRecord.shift || '');
    const record: T = {
      ...rawRecord,
      shift: standardShift || rawRecord.shift
    };

    const recordId = record.id != null && String(record.id).trim() !== '' ? String(record.id).trim() : null;
    if (recordId && seenIds.has(recordId)) {
      continue;
    }

    const cAdmission = canonicalAlphaNum(record.admission_number);
    const cDate = getCanonicalDate(record.exam_date);
    const cShiftKey = shiftInfo.key;
    const cSubject = canonicalAlphaNum(record.subject_code);
    const cRoom = canonicalAlphaNum(record.room_number);
    const cSeat = canonicalAlphaNum(record.seat_number);

    // 1. Exact canonical identity
    const exactKey = `${cAdmission}|${cDate}|${cShiftKey}|${cSubject}|${cRoom}|${cSeat}`;
    if (seenExact.has(exactKey)) {
      continue;
    }

    // 2. Same course subject on the same date for the student
    // A student cannot have multiple exams for the exact same subject course on the same day.
    const subjectExamKey = cSubject ? `${cAdmission}|${cDate}|${cSubject}` : null;
    if (subjectExamKey && seenSubjectExam.has(subjectExamKey)) {
      continue;
    }

    // 3. Same seat allocation on the same date and shift (skip placeholder 'TBA' room/seat values)
    const hasConcreteRoomAndSeat =
      Boolean(cRoom) && Boolean(cSeat) && cRoom !== 'tba' && cSeat !== 'tba';
    const seatExamKey = hasConcreteRoomAndSeat
      ? `${cAdmission}|${cDate}|${cShiftKey}|${cRoom}|${cSeat}`
      : null;
    if (seatExamKey && seenSeatExam.has(seatExamKey)) {
      continue;
    }

    seenExact.add(exactKey);
    if (recordId) seenIds.add(recordId);
    if (subjectExamKey) seenSubjectExam.add(subjectExamKey);
    if (seatExamKey) seenSeatExam.add(seatExamKey);

    uniqueRecords.push(record);
  }

  return uniqueRecords;
}

// Dynamic Sorting Algorithm (IST Timezone Aware)
function sortExamsByDateTimeIST(rawRecords: any[]): any[] {
  if (!rawRecords || rawRecords.length === 0) return [];
  const records = deduplicateExamRecords(rawRecords);
  if (records.length === 0) return [];

  const now = new Date(); // Current epoch milliseconds

  interface EnrichedExam {
    record: any;
    startTime: Date;
    endTime: Date;
    isUpcoming: boolean;
  }

  const upcoming: EnrichedExam[] = [];
  const completed: EnrichedExam[] = [];

  for (const record of records) {
    const window = getExamTimingWindow(record.exam_date, record.shift_timing, record.shift);

    if (!window) {
      upcoming.push({
        record,
        startTime: new Date(8640000000000000),
        endTime: new Date(8640000000000000),
        isUpcoming: true
      });
      continue;
    }

    const isUpcoming = now.getTime() <= window.endTime.getTime();

    const item: EnrichedExam = {
      record,
      startTime: window.startTime,
      endTime: window.endTime,
      isUpcoming
    };

    if (isUpcoming) {
      upcoming.push(item);
    } else {
      completed.push(item);
    }
  }

  // Sort upcoming exams: earliest start time first (ascending)
  upcoming.sort((a, b) => {
    const diff = a.startTime.getTime() - b.startTime.getTime();
    if (diff !== 0) return diff;

    const shiftA = parseShiftNumber(a.record.shift);
    const shiftB = parseShiftNumber(b.record.shift);
    if (shiftA !== shiftB) return shiftA - shiftB;

    return (a.record.subject_code || '').localeCompare(b.record.subject_code || '');
  });

  // Sort completed exams: most recently completed first (descending end time)
  completed.sort((a, b) => {
    const diff = b.endTime.getTime() - a.endTime.getTime();
    if (diff !== 0) return diff;

    const shiftA = parseShiftNumber(a.record.shift);
    const shiftB = parseShiftNumber(b.record.shift);
    if (shiftA !== shiftB) return shiftA - shiftB;

    return (a.record.subject_code || '').localeCompare(b.record.subject_code || '');
  });

  return [
    ...upcoming.map((u) => ({ ...u.record, is_upcoming: true })),
    ...completed.map((c) => ({ ...c.record, is_upcoming: false })),
  ];
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      status: 200,
      headers: corsHeaders,
    });
  }

  // Validate HTTP method
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed. Please use POST.' }),
      {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON request payload.' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const rawAdmission = body?.admission_number;
    const rawName = body?.student_name;

    // Accidental leading and trailing spaces trimmed and normalized to uppercase; string preserved including leading zeros
    const normalizedAdmission = typeof rawAdmission === 'string'
      ? rawAdmission.trim().toUpperCase()
      : (rawAdmission != null ? String(rawAdmission).trim().toUpperCase() : '');
    const normalizedName = typeof rawName === 'string' ? normalizeWhitespace(rawName) : '';

    if (!normalizedAdmission) {
      return new Response(
        JSON.stringify({
          error: 'Admission number is required.',
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Server-side credentials (uses official Supabase project URL & server environment variables)
    const supabaseUrl =
      Deno.env.get('SUPABASE_URL') ||
      Deno.env.get('VITE_SUPABASE_URL') ||
      '';
    const supabaseServiceKey =
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ||
      Deno.env.get('SUPABASE_ANON_KEY') ||
      Deno.env.get('VITE_SUPABASE_ANON_KEY') ||
      '';

    if (!supabaseUrl || !supabaseServiceKey) {
      return new Response(
        JSON.stringify({
          error: 'Supabase server configuration is missing on the Edge Function.',
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Safe parameterized database query matching normalized admission_number case-insensitively with 6s timeout
    const escapedAdmission = normalizedAdmission.replace(/[\\%_]/g, '\\$&');
    const abortCtrl = new AbortController();
    const queryTimeout = setTimeout(() => abortCtrl.abort(), 6000);

    let queryRes: any;
    try {
      queryRes = await supabase
        .from('exam_seating')
        .select('id, admission_number, student_name, exam_name, exam_date, exam_time, room_no, seat_no')
        .ilike('admission_number', escapedAdmission)
        .abortSignal(abortCtrl.signal);
    } catch (queryErr: any) {
      clearTimeout(queryTimeout);
      const isTimeout = queryErr?.name === 'AbortError' || abortCtrl.signal.aborted;
      return new Response(
        JSON.stringify({
          error: isTimeout
            ? 'Connection to the examination database timed out (Cloudflare Error 522). If your Supabase database is paused, please resume it in your Supabase dashboard.'
            : (queryErr?.message || 'Database connection error.'),
        }),
        {
          status: isTimeout ? 504 : 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    } finally {
      clearTimeout(queryTimeout);
    }

    const { data, error } = queryRes || {};

    if (error) {
      const is522orTimeout =
        error.message?.includes('522') ||
        error.message?.includes('timeout') ||
        error.code === '57014';
      return new Response(
        JSON.stringify({
          error: is522orTimeout
            ? 'Connection to the examination database timed out (Cloudflare Error 522). If your Supabase database is paused, please resume it in your Supabase dashboard.'
            : 'Database query error occurred while searching for seating records.',
        }),
        {
          status: is522orTimeout ? 504 : 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (!data || data.length === 0) {
      return new Response(
        JSON.stringify({
          records: [],
          message: "No matching record found. Please check your admission number.",
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Normalize database record columns to standard format
    const normalizedData = data.map((raw: any) => {
      const room = (raw.room_no || raw.room_number || 'TBA').toString().trim();
      const seat = (raw.seat_no || raw.seat_number || 'TBA').toString().trim();
      const examName = (raw.exam_name || raw.subject_code || '').toString().trim();
      const examTime = (raw.exam_time || raw.shift_timing || '').toString().trim();
      const examDate = (raw.exam_date || '').toString().trim();
      let shift = (raw.shift || '').toString().trim();

      if (!shift && examTime) {
        const timing = parseShiftTiming(examTime, null);
        if (timing) {
          const startMin = timing.start.hour * 60 + timing.start.minute;
          if (startMin <= 10 * 60) shift = 'Shift 1';
          else if (startMin <= 12 * 60 + 30) shift = 'Shift 2';
          else if (startMin <= 14 * 60 + 30) shift = 'Shift 3';
          else shift = 'Shift 4';
        }
      }

      return {
        id: raw.id,
        admission_number: (raw.admission_number || '').toString().trim(),
        student_name: (raw.student_name || '').toString().trim(),
        subject_code: extractCourseCode(examName) || undefined,
        room_number: room,
        seat_number: seat,
        exam_date: examDate,
        shift: shift || 'Shift 1',
        shift_timing: examTime,
      };
    });

    // Filter matching records by exact match on normalized uppercase admission number.
    // If student_name was optionally supplied (backward compatibility), check it too.
    const matchingRecords = normalizedData.filter((record: any) => {
      const recordAdmission = (typeof record?.admission_number === 'string'
        ? record.admission_number
        : String(record?.admission_number || '')).trim().toUpperCase();
      const admissionMatches = recordAdmission === normalizedAdmission;

      if (normalizedName) {
        return admissionMatches && isNameMatch(normalizedName, record?.student_name || '');
      }

      return admissionMatches;
    });

    if (matchingRecords.length === 0) {
      return new Response(
        JSON.stringify({
          records: [],
          message: "No matching record found. Please check your admission number.",
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Deduplicate and dynamically sort records by exact date & shift timing in Asia/Kolkata (IST)
    const sortedRecords = sortExamsByDateTimeIST(matchingRecords);

    return new Response(
      JSON.stringify({
        records: sortedRecords,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        error: err?.message || 'An unexpected error occurred.',
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
