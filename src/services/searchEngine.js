/**
 * 360 Ghar — Property Search & Ranking Engine
 */
import properties from '../data/properties';

/**
 * Calculate match score (0-100) for a property against parsed filters
 */
function calculateMatchScore(property, filters) {
  let score = 50; // Base score
  let maxBonus = 50;
  let earned = 0;

  // Budget match (high weight)
  if (filters.budget_max) {
    if (property.price <= filters.budget_max) {
      earned += 15;
      // Bonus for being well within budget
      const ratio = property.price / filters.budget_max;
      if (ratio >= 0.7 && ratio <= 1.0) earned += 5; // Sweet spot
    } else {
      earned -= 20; // Penalty for over budget
    }
  }
  if (filters.budget_min && property.price < filters.budget_min) {
    earned -= 10;
  }

  // BHK match (high weight)
  if (filters.bhk) {
    if (property.bhk === filters.bhk) earned += 12;
    else if (Math.abs(property.bhk - filters.bhk) === 1) earned += 4;
    else earned -= 8;
  }

  // Sector match (high weight)
  if (filters.sector) {
    const normalizedFilter = filters.sector.toLowerCase().replace(/\s+/g, ' ').trim();
    const normalizedProp = property.sector.toLowerCase().replace(/\s+/g, ' ').trim();
    if (normalizedProp === normalizedFilter) earned += 12;
    else if (normalizedProp.includes(normalizedFilter) || normalizedFilter.includes(normalizedProp)) earned += 6;
  }

  // Lifestyle preferences
  const prefs = filters.lifestyle_preferences.map(p => p.toLowerCase());
  
  if (prefs.some(p => p.includes('school') || p.includes('education'))) {
    if (property.school_distance <= 0.5) earned += 8;
    else if (property.school_distance <= 1.0) earned += 5;
    else if (property.school_distance <= 1.5) earned += 2;
  }

  if (prefs.some(p => p.includes('sunlight') || p.includes('light') || p.includes('bright'))) {
    if (property.sunlight_score >= 90) earned += 8;
    else if (property.sunlight_score >= 80) earned += 4;
  }

  if (prefs.some(p => p.includes('metro') || p.includes('transport') || p.includes('connect'))) {
    if (property.metro_distance <= 1.5) earned += 8;
    else if (property.metro_distance <= 3.0) earned += 4;
  }

  if (prefs.some(p => p.includes('luxury') || p.includes('premium'))) {
    if (property.tags.some(t => t.toLowerCase().includes('luxury') || t.toLowerCase().includes('premium'))) {
      earned += 6;
    }
    if (property.amenities.length >= 6) earned += 3;
  }

  if (prefs.some(p => p.includes('family'))) {
    if (property.tags.some(t => t.toLowerCase().includes('family'))) earned += 5;
    if (property.school_distance <= 1.0) earned += 3;
  }

  if (prefs.some(p => p.includes('invest'))) {
    if (property.tags.some(t => t.toLowerCase().includes('investment') || t.toLowerCase().includes('value'))) earned += 6;
  }

  if (prefs.some(p => p.includes('green') || p.includes('eco') || p.includes('sustainable'))) {
    if (property.tags.some(t => t.toLowerCase().includes('eco') || t.toLowerCase().includes('sustainable'))) earned += 6;
  }

  // Facing preference
  if (filters.facing) {
    if (property.facing.toLowerCase().includes(filters.facing.toLowerCase())) earned += 5;
  }

  // Amenity matching
  if (filters.amenities.length > 0) {
    const propAmenities = property.amenities.map(a => a.toLowerCase());
    const matchCount = filters.amenities.filter(a => 
      propAmenities.some(pa => pa.includes(a.toLowerCase()) || a.toLowerCase().includes(pa))
    ).length;
    earned += Math.min(matchCount * 3, 9);
  }

  const finalScore = Math.max(0, Math.min(100, score + earned));
  return Math.round(finalScore);
}

/**
 * Generate match reasons for a property
 */
function generateMatchReasons(property, filters) {
  const reasons = [];

  if (filters.budget_max && property.price <= filters.budget_max) {
    reasons.push({ text: 'Within budget', positive: true, icon: '💰' });
  } else if (filters.budget_max) {
    reasons.push({ text: 'Over budget', positive: false, icon: '💰' });
  }

  if (filters.bhk && property.bhk === filters.bhk) {
    reasons.push({ text: `${property.bhk} BHK as requested`, positive: true, icon: '🏠' });
  }

  if (filters.sector) {
    const match = property.sector.toLowerCase().includes(filters.sector.toLowerCase().replace('sector ', ''));
    if (match) reasons.push({ text: `Located in ${property.sector}`, positive: true, icon: '📍' });
  }

  if (property.school_distance <= 1.0) {
    reasons.push({ text: `School ${property.school_distance} km away`, positive: true, icon: '🏫' });
  }

  if (property.sunlight_score >= 85) {
    reasons.push({ text: `${property.facing}-facing, great sunlight`, positive: true, icon: '☀️' });
  }

  if (property.metro_distance <= 2.0) {
    reasons.push({ text: `Metro ${property.metro_distance} km away`, positive: true, icon: '🚇' });
  }

  return reasons.slice(0, 5);
}

/**
 * Search, filter, rank, and return properties
 */
export function searchProperties(filters) {
  let results = [...properties];

  // Hard filters (exclude non-matching)
  if (filters.bhk) {
    results = results.filter(p => Math.abs(p.bhk - filters.bhk) <= 1);
  }

  if (filters.budget_max) {
    // Allow 20% over budget to show near-matches
    results = results.filter(p => p.price <= filters.budget_max * 1.2);
  }

  if (filters.sector) {
    const sectorNum = filters.sector.toLowerCase().replace('sector ', '').trim();
    const exactMatches = results.filter(p => p.sector.toLowerCase().includes(sectorNum));
    if (exactMatches.length > 0) {
      // Prioritize exact sector matches but don't exclude others entirely
      const others = results.filter(p => !p.sector.toLowerCase().includes(sectorNum));
      results = [...exactMatches, ...others];
    }
  }

  // Score and rank
  const scored = results.map(property => ({
    ...property,
    matchScore: calculateMatchScore(property, filters),
    matchReasons: generateMatchReasons(property, filters)
  }));

  // Sort by match score descending
  scored.sort((a, b) => b.matchScore - a.matchScore);

  return scored;
}
