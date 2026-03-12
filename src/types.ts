export type GardenStyle = 'Nowoczesny' | 'Rustykalny' | 'Japoński' | 'Śródziemnomorski' | 'Angielski' | 'Francuski' | 'Wiejski' | 'Skandynawski' | 'Tropikalny';

export interface GardenProject {
  id: string;
  originalImage: string;
  generatedImage: string;
  style: GardenStyle;
  wishes: string;
  advice: string[];
}
