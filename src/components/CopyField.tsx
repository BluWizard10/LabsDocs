import {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCheck, faCopy} from '@fortawesome/free-solid-svg-icons';

type Props = {
  value: string;
  /** Accessible name for the copy button. */
  label?: string;
  className?: string;
};

/**
 * Read-only value with a copy button. Long values scroll sideways on a thin, themed scrollbar
 * (Tailwind 4.3 scrollbar utilities). Used on the homepage and by the <VccInstall> MDX component.
 */
export default function CopyField({value, label = 'Copy to clipboard', className}: Props): ReactNode {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked (e.g. non-HTTPS); the value is still selectable.
    }
  }

  return (
    <div
      className={clsx(
        'tw-reset flex w-full items-center gap-1 rounded-xl bg-mist-950 p-1.5 pl-3.5 ring-1 ring-white/10 dark:bg-black/40',
        className,
      )}>
      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-xs whitespace-nowrap text-mist-200 select-all scrollbar-thin scrollbar-thumb-white/25 scrollbar-track-transparent">
        {value}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : label}
        className="grid size-8 shrink-0 place-items-center rounded-lg text-mist-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-500">
        <FontAwesomeIcon
          icon={copied ? faCheck : faCopy}
          className={copied ? 'text-emerald-400' : undefined}
        />
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  );
}
