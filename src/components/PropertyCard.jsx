import { motion } from 'framer-motion';
import { MapPin, Maximize2, Train, GraduationCap, Sun, Shield } from 'lucide-react';
import MatchScoreRing from './MatchScoreRing';

export default function PropertyCard({ property, index, onClick }) {
  const { title, sector, bhk, area, priceFormatted, metro_distance, school_distance,
    sunlight_score, amenities, thumbnail, tags, matchScore, matchReasons, builder } = property;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={onClick}
      className="property-card bg-white rounded-2xl overflow-hidden cursor-pointer border border-gray-100 shadow-sm hover:shadow-xl group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="property-image w-full h-full object-cover"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="premium-badge px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-gray-800 backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>

        {/* Match Score */}
        {matchScore !== undefined && (
          <div className="absolute top-3 right-3">
            <MatchScoreRing score={matchScore} size={52} />
          </div>
        )}

        {/* Price badge */}
        <div className="absolute bottom-3 left-3">
          <span className="px-4 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm text-gray-900 font-bold text-lg shadow-sm">
            {priceFormatted}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base truncate group-hover:text-emerald-700 transition-colors">
              {title}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
              <MapPin size={13} className="text-emerald-500 flex-shrink-0" />
              <span className="truncate">{sector}, Gurgaon</span>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <Maximize2 size={12} />
            <span>{bhk} BHK · {area} sqft</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sun size={12} className="text-amber-500" />
            <span>{sunlight_score}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Train size={12} />
            <span>{metro_distance}km</span>
          </div>
        </div>

        {/* Match Reasons */}
        {matchReasons && matchReasons.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-1.5">
              {matchReasons.slice(0, 3).map((reason, i) => (
                <span
                  key={i}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
                    reason.positive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-600'
                  }`}
                >
                  <span>{reason.icon}</span>
                  <span>{reason.text}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Builder */}
        <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
          <Shield size={11} />
          <span>by {builder}</span>
        </div>
      </div>
    </motion.article>
  );
}
