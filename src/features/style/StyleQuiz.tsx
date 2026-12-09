import { useState, type FormEvent, type ReactNode } from 'react';
import {
  BODY_AREAS, COLORS_LABEL, INSPIRATION_LABEL, MAX_INSPIRATIONS, FIT_LABEL, HEELS_LABEL, OCCASION_LABEL, PRINTS_LABEL, SECTION_LABEL, SIZES, STYLE_WORDS,
  toggle, type StyleAnswers,
} from './options';

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick}
      className={`min-h-11 rounded-full px-3 text-xs font-semibold ${on ? 'bg-btn text-plum' : 'border border-line bg-card text-muted'}`}>
      {children}
    </button>
  );
}

function Question({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-bold">{n}. {title}</legend>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Choice<K extends string>({ labels, value, onChange }: { labels: Record<K, string>; value: K; onChange: (v: K) => void }) {
  return (
    <>
      {(Object.keys(labels) as K[]).map((k) => (
        <Chip key={k} on={value === k} onClick={() => onChange(k)}>{labels[k]}</Chip>
      ))}
    </>
  );
}

const selectCls = 'min-h-11 rounded-full border border-line bg-card px-3 text-sm text-plum';

export function StyleQuiz({ initial, saving, error, onSave, onCancel }: {
  initial: StyleAnswers;
  saving: boolean;
  error?: string;
  onSave: (a: StyleAnswers) => void;
  onCancel: () => void;
}) {
  const [a, setA] = useState<StyleAnswers>({ ...initial, inspirations: initial.inspirations ?? [] });
  const [kind, setKind] = useState<keyof typeof INSPIRATION_LABEL>('musica');
  const [name, setName] = useState('');
  const addInspiration = () => {
    const clean = name.trim().slice(0, 60);
    if (!clean || a.inspirations.length >= MAX_INSPIRATIONS) return;
    setA((prev) => ({ ...prev, inspirations: [...prev.inspirations, { kind, name: clean }] }));
    setName('');
  };
  const set = <K extends keyof StyleAnswers>(key: K, value: StyleAnswers[K]) => setA((prev) => ({ ...prev, [key]: value }));
  const setComfort = <K extends keyof StyleAnswers['comfort']>(key: K, value: StyleAnswers['comfort'][K]) =>
    setA((prev) => ({ ...prev, comfort: { ...prev.comfort, [key]: value } }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ ...a, sections: a.sections.length ? a.sections : ['todo'], note: a.note.trim() });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 rounded-[22px] bg-card p-4 shadow-soft">
      <p className="rounded-[14px] bg-blush p-3 text-xs">
        Guardo estas respuestas solo para recomendarte ropa. No te pido peso, medidas ni fotos, y puedes borrarlo todo
        cuando quieras. Solo la talla y el presupuesto son obligatorios.
      </p>

      <Question n={1} title="¿Para quién es?">
        <Chip on={a.forWhom === 'yo'} onClick={() => set('forWhom', 'yo')}>Para mí</Chip>
        <Chip on={a.forWhom === 'menor'} onClick={() => set('forWhom', 'menor')}>Para un menor a mi cargo</Chip>
      </Question>

      <Question n={2} title="¿Qué secciones quieres ver?">
        {(Object.keys(SECTION_LABEL) as (keyof typeof SECTION_LABEL)[]).map((k) => (
          <Chip key={k} on={a.sections.includes(k)} onClick={() => set('sections', toggle(a.sections, k))}>{SECTION_LABEL[k]}</Chip>
        ))}
      </Question>

      <Question n={3} title="Elige hasta 3 palabras que te describan">
        {STYLE_WORDS.map((w) => (
          <Chip key={w} on={a.words.includes(w)} onClick={() => set('words', toggle(a.words, w, 3))}>{w}</Chip>
        ))}
      </Question>

      <Question n={4} title="¿Cómo te sientes cómodo?">
        <div className="flex w-full flex-col gap-2 text-xs text-muted">
          <span>Ropa</span>
          <div className="flex flex-wrap gap-2"><Choice labels={FIT_LABEL} value={a.comfort.fit} onChange={(v) => setComfort('fit', v)} /></div>
          <span>Colores</span>
          <div className="flex flex-wrap gap-2"><Choice labels={COLORS_LABEL} value={a.comfort.colors} onChange={(v) => setComfort('colors', v)} /></div>
          <span>Estampados</span>
          <div className="flex flex-wrap gap-2"><Choice labels={PRINTS_LABEL} value={a.comfort.prints} onChange={(v) => setComfort('prints', v)} /></div>
          <span>Tacones</span>
          <div className="flex flex-wrap gap-2"><Choice labels={HEELS_LABEL} value={a.comfort.heels} onChange={(v) => setComfort('heels', v)} /></div>
        </div>
      </Question>

      <Question n={5} title="¿Para qué te vistes más?">
        {(Object.keys(OCCASION_LABEL) as (keyof typeof OCCASION_LABEL)[]).map((k) => (
          <Chip key={k} on={a.occasions.includes(k)} onClick={() => set('occasions', toggle(a.occasions, k))}>{OCCASION_LABEL[k]}</Chip>
        ))}
      </Question>

      <Question n={6} title="¿Qué te gusta destacar y qué prefieres no marcar?" hint="Opcional. Si prefieres no decirlo, déjalo vacío.">
        <div className="flex w-full flex-col gap-2 text-xs text-muted">
          <span>Me gusta destacar</span>
          <div className="flex flex-wrap gap-2">
            {BODY_AREAS.map((b) => (
              <Chip key={b} on={a.highlight.includes(b)} onClick={() => set('highlight', toggle(a.highlight, b))}>{b}</Chip>
            ))}
          </div>
          <span>Prefiero no marcar</span>
          <div className="flex flex-wrap gap-2">
            {BODY_AREAS.map((b) => (
              <Chip key={b} on={a.avoid.includes(b)} onClick={() => set('avoid', toggle(a.avoid, b))}>{b}</Chip>
            ))}
          </div>
        </div>
      </Question>

      <Question n={7} title="Tu talla habitual">
        <label className="flex items-center gap-2 text-xs text-muted">Arriba
          <select value={a.topSize} onChange={(e) => set('topSize', e.target.value as StyleAnswers['topSize'])} className={selectCls}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-muted">Abajo
          <select value={a.bottomSize} onChange={(e) => set('bottomSize', e.target.value as StyleAnswers['bottomSize'])} className={selectCls}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </Question>

      <Question n={8} title="¿Cuánto quieres gastar como máximo por prenda?">
        <label className="flex w-full items-center gap-3 text-sm">
          <input type="range" min={10} max={300} step={5} value={a.budgetMaxEur}
            onChange={(e) => set('budgetMaxEur', Number(e.target.value))} className="flex-1 accent-pink" />
          <span className="w-16 text-right font-bold">{a.budgetMaxEur} €</span>
        </label>
      </Question>

      <Question n={9} title="¿Qué o quién inspira tu estética?"
        hint="Opcional. Música, artistas, deportistas o personajes cuyo estilo te gusta. Lo uso solo como inspiración.">
        {a.inspirations.map((i, idx) => (
          <button key={`${i.kind}-${i.name}-${idx}`} type="button" aria-label={`Quitar ${i.name}`}
            onClick={() => set('inspirations', a.inspirations.filter((_, j) => j !== idx))}
            className="min-h-11 rounded-full bg-btn px-3 text-xs font-semibold text-plum">
            {i.name} · {INSPIRATION_LABEL[i.kind].toLowerCase()} ×
          </button>
        ))}
        {a.inspirations.length < MAX_INSPIRATIONS && (
          <div className="flex w-full gap-2">
            <label className="sr-only" htmlFor="insp-kind">Tipo</label>
            <select id="insp-kind" value={kind} onChange={(e) => setKind(e.target.value as keyof typeof INSPIRATION_LABEL)} className={selectCls}>
              {(Object.keys(INSPIRATION_LABEL) as (keyof typeof INSPIRATION_LABEL)[]).map((k) => (
                <option key={k} value={k}>{INSPIRATION_LABEL[k]}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="insp-name">Nombre</label>
            <input id="insp-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInspiration(); } }}
              placeholder="Ej.: rock de los 90, Frida Kahlo"
              className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-card px-3 text-sm" />
            <button type="button" onClick={addInspiration} disabled={!name.trim()}
              className="min-h-11 rounded-full border-[1.5px] border-pink-soft px-3 text-sm font-semibold text-pink disabled:opacity-50">Añadir</button>
          </div>
        )}
      </Question>

      <label className="flex flex-col gap-1 text-sm font-bold">
        Cuéntame algo más de tu estilo (opcional)
        <textarea rows={2} maxLength={280} value={a.note} onChange={(e) => set('note', e.target.value)}
          placeholder="Ej.: me encanta el negro y no me gustan los cuellos altos"
          className="rounded-[18px] border border-line bg-card p-3 text-sm font-normal" />
      </label>

      {error && <p role="alert" className="text-sm text-pink">{error}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="min-h-[48px] flex-1 rounded-full border-[1.5px] border-pink-soft text-sm font-semibold text-pink">Cancelar</button>
        <button type="submit" disabled={saving} className="min-h-[48px] flex-[2] rounded-full bg-btn text-base font-bold text-plum shadow-btn disabled:opacity-50">
          {saving ? 'Guardando…' : 'Guardar mi estilo'}
        </button>
      </div>
    </form>
  );
}
