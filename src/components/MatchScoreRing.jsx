import { motion } from 'framer-motion';

/**
 * Circular match score indicator with SVG ring
 */
export default function MatchScoreRing({ score, size = 48 }) {
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 85) return { stroke: '#10b981', bg: '#ecfdf5', text: '#047857' };
    if (s >= 70) return { stroke: '#f59e0b', bg: '#fffbeb', text: '#b45309' };
    return { stroke: '#ef4444', bg: '#fef2f2', text: '#b91c1c' };
  };

  const colors = getColor(score);

  return (
    <div className="match-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill={colors.bg}
          stroke="#e5e7eb"
          strokeWidth="3"
        />
        {/* Score ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        />
      </svg>
      <span className="match-ring-text" style={{ color: colors.text, fontSize: size * 0.25 }}>
        {score}%
      </span>
    </div>
  );
}
