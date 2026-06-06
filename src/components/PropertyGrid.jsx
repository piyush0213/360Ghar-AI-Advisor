import { motion } from 'framer-motion';
import PropertyCard from './PropertyCard';

export default function PropertyGrid({ results, onPropertyClick }) {
  if (!results || results.length === 0) return null;

  return (
    <section className="container-app py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {results.length} Properties Found
            </h2>
            <p className="text-sm text-gray-500 mt-1">Ranked by AI match score</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Best matches first</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
              onClick={() => onPropertyClick(property)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
