import { useEffect } from 'react';
import { imgSrc } from '@/shared/api/client';
import { Button } from '@/shared/ui/Button';
import { TopBar } from '@/shared/ui/TopBar';
import type { GarmentChoice } from '../flow';
import { useFitting } from '../hooks';
import { filledSteps, STATUS_LABEL } from '../status';

interface Props {
  fittingId: string;
  photoUrl: string;
  garments: GarmentChoice[];
  onDone: () => void;
  onBack: () => void;
}

export function GeneratingScreen({ fittingId, photoUrl, garments, onDone, onBack }: Props) {
  const fitting = useFitting(fittingId);
  const status = fitting.data?.status ?? 'PENDING';

  useEffect(() => {
    if (status === 'COMPLETED') onDone();
  }, [status, onDone]);

  const failed = status === 'FAILED';
  const unknown = status === 'SUBMISSION_UNKNOWN';

  return (
    <section className="flex flex-1 flex-col" aria-label="Preparando tu look">
      <TopBar title="Preparando tu look" onBack={onBack} />
      <div className="mx-auto flex w-full max-w-[420px] flex-col gap-3.5 min-[900px]:max-w-[900px] min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-8">
        <div className="relative aspect-[3/4] max-h-[56vh] w-full overflow-hidden rounded-[28px] shadow-soft min-[900px]:max-h-[70vh] min-[900px]:flex-1">
          <img src={photoUrl} alt="Tu foto en proceso" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple/40" />
          {!failed && !unknown && (
            <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 animate-scan bg-ring shadow-[0_0_26px_8px_rgba(214,41,118,.55)]" />
          )}
          <div className="absolute bottom-3 left-3 z-10 flex gap-2">
            {garments.map((g) => (
              <span key={g.key} className="h-[52px] w-[52px] rounded-full bg-ring p-0.5">
                <img src={imgSrc(g.imageUrl)} alt={g.name} className="h-full w-full rounded-full border-2 border-white object-cover" />
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2.5 min-[900px]:flex-1" aria-live="polite">
          <div className="flex gap-1.5" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <i key={n} className={`h-1.5 flex-1 rounded-full ${n <= filledSteps(status) ? 'bg-btn' : 'bg-line'}`} />
            ))}
          </div>
          <p className="inline-block bg-text-grad bg-clip-text text-[22px] font-bold text-transparent">{STATUS_LABEL[status]}</p>
          {failed && <p className="text-sm text-pink">{fitting.data?.failureReason ?? 'Ha ocurrido un error.'} Vuelve a intentarlo.</p>}
          {unknown && <p className="text-sm text-muted">No sabemos si el proveedor recibió la petición. No la reenviamos sola para evitar un doble cobro.</p>}
          {!failed && !unknown && <p className="text-[13px] leading-[19px] text-muted">Suele tardar entre 15 y 30 segundos. Puedes esperar aquí.</p>}
          <Button variant="ghost" onClick={onBack}>{failed || unknown ? 'Volver al probador' : 'Cancelar'}</Button>
        </div>
      </div>
    </section>
  );
}
