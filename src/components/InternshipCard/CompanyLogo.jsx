import { useState } from 'react';

// Deterministic color palette from company name hash
const FALLBACK_COLORS = [
  ['#006fa0', '#ffffff'],  // brand blue
  ['#7b2d8b', '#ffffff'],  // purple
  ['#00b16a', '#ffffff'],  // green
  ['#e63946', '#ffffff'],  // red
  ['#f4a261', '#1a1a2e'],  // orange
  ['#2d6a4f', '#ffffff'],  // dark green
  ['#1d3557', '#ffffff'],  // navy
  ['#e76f51', '#ffffff'],  // coral
];

function hashName(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = (h * 31 + name.charCodeAt(i)) & 0xffffffff;
  }
  return Math.abs(h) % FALLBACK_COLORS.length;
}

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Company logo with a deterministic initials fallback.
 * The fallback background colour is derived from the company name hash.
 */
export default function CompanyLogo({ src, companyName, size = 56 }) {
  const [failed, setFailed] = useState(false);

  const idx = hashName(companyName);
  const [bg, fg] = FALLBACK_COLORS[idx];
  const initials = getInitials(companyName);

  if (!src || failed) {
    return (
      <div
        style={{
          width: size,
          height: size,
          backgroundColor: bg,
          color: fg,
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: size * 0.3,
          letterSpacing: '0.05em',
          flexShrink: 0,
          userSelect: 'none',
        }}
        aria-label={companyName}
        role="img"
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        overflow: 'hidden',
        flexShrink: 0,
        border: '1px solid #f0f0f0',
        background: '#fafafa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <img
        src={src}
        alt={`${companyName} logo`}
        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }}
        onError={() => setFailed(true)}
        loading="lazy"
      />
    </div>
  );
}
