import type {ReactNode} from 'react';
import clsx from 'clsx';

const tones = {
  brand: 'bg-brand-500/10 text-brand-700 ring-brand-500/25 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/25',
  neutral: 'bg-mist-950/5 text-mist-700 ring-mist-950/10 dark:bg-white/8 dark:text-mist-300 dark:ring-white/15',
  success: 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/25',
  warning: 'bg-amber-400/15 text-amber-800 ring-amber-500/30 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/25',
  danger: 'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/25',
} as const;

type Props = {
  tone?: keyof typeof tones;
  children: ReactNode;
};

/** Small inline label: <Badge tone="success">Udon</Badge>, <Badge tone="warning">Beta</Badge>. */
export default function Badge({tone = 'brand', children}: Props): ReactNode {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2 py-0.5 align-middle font-mono text-[0.7rem] font-semibold whitespace-nowrap ring-1 ring-inset',
        tones[tone],
      )}>
      {children}
    </span>
  );
}
