import { useCallback, useEffect, useReducer, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ApiError } from '@/shared/api/client';
import { useTryOnList } from '@/features/shop/api';
import { choiceKey, flowReducer, initialFlowState } from './flow';
import { useCreateFitting } from './hooks';
import { FitterScreen } from './screens/FitterScreen';
import { GalleryScreen } from './screens/GalleryScreen';
import { GeneratingScreen } from './screens/GeneratingScreen';
import { ResultScreen } from './screens/ResultScreen';

interface PresetState {
  productIds?: string[];
  occasion?: string;
}

export function FittingFlow() {
  const [state, dispatch] = useReducer(flowReducer, initialFlowState);
  const create = useCreateFitting();
  const list = useTryOnList();
  const preset = (useLocation().state ?? null) as PresetState | null;
  const applied = useRef(false);

  // Un look sugerido por la asesora llega con sus prendas ya elegidas.
  useEffect(() => {
    if (applied.current || !preset?.productIds || !list.data) return;
    const choices = preset.productIds.flatMap((id) => {
      const p = list.data.find((x) => x.id === id);
      return p ? [{ key: choiceKey('product', p.id), source: 'product' as const, id: p.id, name: p.name, imageUrl: p.imageUrl }] : [];
    });
    if (choices.length === 0) return;
    applied.current = true;
    dispatch({ type: 'garments/preset', choices, occasion: preset.occasion ?? 'casual' });
  }, [preset, list.data]);

  const goFitter = useCallback(() => dispatch({ type: 'screen/go', screen: 'fitter' }), []);
  const goGallery = useCallback(() => dispatch({ type: 'screen/go', screen: 'gallery' }), []);
  const onDone = useCallback(() => dispatch({ type: 'screen/go', screen: 'result' }), []);
  const error = create.error instanceof ApiError ? create.error.message : create.error ? 'No se pudo conectar con el servidor.' : null;

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col">
      {state.screen === 'gallery' && (
        <GalleryScreen
          selectedId={state.photoId}
          onSelect={(id, url) => dispatch({ type: 'photo/selected', id, url })}
          onContinue={goFitter}
        />
      )}
      {state.screen === 'fitter' && state.photoId && state.photoUrl && (
        <FitterScreen
          photoUrl={state.photoUrl}
          selected={state.garments}
          prompt={state.prompt}
          submitting={create.isPending}
          error={error}
          onPrompt={(value) => dispatch({ type: 'prompt/changed', value })}
          onToggle={(choice) => dispatch({ type: 'garment/toggled', choice })}
          onBack={goGallery}
          onTry={() => {
            if (!state.photoId) return;
            create.mutate(
              { photoId: state.photoId, garments: state.garments.map((g) => ({ source: g.source, id: g.id })), prompt: state.prompt },
              { onSuccess: (f) => dispatch({ type: 'fitting/started', id: f.id }) },
            );
          }}
        />
      )}
      {state.screen === 'generating' && state.photoUrl && state.fittingId && (
        <GeneratingScreen fittingId={state.fittingId} photoUrl={state.photoUrl} garments={state.garments} onDone={onDone} onBack={goFitter} />
      )}
      {state.screen === 'result' && state.photoUrl && state.fittingId && (
        <ResultScreen
          fittingId={state.fittingId}
          photoUrl={state.photoUrl}
          garments={state.garments}
          occasion={state.occasion}
          onBack={goFitter}
          onRestart={() => dispatch({ type: 'flow/restarted' })}
        />
      )}
    </div>
  );
}
