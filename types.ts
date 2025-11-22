export interface GeneratedImage {
  id: string;
  prompt: string;
  style: string;
  imageUrl: string;
  timestamp: number;
}

export enum ImageStyle {
  CARTOON = '3D Cartoon',
  REALISTIC = 'Realistic Photo',
  WATERCOLOR = 'Watercolor Painting',
  DIAGRAM = 'Scientific Diagram',
  PIXEL = 'Pixel Art',
  SKETCH = 'Pencil Sketch',
  CLAY = 'Claymation'
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  currentImage: GeneratedImage | null;
}