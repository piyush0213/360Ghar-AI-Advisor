/**
 * 360 Ghar — OpenRouter AI Service
 */

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'nvidia/nemotron-3-ultra-550b-a55b:free';

async function callOpenRouter(messages, maxTokens = 512) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) throw new Error('OpenRouter API key not configured.');

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': '360 Ghar AI Property Advisor'
    },
    body: JSON.stringify({ model: MODEL, messages, max_tokens: maxTokens, temperature: 0.3 })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(`OpenRouter error: ${response.status} — ${err.error?.message || 'Unknown'}`);
  }
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

export async function parseSearchQuery(query) {
  const sys = `You are a Gurgaon real estate search parser. Convert queries to JSON.
Return ONLY valid JSON, no markdown/fences/explanations.
Schema: {"location":string|null,"sector":string|null,"bhk":number|null,"budget_min":number|null,"budget_max":number|null,"amenities":string[],"lifestyle_preferences":string[],"property_type":string|null,"facing":string|null,"confidence":number}
Budget in INR. 1 crore=10000000, 1 lakh=100000. confidence: 0-1 (1=clear, <0.7=ambiguous).`;

  const raw = await callOpenRouter([{ role: 'system', content: sys }, { role: 'user', content: query }]);
  let cleaned = raw.trim().replace(/```json\s*/gi, '').replace(/```\s*/g, '');
  const s = cleaned.indexOf('{'), e = cleaned.lastIndexOf('}');
  if (s !== -1 && e !== -1) cleaned = cleaned.substring(s, e + 1);

  try {
    const p = JSON.parse(cleaned);
    return {
      location: p.location || 'Gurgaon', sector: p.sector || null,
      bhk: p.bhk || null, budget_min: p.budget_min || null, budget_max: p.budget_max || null,
      amenities: Array.isArray(p.amenities) ? p.amenities : [],
      lifestyle_preferences: Array.isArray(p.lifestyle_preferences) ? p.lifestyle_preferences : [],
      property_type: p.property_type || null, facing: p.facing || null,
      confidence: typeof p.confidence === 'number' ? p.confidence : 0.7
    };
  } catch {
    return { location: 'Gurgaon', sector: null, bhk: null, budget_min: null, budget_max: null, amenities: [], lifestyle_preferences: [], property_type: null, facing: null, confidence: 0.3 };
  }
}

export async function generatePropertySummary(property, query, filters) {
  const sys = `You are a real estate advisor at 360 Ghar. Generate a 2-3 sentence personalized property summary. Be specific with data. Plain text only, no markdown. Use ₹ for prices.`;
  const user = `Query: "${query}"\nFilters: ${JSON.stringify(filters)}\nProperty: ${property.title}, ${property.sector}, ${property.bhk}BHK, ${property.area}sqft, ${property.priceFormatted}, ${property.facing}-facing, Metro: ${property.metro_distance}km, School: ${property.school_distance}km, Sunlight: ${property.sunlight_score}/100, Amenities: ${property.amenities.join(', ')}`;
  return await callOpenRouter([{ role: 'system', content: sys }, { role: 'user', content: user }], 256);
}

export async function generateClarificationQuestion(query, filters) {
  const sys = `You are a real estate assistant. The user's query is ambiguous. Ask ONE concise follow-up question (under 30 words) to refine search. Frame as a choice between two preferences. Plain text, no markdown.`;
  const missing = [];
  if (!filters.bhk) missing.push('BHK not specified');
  if (!filters.sector) missing.push('Sector not specified');
  if (!filters.budget_max) missing.push('Budget not specified');
  const user = `Query: "${query}"\nFilters: ${JSON.stringify(filters)}\nMissing: ${missing.join(', ')}\nConfidence: ${filters.confidence}`;
  return await callOpenRouter([{ role: 'system', content: sys }, { role: 'user', content: user }], 100);
}
