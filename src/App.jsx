import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import SearchUnderstanding from './components/SearchUnderstanding';
import PropertyGrid from './components/PropertyGrid';
import PropertyModal from './components/PropertyModal';
import ClarificationEngine from './components/ClarificationEngine';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import { usePropertySearch } from './hooks/usePropertySearch';

export default function App() {
  const {
    query, filters, results, loading, error,
    searchPhase, clarification,
    search, answerClarification, skipClarification, reset
  } = usePropertySearch();

  const [selectedProperty, setSelectedProperty] = useState(null);

  const showHero = searchPhase === 'idle';
  const showLoading = loading && searchPhase !== 'clarifying';
  const showClarification = searchPhase === 'clarifying' && clarification;
  const showResults = searchPhase === 'done' && results.length > 0;

  return (
    <div className="min-h-screen bg-[var(--color-offwhite)]">
      <Navbar onReset={reset} />

      <main className="pt-16">
        <AnimatePresence mode="wait">
          {/* Hero Search */}
          {showHero && (
            <HeroSearch
              key="hero"
              onSearch={search}
              loading={loading}
            />
          )}

          {/* Loading */}
          {showLoading && (
            <LoadingState key="loading" phase={searchPhase} />
          )}

          {/* Clarification */}
          {showClarification && (
            <ClarificationEngine
              key="clarification"
              clarification={clarification}
              onAnswer={answerClarification}
              onSkip={skipClarification}
              loading={loading}
            />
          )}

          {/* Error */}
          {error && (
            <ErrorState
              key="error"
              message={error}
              onRetry={() => search(query)}
            />
          )}
        </AnimatePresence>

        {/* Results Section */}
        {showResults && (
          <>
            {/* Inline search bar for new searches */}
            <div className="container-app pt-8">
              <div className="max-w-2xl mx-auto mb-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const val = e.target.elements.q?.value?.trim();
                    if (val) search(val);
                  }}
                  className="flex items-center bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <input
                    name="q"
                    type="text"
                    defaultValue={query}
                    placeholder="Refine your search..."
                    className="flex-1 px-5 py-3.5 bg-transparent outline-none text-sm text-gray-800"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 m-1.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Search
                  </button>
                </form>
              </div>
            </div>

            <SearchUnderstanding filters={filters} query={query} />
            <PropertyGrid results={results} onPropertyClick={setSelectedProperty} />
          </>
        )}
      </main>

      {/* Property Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          query={query}
          filters={filters}
          onClose={() => setSelectedProperty(null)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 mt-16">
        <div className="container-app text-center">
          <p className="text-sm text-gray-400">
            © 2026 360 Ghar AI Property Advisor. Built with React, Tailwind CSS, and OpenRouter AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
