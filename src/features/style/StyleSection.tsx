import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ApiError } from '@/shared/api/client';
import { useDeleteStyle, useSaveStyle, useStyleProfile } from './api';
import { EMPTY_ANSWERS, summarize } from './options';
import { StyleQuiz } from './StyleQuiz';

/** «Mi estilo» en el perfil: cuestionario, lo que la IA sabe de ti y borrar todo. */
export function StyleSection() {
  const profile = useStyleProfile();
  const save = useSaveStyle();
  const remove = useDeleteStyle();
  const [editing, setEditing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#estilo') ref.current?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);
  const answers = profile.data?.answers ?? null;
  const error = save.error instanceof ApiError ? save.error.message : save.error ? 'No se pudo guardar.' : undefined;

  return (
    <div id="estilo" ref={ref} className="flex scroll-mt-20 flex-col gap-2">
      <h2 className="text-base font-bold">Mi estilo</h2>
      {editing ? (
        <StyleQuiz initial={answers ?? EMPTY_ANSWERS} saving={save.isPending} error={error}
          onCancel={() => setEditing(false)}
          onSave={(a) => save.mutate(a, { onSuccess: () => setEditing(false) })} />
      ) : answers ? (
        <div className="flex flex-col gap-2 rounded-[22px] bg-card p-4 text-sm shadow-soft">
          <p className="text-xs text-muted">Esto es lo que tu asesora sabe de ti. Corrígelo cuando quieras.</p>
          <ul className="flex list-disc flex-col gap-1 pl-5">
            {summarize(answers).map((line) => <li key={line}>{line}</li>)}
          </ul>
          <div className="flex gap-2 pt-1">
            <button type="button" onClick={() => setEditing(true)}
              className="min-h-11 flex-1 rounded-full bg-btn text-sm font-bold text-plum">Editar</button>
            <button type="button" disabled={remove.isPending} onClick={() => remove.mutate()}
              className="min-h-11 flex-1 rounded-full border-[1.5px] border-pink-soft text-sm font-semibold text-pink">
              Borrar todo
            </button>
          </div>
          <p className="text-[11px] text-muted">«Borrar todo» elimina tu ficha y tus me gusta / no me gusta.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2 rounded-[22px] bg-blush p-4 text-sm">
          <p>Cuéntame cómo te gusta vestir y te aconsejo ropa con la que te sientas cómodo. Son 2 minutos.</p>
          <button type="button" onClick={() => setEditing(true)}
            className="min-h-11 rounded-full bg-btn text-sm font-bold text-plum shadow-btn">Empezar</button>
        </div>
      )}
    </div>
  );
}
