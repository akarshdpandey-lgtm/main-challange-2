import { z } from 'zod';

// Attraction Zod Schema
export const AttractionSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['Historical Site', 'Natural Wonder', 'Market', 'Museum', 'Religious Site', 'Art Gallery', 'Hidden Gem', 'Modern Landmark']),
  isHiddenGem: z.boolean(),
  description: z.string(),
  whyVisit: z.string(),
  cost: z.string(),
  accessibility: z.string(),
  openingHours: z.string(),
  location: z.string(),
  lat: z.number(),
  lng: z.number(),
  imageUrl: z.string().optional()
});

// Heritage Era Zod Schema
export const HeritageEraSchema = z.object({
  era: z.string(),
  dynasty: z.string(),
  historicalSignificance: z.string(),
  architectureStyle: z.string(),
  conservationNotes: z.string(),
  isUnesco: z.boolean(),
  unescoDetails: z.string().optional()
});

// Artisan Spotlight Schema
export const ArtisanSpotlightSchema = z.object({
  traditionName: z.string(),
  description: z.string(),
  artisanLocation: z.string(),
  craftTraditions: z.array(z.string()),
  museumLinks: z.array(z.object({
    name: z.string(),
    url: z.string()
  }))
});

// Experience Zod Schema
export const ExperienceSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(['Street Food', 'Workshop', 'Market Tour', 'Photography Spot', 'Nature Walk', 'Night Tour', 'Cultural Activity']),
  description: z.string(),
  duration: z.string(),
  cost: z.string(),
  tip: z.string()
});

// Event Zod Schema
export const EventSchema = z.object({
  id: z.string(),
  name: z.string(),
  season: z.string(),
  date: z.string(),
  location: z.string(),
  accessibility: z.string(),
  entryFee: z.string(),
  duration: z.string(),
  description: z.string()
});

// Itinerary Activity Schema
export const ItineraryActivitySchema = z.object({
  time: z.string(),
  activityName: z.string(),
  description: z.string(),
  duration: z.string(),
  cost: z.string(),
  transport: z.string(),
  walkingDistance: z.string(),
  lat: z.number(),
  lng: z.number()
});

// Day Itinerary Schema
export const DayItinerarySchema = z.object({
  dayNumber: z.number(),
  theme: z.string(),
  estimatedDailyCost: z.string(),
  activities: z.array(ItineraryActivitySchema)
});

// Budget Breakdown Schema
export const BudgetBreakdownSchema = z.object({
  totalEstimatedCost: z.string(),
  accommodation: z.string(),
  food: z.string(),
  transport: z.string(),
  activities: z.string(),
  currency: z.string()
});

// Story Mode Segment Schema
export const StorySegmentSchema = z.object({
  title: z.string(),
  narrative: z.string()
});

// Master Travel Plan Schema
export const TravelPlanSchema = z.object({
  destinationName: z.string(),
  country: z.string(),
  tagline: z.string(),
  summary: z.string(),
  imageUrl: z.string(),
  accessibilitySummary: z.string(),
  budgetBreakdown: BudgetBreakdownSchema,
  attractions: z.array(AttractionSchema),
  heritageTimeline: z.array(HeritageEraSchema),
  artisanSpotlight: ArtisanSpotlightSchema,
  experiences: z.array(ExperienceSchema),
  events: z.array(EventSchema),
  itinerary: z.array(DayItinerarySchema),
  travelStory: z.object({
    history: StorySegmentSchema,
    culture: StorySegmentSchema,
    legends: StorySegmentSchema,
    architecture: StorySegmentSchema,
    foodStories: StorySegmentSchema,
    traditionalLife: StorySegmentSchema,
    folklore: StorySegmentSchema,
    importantPersonalities: StorySegmentSchema
  })
});

// TypeScript Types
export type Attraction = z.infer<typeof AttractionSchema>;
export type HeritageEra = z.infer<typeof HeritageEraSchema>;
export type ArtisanSpotlight = z.infer<typeof ArtisanSpotlightSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Event = z.infer<typeof EventSchema>;
export type ItineraryActivity = z.infer<typeof ItineraryActivitySchema>;
export type DayItinerary = z.infer<typeof DayItinerarySchema>;
export type BudgetBreakdown = z.infer<typeof BudgetBreakdownSchema>;
export type StorySegment = z.infer<typeof StorySegmentSchema>;
export type TravelPlan = z.infer<typeof TravelPlanSchema>;

export interface PlanGenerationParams {
  destination: string;
  duration: number; // in days
  currency: string;
  budget: 'budget' | 'mid-range' | 'luxury';
  travelStyle: 'solo' | 'couple' | 'family' | 'group';
  interests: string[];
  accessibility: boolean;
}
