import { GoogleGenerativeAI } from '@google/generative-ai';
import { TravelPlanSchema } from '../types';
import type { TravelPlan, PlanGenerationParams } from '../types';
import { getOfflinePlan } from './mockData';
import { toast } from 'react-hot-toast';



// Helper to retrieve the API key from localStorage or env
export function getGeminiApiKey(): string | null {
  const localKey = localStorage.getItem('gemini_api_key');
  if (localKey && localKey.trim().length > 0) {
    return localKey.trim();
  }
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (envKey && envKey.trim().length > 0) {
    return envKey.trim();
  }
  return null;
}

// Check if an API key is available
export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey() !== null;
}

// Save API key to localStorage
export function saveGeminiApiKey(key: string): void {
  localStorage.setItem('gemini_api_key', key.trim());
}

// Clear API key
export function clearGeminiApiKey(): void {
  localStorage.removeItem('gemini_api_key');
}

export async function generateTravelPlan(params: PlanGenerationParams): Promise<TravelPlan> {
  const apiKey = getGeminiApiKey();

  // If no API key, use fallback mock data generator
  if (!apiKey) {
    console.log('No Gemini API key found. Using hand-curated fallback generation.');
    toast.success('Generated using curated offline database (No API Key)', {
      icon: '✨',
      duration: 4000
    });
    // Wait 1.5s to simulate network latency for loading indicators
    await new Promise((resolve) => setTimeout(resolve, 1800));
    return getOfflinePlan(params);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    // Using gemini-1.5-flash as it is fast and supports JSON responseMimeType
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        responseMimeType: 'application/json'
      }
    });

    const interestsStr = params.interests.join(', ');
    const accessibilityPrompt = params.accessibility 
      ? "Ensure all proposed attractions and daily activities are wheelchair-accessible, highlighting specific details about ramps, elevators, and flat paths." 
      : "Provide standard details about accessibilities for each location.";

    const promptText = `
      You are an elite, award-winning luxury travel concierge and travel writer.
      Generate a complete, premium, production-ready travel plan for:
      - Destination: ${params.destination}
      - Duration: ${params.duration} Days
      - Budget: ${params.budget} level
      - Travel Style: ${params.travelStyle}
      - Interests: ${interestsStr}
      - Currency: ${params.currency}
      - Accessibility Required: ${params.accessibility ? 'YES' : 'NO'}

      ${accessibilityPrompt}

      Your output MUST be a single, valid JSON object matching the following structure EXACTLY. Do not include any markdown fences or extra explanations. The JSON must parse cleanly.

      {
        "destinationName": "Name of the destination city",
        "country": "Name of the country",
        "tagline": "An elegant, editorial-style tagline for the journey",
        "summary": "A 3-4 sentence high-end summary describing the luxury and appeal of this destination.",
        "imageUrl": "Use a high-quality Unsplash image URL suitable for this city (e.g. 'https://images.unsplash.com/photo-...' featuring iconic sights). Ensure it is a valid URL.",
        "accessibilitySummary": "A summary of the destination's accessibility features (pavement, stairs, transit).",
        "budgetBreakdown": {
          "totalEstimatedCost": "Total cost string including currency symbol (e.g., '$1,500' or '€1,200')",
          "accommodation": "Cost and description for accommodation (e.g., '$800 (Boutique Hotel)')",
          "food": "Cost and description for food",
          "transport": "Cost and description for transport",
          "activities": "Cost and description for activities",
          "currency": "${params.currency}"
        },
        "attractions": [
          {
            "id": "unique-id-1",
            "name": "Name of the Attraction",
            "type": "One of: 'Historical Site', 'Natural Wonder', 'Market', 'Museum', 'Religious Site', 'Art Gallery', 'Hidden Gem', 'Modern Landmark'",
            "isHiddenGem": true/false (true if it is a lesser-known local secret),
            "description": "2-3 sentences detailing what makes this place special.",
            "whyVisit": "Key takeaway on why this is a must-visit for a luxury traveler.",
            "cost": "Cost of entry (e.g. 'Free' or '$15')",
            "accessibility": "Clear accessibility details for this site.",
            "openingHours": "e.g., '9:00 AM - 6:00 PM'",
            "location": "District or neighborhood name",
            "lat": latitude float (approximate coordinates for Leaflet map pin),
            "lng": longitude float (approximate coordinates for Leaflet map pin),
            "imageUrl": "Unsplash URL related to this attraction"
          }
        ],
        "heritageTimeline": [
          {
            "era": "Historical Era Name (e.g. '18th Century Counter-Reformation')",
            "dynasty": "Ruling Dynasty or leadership (e.g. 'Baroque Popes')",
            "historicalSignificance": "Description of why this era was crucial to the city.",
            "architectureStyle": "Architecture style details",
            "conservationNotes": "Notes on how this era's heritage is preserved today.",
            "isUnesco": true/false,
            "unescoDetails": "If isUnesco is true, write the details of its registry."
          }
        ],
        "artisanSpotlight": {
          "traditionName": "Name of a traditional craft/artisan tradition (e.g. Nishijin Silk Weaving)",
          "description": "Meticulous description of this craft, its history, and importance.",
          "artisanLocation": "Where to find these workshops",
          "craftTraditions": ["Specific technique 1", "Specific technique 2"],
          "museumLinks": [
            { "name": "Name of Museum/Center", "url": "URL or '#'" }
          ]
        },
        "experiences": [
          {
            "id": "exp-1",
            "name": "Name of special local experience (e.g., Perfume Making Masterclass)",
            "category": "One of: 'Street Food', 'Workshop', 'Market Tour', 'Photography Spot', 'Nature Walk', 'Night Tour', 'Cultural Activity'",
            "description": "Engaging description of the experience.",
            "duration": "e.g., '2 Hours'",
            "cost": "e.g., '$100'",
            "tip": "Useful pro tip for this activity."
          }
        ],
        "events": [
          {
            "id": "evt-1",
            "name": "Local festival or seasonal event",
            "season": "Season name (e.g. 'Spring')",
            "date": "Typical dates",
            "location": "Where it is held",
            "accessibility": "Event accessibility details",
            "entryFee": "e.g., 'Free' or '$20'",
            "duration": "e.g. '3 Days'",
            "description": "What happens during the festival."
          }
        ],
        "itinerary": [
          {
            "dayNumber": 1,
            "theme": "Theme of Day 1 (e.g. 'Gilded Zen & Garden Strolls')",
            "estimatedDailyCost": "Estimated cost for this day",
            "activities": [
              {
                "time": "e.g. '09:00 AM'",
                "activityName": "Name of activity",
                "description": "Detailed description of the activity.",
                "duration": "e.g., '1.5 Hours'",
                "cost": "Cost (e.g. 'Free' or '$12')",
                "transport": "Transport mode (e.g. 'Walking' or 'Metro Line 1')",
                "walkingDistance": "e.g. '500 m' or '1.2 km'",
                "lat": latitude float (coordinates for itinerary path pin),
                "lng": longitude float (coordinates for itinerary path pin)"
              }
            ]
          }
        ],
        "travelStory": {
          "history": {
            "title": "History Title",
            "narrative": "A highly detailed narrative (2-3 paragraphs) written in a luxury travel magazine voice detailing the historical rise and legacy of the city."
          },
          "culture": {
            "title": "Culture Title",
            "narrative": "A highly detailed narrative (2-3 paragraphs) about local life, habits, coffee/tea culture, and community dynamics."
          },
          "legends": {
            "title": "Legends Title",
            "narrative": "A fascinating recount of local folklore, myths, ghost stories, or ancient spiritual tails."
          },
          "architecture": {
            "title": "Architecture Title",
            "narrative": "Detailed essay on the structural styles, craftsmanship, builders, and seismic or historic resilience of the structures."
          },
          "foodStories": {
            "title": "Culinary Lore Title",
            "narrative": "A detailed explanation of typical recipes, culinary history, and dining etiquette."
          },
          "traditionalLife": {
            "title": "Traditional Life Title",
            "narrative": "Narrative detailing the daily routines, historic occupations, and old-world ways of living that survive."
          },
          "folklore": {
            "title": "Folklore Title",
            "narrative": "Local tall tales, mythical creatures, or superstitious practices observed by locals."
          },
          "importantPersonalities": {
            "title": "Historical Personalities Title",
            "narrative": "Fascinating biographical notes on crucial designers, rulers, artists, or writers who shaped the city."
          }
        }
      }

      Generate exactly the number of days specified in the duration parameter (${params.duration}).
      Ensure the latitude and longitude coordinates are realistic for the specified city (within a 10km radius of the city center).
      Return ONLY the raw JSON object. Do not include markdown wraps.
    `;

    const result = await model.generateContent(promptText);
    const textResponse = result.response.text();
    
    // Clean up potential markdown wrapper code fences
    let cleanJson = textResponse.trim();
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.substring(7);
    }
    if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.substring(3);
    }
    if (cleanJson.endsWith('```')) {
      cleanJson = cleanJson.substring(0, cleanJson.length - 3);
    }
    cleanJson = cleanJson.trim();

    // Parse the JSON structure
    const parsedData = JSON.parse(cleanJson);
    
    // Validate with Zod
    const validatedData = TravelPlanSchema.parse(parsedData);
    
    toast.success('Journey successfully generated by Gemini AI!', {
      icon: '✨',
      duration: 3000
    });
    
    return validatedData;
  } catch (error) {
    console.error('Gemini API Error, falling back to mock database:', error);
    toast.error('AI generation failed or key invalid. Loading premium fallback itinerary.', {
      duration: 5000
    });
    
    // Graceful recovery: return offline database mock matching query
    return getOfflinePlan(params);
  }
}
