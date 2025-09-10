// Tipos para a API da NASA

export interface Foto {
  id: number;
  camera: Camera;
  img_src: string;
  earth_date: string;
  rover: Rover;
}

export interface Camera {
  id: number;
  name: string;
  rover_id: number;
  full_name: string;
}

export interface Rover {
  id: number;
  name: string;
  status: string;
}

// tipo especifico para receber as fotos para serem transformadas para json
export interface RespostaApi {
  photos: Foto[];
}

// Tipos para os filtros
export interface Filtros {
  rover: string;
  camera: string;
  earth_date: string;
}

// Lista de rovers disponíveis
export const ROVERS = [
  { value: 'curiosity', label: 'Curiosity' },
  { value: 'opportunity', label: 'Opportunity' },
  { value: 'spirit', label: 'Spirit' },
  { value: 'perseverance', label: 'Perseverance' },
  { value: 'ingenuity', label: 'Ingenuity' }
];

// Lista de câmeras mais comuns
export const CAMERAS = [
  { value: '', label: 'Todas as câmeras' },
  { value: 'FHAZ', label: 'Front Hazard Avoidance Camera' },
  { value: 'RHAZ', label: 'Rear Hazard Avoidance Camera' },
  { value: 'MAST', label: 'Mast Camera' },
  { value: 'CHEMCAM', label: 'Chemistry and Camera Complex' },
  { value: 'MAHLI', label: 'Mars Hand Lens Imager' },
  { value: 'MARDI', label: 'Mars Descent Imager' },
  { value: 'NAVCAM', label: 'Navigation Camera' },
  { value: 'PANCAM', label: 'Panoramic Camera' },
  { value: 'MINITES', label: 'Miniature Thermal Emission Spectrometer' }
];