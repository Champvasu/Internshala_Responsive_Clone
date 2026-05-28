/**
 * Normalizes the raw /hiring/search API response into a flat, consistent array.
 *
 * Confirmed response shape (from live API inspection):
 * {
 *   internships_meta: { [id]: { ...internship object } },   ← keyed by ID
 *   internship_ids:   [id, id, ...]                         ← top-level ordering array
 * }
 *
 * Logo URLs: company_logo is a bare filename like "6385f8a1c006b1669724321.png"
 *   → full URL: https://internshala-uploads.internshala.com/logo/<filename>
 */

const LOGO_BASE = 'https://internshala-uploads.internshala.com/logo/';

export function normalizeInternships(apiResponse) {
  if (import.meta.env.DEV) {
    console.log('[normalizeInternships] top-level keys:', Object.keys(apiResponse || {}));
  }

  // ── Pattern: /hiring/search response ──────────────────────────────────────
  // { internships_meta: { [id]: {...} }, internship_ids: [...] }
  if (apiResponse?.internship_ids && apiResponse?.internships_meta) {
    const ids = apiResponse.internship_ids;
    const map  = apiResponse.internships_meta;
    const list = ids.map((id) => normalizeOne(map[id])).filter(Boolean);

    if (import.meta.env.DEV) {
      console.log(`[normalizeInternships] /hiring/search → ${list.length} internships`);
      if (list.length > 0) console.log('[normalizeInternships] sample:', list[0]);
    }
    return list;
  }

  // ── Fallback A: { internship_list: [...] } ────────────────────────────────
  if (apiResponse?.internship_list && Array.isArray(apiResponse.internship_list)) {
    return apiResponse.internship_list.map(normalizeOne).filter(Boolean);
  }

  // ── Fallback B: { internships: {[id]:...}, internships_meta: { internship_ids: [...] } }
  if (apiResponse?.internships && apiResponse?.internships_meta?.internship_ids) {
    const ids = apiResponse.internships_meta.internship_ids;
    return ids.map((id) => normalizeOne(apiResponse.internships[id])).filter(Boolean);
  }

  // ── Fallback C: bare array ─────────────────────────────────────────────────
  if (Array.isArray(apiResponse)) {
    return apiResponse.map(normalizeOne).filter(Boolean);
  }

  console.warn('[normalizeInternships] Unrecognized API shape. Raw:', apiResponse);
  return [];
}

function normalizeOne(raw) {
  if (!raw) return null;

  // ── Logo ──
  // /hiring/search returns a bare filename; construct the CDN URL
  const logoFilename = raw.company_logo ?? '';
  const companyLogo  = logoFilename
    ? logoFilename.startsWith('http')
      ? logoFilename
      : `${LOGO_BASE}${logoFilename}`
    : null;

  // ── Locations ──
  const locationNames = raw.location_names ?? [];
  const isWFH =
    raw.work_from_home === true ||
    raw.type === 'virtual' ||
    locationNames.some(
      (l) => typeof l === 'string' && l.toLowerCase().includes('work from home')
    );

  // ── Applicants ──
  // /hiring/search puts applicant count inside application_status_message.message
  // e.g. "2 applicants" or "50+ applicants"
  let applicants = raw.no_of_applicants ?? 0;
  if (!applicants && raw.application_status_message?.message) {
    const m = raw.application_status_message.message;
    const parsed = parseInt(m.replace(/[^\d]/g, ''), 10);
    if (!isNaN(parsed)) applicants = parsed;
  }

  // ── Apply-by ──
  // /hiring/search has both:
  //   application_deadline: "24 Jan' 24"   (machine-parseable)
  //   expiring_in:          "Apply by 24 Jan"  (display string)
  const applyBy =
    raw.apply_by ??
    raw.application_deadline ??
    '';

  // ── PPO ──
  const isPPO =
    raw.is_ppo === true ||
    raw.ppo === true ||
    (raw.labels_app_dt ?? []).some((l) => l?.includes?.('PPO'));

  // ── Actively Hiring ──
  // This field doesn't exist on /hiring/search; treat as false
  const isActivelyHiring = raw.is_actively_hiring === true;

  // ── Labels ──
  // /hiring/search nests labels as [{ label_value: [...], labels_app_in_card: [...] }]
  // Flatten to a simple string array using labels_app_in_card
  const labels = Array.isArray(raw.labels)
    ? raw.labels.flatMap((l) => l?.labels_app_in_card ?? l?.label_value ?? [])
    : raw.labels_app_dt ?? [];

  // ── URL ──
  // /hiring/search gives a partial slug in `url`, not a full path
  const url = raw.url
    ? raw.url.startsWith('http')
      ? raw.url
      : `https://internshala.com/internship/detail/${raw.url}`
    : `https://internshala.com/internship/detail/${raw.id}`;

  return {
    id:               raw.id ?? raw.internship_id,
    title:            raw.title ?? raw.profile_name ?? 'Internship',
    companyName:      raw.company_name ?? raw.company?.name ?? 'Company',
    companyLogo,
    locations:        locationNames,
    duration:         raw.duration ?? '',
    stipend:          raw.stipend?.salary ?? raw.stipend_string ?? 'Unpaid',
    stipendValue:     raw.stipend?.salaryValue1 ?? raw.stipend?.salary_value ?? 0,
    startDate:        raw.start_date ?? '',
    applyBy,
    profileName:      raw.profile_name ?? raw.title ?? '',
    isActivelyHiring,
    perks:            Array.isArray(raw.perks) ? raw.perks : [],
    labels,
    applicants,
    postedDaysAgo:    raw.posted_by_label ?? raw.posted_on ?? '',
    isWorkFromHome:   isWFH,
    isPPO,
    partTime:         raw.part_time === true,
    isInternational:  raw.is_international_job === true,
    url,
  };
}
