import type {ReactNode} from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
};

export default function SectionHeading({eyebrow, title, description}: Props): ReactNode {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-mist-950 font-stretch-semi-expanded sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg/8 text-pretty text-mist-600 dark:text-mist-400">
          {description}
        </p>
      )}
    </div>
  );
}
