import { motion } from 'framer-motion';
import { MapPin, Home, IndianRupee, Compass, Sun, Layers } from 'lucide-react';

const FILTER_ICONS = {
  location: MapPin,
  sector: Compass,
  bhk: Home,
  budget: IndianRupee,
  preference: Sun,
  amenity: Layers,
};

function FilterChip({ icon: Icon, label, value }) {
  return (
    <div className="chip chip-emerald">
      <Icon size={14} />
      <span className="text-xs text-emerald-600/70">{label}:</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function formatBudget(amount) {
  if (!amount) return null;
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(0)} L`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function SearchUnderstanding({ filters, query }) {
  if (!filters) return null;

  const chips = [];

  if (filters.location) chips.push({ icon: FILTER_ICONS.location, label: 'Location', value: filters.location });
  if (filters.sector) chips.push({ icon: FILTER_ICONS.sector, label: 'Sector', value: filters.sector });
  if (filters.bhk) chips.push({ icon: FILTER_ICONS.bhk, label: 'Config', value: `${filters.bhk} BHK` });
  if (filters.budget_max) chips.push({ icon: FILTER_ICONS.budget, label: 'Budget', value: `Up to ${formatBudget(filters.budget_max)}` });
  if (filters.budget_min) chips.push({ icon: FILTER_ICONS.budget, label: 'Min Budget', value: formatBudget(filters.budget_min) });
  if (filters.facing) chips.push({ icon: FILTER_ICONS.preference, label: 'Facing', value: filters.facing });

  filters.lifestyle_preferences?.forEach((pref) => {
    chips.push({ icon: FILTER_ICONS.preference, label: 'Priority', value: pref });
  });

  filters.amenities?.forEach((amenity) => {
    chips.push({ icon: FILTER_ICONS.amenity, label: 'Amenity', value: amenity });
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-app mb-8"
    >
      <div className="glass rounded-2xl p-6 border border-gray-100">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-sm">🧠</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">AI Search Understanding</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              <span className="text-gray-400">Query:</span>{' '}
              <span className="italic">"{query}"</span>
            </p>
          </div>
          <div className="ml-auto">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              filters.confidence >= 0.8 ? 'bg-emerald-100 text-emerald-700' :
              filters.confidence >= 0.6 ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {Math.round(filters.confidence * 100)}% confidence
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {chips.map((chip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <FilterChip {...chip} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
