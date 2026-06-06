import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Maximize2, Train, GraduationCap, Sun, Shield, Car, Calendar, Building2, Sparkles, ChevronRight } from 'lucide-react';
import { generatePropertySummary } from '../services/openrouter';
import MatchScoreRing from './MatchScoreRing';

export default function PropertyModal({ property, query, filters, onClose }) {
  const [summary, setSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [summaryError, setSummaryError] = useState(null);

  useEffect(() => {
    if (!property) return;
    let cancelled = false;

    async function fetchSummary() {
      setLoadingSummary(true);
      setSummaryError(null);
      try {
        const result = await generatePropertySummary(property, query, filters);
        if (!cancelled) setSummary(result);
      } catch (err) {
        if (!cancelled) setSummaryError(err.message);
      } finally {
        if (!cancelled) setLoadingSummary(false);
      }
    }

    fetchSummary();
    return () => { cancelled = true; };
  }, [property, query, filters]);

  if (!property) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-backdrop"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ type: 'spring', duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Hero Image */}
          <div className="relative h-64 sm:h-72">
            <img
              src={property.thumbnail}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              <X size={18} className="text-gray-700" />
            </button>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex gap-2 mb-2">
                    {property.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-gray-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{property.title}</h2>
                  <div className="flex items-center gap-1.5 text-white/80 text-sm mt-1">
                    <MapPin size={14} />
                    <span>{property.sector}, {property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{property.priceFormatted}</div>
                  {property.matchScore !== undefined && (
                    <div className="mt-1">
                      <MatchScoreRing score={property.matchScore} size={48} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* AI Summary */}
            <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-50/50 border border-emerald-100">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-800">AI Personalized Summary</span>
              </div>
              {loadingSummary ? (
                <div className="space-y-2">
                  <div className="h-4 w-full rounded animate-shimmer" />
                  <div className="h-4 w-4/5 rounded animate-shimmer" />
                  <div className="h-4 w-3/5 rounded animate-shimmer" />
                </div>
              ) : summaryError ? (
                <p className="text-sm text-red-600">Could not generate summary. Please try again.</p>
              ) : (
                <p className="text-sm text-gray-700 leading-relaxed">{summary}</p>
              )}
            </div>

            {/* Match Reasons */}
            {property.matchReasons && property.matchReasons.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">Match Analysis</h4>
                <div className="space-y-2">
                  {property.matchReasons.map((reason, i) => (
                    <div key={i} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl ${
                      reason.positive ? 'bg-emerald-50' : 'bg-red-50'
                    }`}>
                      <span className="text-lg">{reason.icon}</span>
                      <span className={`text-sm font-medium ${
                        reason.positive ? 'text-emerald-700' : 'text-red-600'
                      }`}>{reason.text}</span>
                      {reason.positive && (
                        <span className="ml-auto text-emerald-500">✓</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Property Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {[
                { icon: Maximize2, label: 'Area', value: `${property.area} sqft` },
                { icon: Building2, label: 'Config', value: `${property.bhk} BHK` },
                { icon: Sun, label: 'Sunlight', value: `${property.sunlight_score}%` },
                { icon: Train, label: 'Metro', value: `${property.metro_distance} km` },
                { icon: GraduationCap, label: 'School', value: `${property.school_distance} km` },
                { icon: Car, label: 'Parking', value: `${property.parking} spots` },
                { icon: Calendar, label: 'Age', value: `${property.age} years` },
                { icon: Shield, label: 'Builder', value: property.builder },
                { icon: Building2, label: 'Floor', value: property.floor },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50">
                  <item.icon size={16} className="text-gray-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-gray-400">{item.label}</div>
                    <div className="text-sm font-semibold text-gray-800 truncate">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Amenities */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity, i) => (
                  <span key={i} className="chip chip-gray text-xs">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">About</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{property.description}</p>
            </div>

            {/* CTA */}
            <button className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-semibold text-base hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
              <span>Schedule a Visit</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
