import { ImageStyle } from './types';

// Using Nano Banana model as requested (gemini-2.5-flash-image)
export const MODEL_NAME = 'gemini-2.5-flash-image';

export const STYLE_OPTIONS = [
  { label: '🧸 3D Cartoon', value: ImageStyle.CARTOON, description: 'Fun and friendly 3D characters' },
  { label: '📸 Realistic', value: ImageStyle.REALISTIC, description: 'High quality photo-realism' },
  { label: '🎨 Watercolor', value: ImageStyle.WATERCOLOR, description: 'Soft artistic painting' },
  { label: '🧬 Diagram', value: ImageStyle.DIAGRAM, description: 'Clear educational charts' },
  { label: '👾 Pixel Art', value: ImageStyle.PIXEL, description: 'Retro game style' },
  { label: '✏️ Sketch', value: ImageStyle.SKETCH, description: 'Black and white drawings' },
  { label: '🏺 Clay', value: ImageStyle.CLAY, description: 'Playful claymation style' },
];

export const SUGGESTED_PROMPTS = [
  "A cute robot teaching math on a blackboard",
  "The solar system with planets orbiting the sun",
  "Ancient Egyptian pyramids with camels nearby",
  "Cross-section of a plant cell",
  "A friendly dinosaur reading a book",
  "Underwater coral reef ecosystem"
];