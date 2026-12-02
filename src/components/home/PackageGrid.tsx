import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight, faBoxOpen} from '@fortawesome/free-solid-svg-icons';
import {packages, VCC_LISTING_PAGE, type Package} from '@site/src/data/packages';
import SectionHeading from './SectionHeading';

export default function PackageGrid(): ReactNode {
  return (
    <section id="packages" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="The toolkit"
          title="Everything in the LABS"
          description="Every package has its own guide. Pick one to jump straight into its docs."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            // Each card is a container, so it lays itself out by its own width (@md:...)
            // rather than the viewport's. Wide cards put the icon beside the text.
            <li key={pkg.to} className="@container">
              <PackageCard pkg={pkg} />
            </li>
          ))}
          <li className="@container">
            <ListingCard />
          </li>
        </ul>
      </div>
    </section>
  );
}

function PackageCard({pkg}: {pkg: Package}): ReactNode {
  return (
    <Link
      to={pkg.to}
      className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl bg-white p-6 shadow-xs ring-1 ring-mist-950/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10 hover:ring-brand-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 @md:flex-row @md:items-start dark:bg-white/3 dark:ring-white/10 dark:hover:bg-white/5 dark:hover:ring-brand-400/40">
      {/* Corner glow that fades in on hover. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-radial from-brand-500/20 to-transparent to-70% opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <span
        className={clsx(
          'grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br/oklch text-xl text-white shadow-lg inset-ring inset-ring-white/20',
          pkg.accent,
        )}>
        <FontAwesomeIcon icon={pkg.icon} />
      </span>

      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="font-display text-lg font-semibold text-mist-950 dark:text-white">
            {pkg.name}
          </h3>
          <span className="rounded-full bg-mist-950/5 px-2 py-0.5 font-mono text-[11px] font-medium text-mist-600 dark:bg-white/10 dark:text-mist-300">
            {pkg.tag}
          </span>
        </div>
        <p className="mt-2 text-sm/6 text-mist-600 dark:text-mist-400">{pkg.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          Read the guide
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-xs transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

/** Dashed "there's more" card that points at the full VCC listing. */
function ListingCard(): ReactNode {
  return (
    <Link
      href={VCC_LISTING_PAGE}
      className="group flex h-full flex-col gap-5 rounded-2xl border border-dashed border-mist-950/15 p-6 transition duration-300 hover:border-brand-500/50 hover:bg-brand-500/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 @md:flex-row @md:items-start dark:border-white/15 dark:hover:border-brand-400/50">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist-950/5 text-xl text-mist-500 transition-colors group-hover:text-brand-600 dark:bg-white/5 dark:text-mist-400 dark:group-hover:text-brand-400">
        <FontAwesomeIcon icon={faBoxOpen} />
      </span>
      <div className="flex flex-1 flex-col">
        <h3 className="font-display text-lg font-semibold text-mist-950 dark:text-white">
          More in the listing
        </h3>
        <p className="mt-2 text-sm/6 text-mist-600 dark:text-mist-400">
          The VCC listing carries a few more packages that don&apos;t have guides here yet.
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          Browse vpm.bluwizard.net
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-xs transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
