import { useState } from 'react';
import { motion } from 'framer-motion';
import CompanyLogo from './CompanyLogo.jsx';
import { useBookmarks } from '../../hooks/useBookmarks.js';
import { formatApplyBy, formatStartDate, isNewPosting } from '../../utils/formatDate.js';
import { isHighStipend } from '../../utils/formatStipend.js';

function InfoRow({ icon, children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 text-sm text-gray-600 min-w-0 ${className}`}>
      <span className="text-gray-400 shrink-0 mt-px">{icon}</span>
      <span className="truncate">{children}</span>
    </div>
  );
}

const IconLocation = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const IconClock = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconMoney = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconCalendar = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export default function InternshipCard({ internship, index = 0 }) {
  const {
    id,
    title,
    companyName,
    companyLogo,
    locations,
    duration,
    stipend,
    stipendValue,
    startDate,
    applyBy,
    isActivelyHiring,
    perks,
    labels,
    isWorkFromHome,
    isPPO,
    partTime,
    isInternational,
    url,
    postedDaysAgo,
    applicants,
  } = internship;

  const { isBookmarked, toggle } = useBookmarks();
  const bookmarked = isBookmarked(id);

  const locationDisplay = isWorkFromHome
    ? 'Work from Home'
    : locations
      .filter((l) => !l.toLowerCase().includes('work from home'))
      .slice(0, 2)
      .join(', ') || 'Multiple Locations';

  const { text: applyByText, isUrgent } = formatApplyBy(applyBy);
  const isNew = isNewPosting(postedDaysAgo);
  const highStipend = isHighStipend(stipendValue);

  const allPerks = [
    ...(isWorkFromHome ? [{ text: '🏠 Work from Home' }] : []),
    ...(isPPO ? [{ text: '⭐ PPO' }] : []),
    ...(partTime ? [{ text: '⏰ Part Time' }] : []),
    ...(isInternational ? [{ text: '🌍 International' }] : []),
    ...(perks || []).slice(0, 2).map((p) => ({
      text: typeof p === 'string' ? p : p?.name || p?.value || '',
    })),
    ...(labels || []).slice(0, 2).map((l) => ({
      text: typeof l === 'string' ? l : l?.value || l?.text || '',
    })),
  ].filter((p) => p.text);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.48) }}
      className="card group focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 outline-none"
      role="article"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* ── Row 1: Logo | Badges | Bookmark ── */}
      <div className="flex items-start gap-3">
        <CompanyLogo src={companyLogo} companyName={companyName} size={52} />

        <div className="flex-1 min-w-0">
          {/* Badges row */}
          <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
            {isActivelyHiring && (
              <span className="badge-actively-hiring">
                <span className="w-1.5 h-1.5 rounded-full bg-[#07794C] animate-pulse shrink-0" />
                Actively Hiring
              </span>
            )}
            {isNew && (
              <span className="badge-new">
                New
              </span>
            )}
          </div>

          {/* Title */}
          <h2
            className="font-bold text-[15px] leading-snug text-[#006BFF] group-hover:underline cursor-pointer line-clamp-1"
            onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
          >
            {title}
          </h2>
          {/* Company */}
          <p className="text-[13px] text-gray-500 mt-0.5 line-clamp-1">{companyName}</p>
        </div>

        {/* Bookmark button */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); toggle(id); }}
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark this internship'}
          aria-pressed={bookmarked}
          className="shrink-0 p-1.5 rounded-lg hover:bg-rose-50 transition-colors mt-0.5 cursor-pointer"
        >
          {bookmarked ? (
            <svg className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-400 group-hover:text-rose-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          )}
        </button>
      </div>
      {/* ── Row 2: Meta grid ── */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
        <InfoRow icon={<IconLocation />}>{locationDisplay}</InfoRow>
        <InfoRow icon={<IconClock />}>{duration || '—'}</InfoRow>
        <InfoRow icon={<IconMoney />}>
          <span className={highStipend ? 'stipend-high' : ''}>
            {stipend || 'Unpaid'}
          </span>
        </InfoRow>
        <InfoRow icon={<IconCalendar />}>
          Start: {formatStartDate(startDate)}
        </InfoRow>
      </div>

      {/* ── Perks ── */}
      {allPerks.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {allPerks.map((p, i) => (
            <span key={i} className="perk-pill">
              {p.text}
            </span>
          ))}
        </div>
      )}

      {/* ── Divider ── */}
      <div className="my-3.5 border-t border-[#E0E0E0]" />

      {/* ── Row 3: Footer ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
          {applicants > 0 && (
            <span>
              <span className="font-medium text-gray-600">{applicants}+</span> applicants
            </span>
          )}
          {applyByText && (
            <span className={isUrgent ? 'apply-by-urgent' : ''}>
              {applyByText}
            </span>
          )}
          {postedDaysAgo && (
            <span>{postedDaysAgo}</span>
          )}
        </div>

        <button
          onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
          className="apply-btn text-xs px-3 py-1.5 flex items-center gap-1"
        >
          Apply now
          <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </motion.article>
  );
}
