import { useState } from 'react';
import { useStyleFeedback } from './api';
import { REASON_LABEL, type FeedbackReason } from './options';

/** 👍 / 👎 sobre una prenda sugerida. En 👎 pregunta el motivo (opcional). */
export function FeedbackButtons({ productId, onSuggestion }: { productId: string; onSuggestion: (s: string) => void }) {
  const send = useStyleFeedback();
  const [state, setState] = useState<'idle' | 'asking' | 'like' | 'dislike'>('idle');

  const submit = (verdict: 'like' | 'dislike', reason?: FeedbackReason) =>
    send.mutate(
      { productId, verdict, reason },
      {
        onSuccess: (r) => {
          setState(verdict);
          if (r.suggestion) onSuggestion(r.suggestion);
        },
      },
    );

  if (state === 'like') return <p className="text-[11px] text-muted">Anotado: te gusta.</p>;
  if (state === 'dislike') return <p className="text-[11px] text-muted">Anotado: no te la vuelvo a sugerir.</p>;
  if (state === 'asking') {
    return (
      <div className="flex flex-col gap-1">
        <p className="text-[11px] text-muted">¿Por qué? (opcional)</p>
        {(Object.keys(REASON_LABEL) as FeedbackReason[]).map((r) => (
          <button key={r} type="button" disabled={send.isPending} onClick={() => submit('dislike', r)}
            className="min-h-9 rounded-full border border-line bg-card px-2 text-[11px] font-semibold text-muted">{REASON_LABEL[r]}</button>
        ))}
        <button type="button" disabled={send.isPending} onClick={() => submit('dislike')}
          className="min-h-9 text-[11px] font-semibold text-purple">Prefiero no decirlo</button>
      </div>
    );
  }
  return (
    <div className="flex gap-1">
      <button type="button" aria-label="Me gusta" disabled={send.isPending} onClick={() => submit('like')}
        className="min-h-11 flex-1 rounded-full border border-line bg-card text-base">👍</button>
      <button type="button" aria-label="No me gusta" onClick={() => setState('asking')}
        className="min-h-11 flex-1 rounded-full border border-line bg-card text-base">👎</button>
    </div>
  );
}
