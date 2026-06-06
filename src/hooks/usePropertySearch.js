/**
 * usePropertySearch — Custom hook for AI-powered property search
 */
import { useState, useCallback } from 'react';
import { parseSearchQuery, generateClarificationQuestion } from '../services/openrouter';
import { searchProperties } from '../services/searchEngine';

const CONFIDENCE_THRESHOLD = 0.65;

export function usePropertySearch() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPhase, setSearchPhase] = useState('idle'); // idle | parsing | clarifying | searching | done
  const [clarification, setClarification] = useState(null);

  const search = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) return;

    setQuery(searchQuery);
    setLoading(true);
    setError(null);
    setClarification(null);
    setSearchPhase('parsing');

    try {
      // Step 1: Parse query with AI
      const parsed = await parseSearchQuery(searchQuery);
      setFilters(parsed);

      // Step 2: Check confidence — trigger clarification if needed
      if (parsed.confidence < CONFIDENCE_THRESHOLD) {
        setSearchPhase('clarifying');
        try {
          const question = await generateClarificationQuestion(searchQuery, parsed);
          setClarification({ question, originalFilters: parsed });
          setSearchPhase('clarifying');
          setLoading(false);
          return; // Wait for user response
        } catch {
          // If clarification fails, proceed with search anyway
          console.warn('Clarification failed, proceeding with search');
        }
      }

      // Step 3: Search and rank
      setSearchPhase('searching');
      const ranked = searchProperties(parsed);
      setResults(ranked);
      setSearchPhase('done');
    } catch (err) {
      setError(err.message);
      setSearchPhase('idle');
    } finally {
      setLoading(false);
    }
  }, []);

  const answerClarification = useCallback(async (answer) => {
    if (!clarification) return;
    setLoading(true);
    setClarification(null);
    setSearchPhase('parsing');

    try {
      // Re-parse with combined context
      const refinedQuery = `${query}. Additional preference: ${answer}`;
      const parsed = await parseSearchQuery(refinedQuery);
      setFilters(parsed);
      setSearchPhase('searching');
      const ranked = searchProperties(parsed);
      setResults(ranked);
      setSearchPhase('done');
    } catch (err) {
      setError(err.message);
      setSearchPhase('idle');
    } finally {
      setLoading(false);
    }
  }, [query, clarification]);

  const skipClarification = useCallback(() => {
    if (!clarification) return;
    setClarification(null);
    setSearchPhase('searching');
    const ranked = searchProperties(clarification.originalFilters);
    setResults(ranked);
    setSearchPhase('done');
  }, [clarification]);

  const reset = useCallback(() => {
    setQuery('');
    setFilters(null);
    setResults([]);
    setLoading(false);
    setError(null);
    setSearchPhase('idle');
    setClarification(null);
  }, []);

  return {
    query, filters, results, loading, error,
    searchPhase, clarification,
    search, answerClarification, skipClarification, reset
  };
}
