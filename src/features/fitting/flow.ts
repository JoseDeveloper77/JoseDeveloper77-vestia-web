export const MAX_GARMENTS = 3;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** Devuelve un mensaje de error en español, o null si el archivo vale. */
export function validateImageFile(file: { type: string; size: number }): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) return 'Usa una imagen JPG, PNG o WebP.';
  if (file.size > MAX_FILE_BYTES) return 'La imagen pesa más de 10 MB.';
  return null;
}

/** Una prenda elegida para la prueba: del catálogo (`product`) o de mi armario (`own`). */
export interface GarmentChoice {
  key: string;
  source: 'product' | 'own';
  id: string;
  name: string;
  imageUrl: string;
}

export const choiceKey = (source: GarmentChoice['source'], id: string) => `${source}:${id}`;

export type Screen = 'gallery' | 'fitter' | 'generating' | 'result';

export interface FlowState {
  screen: Screen;
  photoId: string | null;
  photoUrl: string | null;
  garments: GarmentChoice[];
  prompt: string;
  occasion: string;
  fittingId: string | null;
}

export const initialFlowState: FlowState = {
  screen: 'gallery',
  photoId: null,
  photoUrl: null,
  garments: [],
  prompt: '',
  occasion: 'casual',
  fittingId: null,
};

export type FlowAction =
  | { type: 'photo/selected'; id: string; url: string }
  | { type: 'garment/toggled'; choice: GarmentChoice }
  | { type: 'garments/preset'; choices: GarmentChoice[]; occasion: string }
  | { type: 'prompt/changed'; value: string }
  | { type: 'screen/go'; screen: Screen }
  | { type: 'fitting/started'; id: string }
  | { type: 'flow/restarted' };

export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'photo/selected':
      return { ...state, photoId: action.id, photoUrl: action.url };
    case 'garment/toggled': {
      const exists = state.garments.some((g) => g.key === action.choice.key);
      if (exists) return { ...state, garments: state.garments.filter((g) => g.key !== action.choice.key) };
      if (state.garments.length >= MAX_GARMENTS) return state;
      return { ...state, garments: [...state.garments, action.choice] };
    }
    case 'garments/preset':
      return { ...state, garments: action.choices.slice(0, MAX_GARMENTS), occasion: action.occasion };
    case 'prompt/changed':
      return { ...state, prompt: action.value };
    case 'screen/go':
      return { ...state, screen: action.screen };
    case 'fitting/started':
      return { ...state, fittingId: action.id, screen: 'generating' };
    case 'flow/restarted':
      return { ...state, screen: 'gallery', fittingId: null, garments: [], prompt: '', occasion: 'casual' };
  }
}
