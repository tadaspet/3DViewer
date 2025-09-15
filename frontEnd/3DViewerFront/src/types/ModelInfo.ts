export interface ModelInfo {
  geometries: number;
  textures: number;
  animations: number;
  materials: number;
  images: number;
  vertices: number;
  author: string;
  sourceUrl: string;
  title: string;
}

export const defaultModelInfo: ModelInfo = {
  geometries: 0,
  textures: 0,
  animations: 0,
  materials: 0,
  images: 0,
  vertices: 0,
  author: '',
  sourceUrl: '',
  title: '',
};