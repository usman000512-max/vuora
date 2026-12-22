import { WORD, TRI, TAG } from '@/lib/logo';
import { Pic } from './Pic';

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 945 140" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d={WORD} />
      <path className="tri" d={TRI} />
    </svg>
  );
}

export function Logo() {
  return (
    <>
      <Pic name="mark" alt="" sizes="80px" priority className="logo-mark" />
      <span className="logo-words">
        <Wordmark />
        <svg viewBox="0 0 900 55" aria-hidden="true" focusable="false">
          <path fill="currentColor" fillRule="evenodd" d={TAG} />
        </svg>
      </span>
    </>
  );
}
