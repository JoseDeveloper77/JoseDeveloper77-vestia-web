import { useEffect, useRef } from 'react';

interface Props {
  title: string;
  onBack?: () => void;
}

export function TopBar({ title, onBack }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <div className="flex min-h-14 items-center justify-between pt-1.5">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="flex h-11 w-11 items-center justify-center rounded-full"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      ) : (
        <span className="w-11" />
      )}
      <h1 ref={heading} tabIndex={-1} className="text-[19px] font-bold outline-none">
        {title}
      </h1>
      <span className="w-11" />
    </div>
  );
}
