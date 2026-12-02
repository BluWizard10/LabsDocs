import {isValidElement, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight} from '@fortawesome/free-solid-svg-icons';

type CardProps = {
  title: ReactNode;
  /** Internal route ("/docs/udon") or external URL. Without it the card is static. */
  href?: string;
  /** A Font Awesome icon (`icon={faCode}`), an emoji, or any element. */
  icon?: IconDefinition | ReactNode;
  /** Tailwind gradient classes for the icon tile, e.g. "from-emerald-400 to-teal-600". */
  accent?: string;
  children?: ReactNode;
};

function isFontAwesome(icon: unknown): icon is IconDefinition {
  return !!icon && typeof icon === 'object' && !isValidElement(icon) && 'iconName' in icon;
}

/**
 * A card for MDX pages. With `href` it's a link that lifts and glows on hover.
 *
 *   <Card title="Udon Templates" href="/docs/udon" icon={faCode}>
 *     Ready-made Udon scripts.
 *   </Card>
 */
export function Card({title, href, icon, accent, children}: CardProps): ReactNode {
  const body = (
    <>
      {icon != null && (
        <span
          className={clsx(
            'grid size-10 shrink-0 place-items-center rounded-lg bg-linear-to-br/oklch text-base text-white shadow-md inset-ring inset-ring-white/20',
            accent ?? 'from-brand-400 to-brand-700 shadow-brand-600/25',
          )}>
          {isFontAwesome(icon) ? <FontAwesomeIcon icon={icon} /> : icon}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-display text-base font-semibold text-mist-950 dark:text-white">
          {title}
        </span>
        {children != null && (
          <div className="mt-1 text-sm/6 text-mist-600 dark:text-mist-400">{children}</div>
        )}
        {href && (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
            {href.startsWith('http') ? 'Open' : 'Read more'}
            <FontAwesomeIcon
              icon={faArrowRight}
              className="text-xs transition-transform group-hover:translate-x-1"
            />
          </span>
        )}
      </div>
    </>
  );

  const base =
    'tw-reset group relative flex h-full gap-4 rounded-xl bg-white p-5 shadow-xs ring-1 ring-mist-950/8 dark:bg-white/3 dark:ring-white/8';

  if (!href) {
    return <div className={base}>{body}</div>;
  }
  return (
    <Link
      to={href}
      className={clsx(
        base,
        'transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-600/5 hover:ring-brand-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:hover:ring-brand-400/40',
      )}>
      {body}
    </Link>
  );
}

type CardGridProps = {
  /** Columns on wide screens. */
  cols?: 2 | 3;
  children: ReactNode;
};

/** Responsive grid for <Card>s. */
export function CardGrid({cols = 2, children}: CardGridProps): ReactNode {
  return (
    <div
      className={clsx(
        'my-6 grid gap-4',
        cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
      )}>
      {children}
    </div>
  );
}
