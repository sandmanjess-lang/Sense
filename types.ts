export interface PersonaData {
  id: string;
  title: string;
  role: string;
  problem: string;
  description: string;
  valueProp: string;
  features: string[];
}

export interface PricingTier {
  role: string;
  model: string[];
}

export enum SectionId {
  HOME = 'home',
  RELATIONSHIPS = 'relationships',
  TECH = 'tech',
  PRICING = 'pricing',
  WHY = 'why'
}