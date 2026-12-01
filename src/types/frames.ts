export interface FrameManifest {
  totalFrames: number;
  fps: number;
  width: number;
  height: number;
  frames: string[];
}

export interface ChapterTarget {
  id: string;
  label: string;
  progress: number;
}

export const CHAPTERS: ChapterTarget[] = [
  { id: 'hover', label: '01. HOVER', progress: 0 },
  { id: 'descent', label: '02. DESCENT', progress: 0.36 },
  { id: 'chakra', label: '03. CHAKRA', progress: 0.68 },
  { id: 'finale', label: '04. FINALE', progress: 1 },
];
