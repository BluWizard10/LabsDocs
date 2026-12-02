import type {CSSProperties, ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight, faCheck, faPlus} from '@fortawesome/free-solid-svg-icons';
import {packages, VCC_ADD_REPO_URL} from '@site/src/data/packages';

export default function Hero(): ReactNode {
  return (
    <section className="relative isolate overflow-hidden">
      <Backdrop />

      <div className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-20 px-6 pt-20 pb-24 sm:pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:px-8 lg:pt-32 lg:pb-36">
        {/* Copy. `starting:` styles are where the transition starts on first render (@starting-style). */}
        <div className="max-w-2xl transition duration-700 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 py-1 pr-3 pl-1 text-sm font-medium text-mist-700 shadow-xs ring-1 ring-mist-950/10 backdrop-blur-sm dark:bg-white/5 dark:text-mist-300 dark:ring-white/10">
            <span className="rounded-full bg-brand-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
              MIT
            </span>
            Free &amp; open source, every package
          </p>

          <h1 className="mt-6 font-display text-5xl/[1.05] font-bold tracking-tight text-balance text-mist-950 font-stretch-semi-expanded sm:text-6xl/[1.05] dark:text-white">
            Creator tools for{' '}
            <span className="bg-linear-to-r/oklch from-brand-600 via-sky-500 to-violet-600 bg-clip-text text-transparent dark:from-brand-400 dark:via-sky-300 dark:to-violet-400">
              Unity &amp; VRChat
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg/8 text-pretty text-mist-600 dark:text-mist-300">
            Official documentation for every BluWizard LABS package: editor enhancements, shader
            presets, avatar systems, and Udon templates. All installable from the VRChat Creator
            Companion.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/docs"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 inset-ring inset-ring-white/15 transition hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500">
              Read the docs
              <FontAwesomeIcon
                icon={faArrowRight}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            {/* A plain <a>: Docusaurus' <Link> would open the vcc:// handoff in a blank new tab. */}
            <a
              href={VCC_ADD_REPO_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-white/80 px-5 py-3 text-sm font-semibold text-mist-900 shadow-sm ring-1 ring-mist-950/10 backdrop-blur-sm transition hover:bg-white hover:ring-mist-950/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:bg-white/5 dark:text-white dark:ring-white/15 dark:hover:bg-white/10">
              <FontAwesomeIcon icon={faPlus} className="text-brand-600 dark:text-brand-400" />
              Add to VCC
            </a>
          </div>
        </div>

        <ListingPanel />
      </div>
    </section>
  );
}

/**
 * Line grid faded out with a radial mask, plus two soft brand glows. The whole layer fades out
 * at the bottom (mask-b-*) so the glows never end on the section's hard edge.
 */
function Backdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 mask-b-from-60% mask-b-to-100%">
      <div className="absolute inset-0 bg-grid text-mist-950/6 [--grid-size:3.5rem] mask-radial-from-0% mask-radial-to-70% mask-radial-at-top dark:text-white/5" />
      <div className="absolute -top-56 left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-radial from-brand-500/25 to-transparent to-70% blur-2xl dark:from-brand-600/35" />
      <div className="absolute top-40 -right-40 size-[32rem] rounded-full bg-conic/oklch from-violet-500/20 via-sky-400/20 to-violet-500/20 blur-3xl" />
    </div>
  );
}

/**
 * A decorative, tilted "package listing" window. It sits in 3D space (perspective + rotate-x/y)
 * and flattens out on hover. Hidden from screen readers: the package grid below has the real links.
 */
function ListingPanel(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-lg perspective-distant transition delay-150 duration-1000 ease-out starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none lg:max-w-none">
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-linear-to-tr/oklch from-brand-600/25 via-violet-500/15 to-sky-400/25 blur-3xl" />

      <div className="relative transform-3d rotate-x-8 -rotate-y-14 rotate-z-1 transition-transform duration-700 ease-out hover:rotate-x-0 hover:rotate-y-0 hover:rotate-z-0 motion-reduce:transition-none">
        <div className="rounded-2xl bg-white/80 p-2 shadow-2xl shadow-brand-950/20 ring-1 ring-mist-950/10 backdrop-blur-xl dark:bg-mist-900/70 dark:shadow-black/50 dark:ring-white/10">
          <div className="flex items-center gap-1.5 px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-mist-300 dark:bg-mist-700" />
            <span className="size-2.5 rounded-full bg-mist-300 dark:bg-mist-700" />
            <span className="size-2.5 rounded-full bg-mist-300 dark:bg-mist-700" />
            <span className="ml-3 truncate font-mono text-xs text-mist-500 dark:text-mist-400">
              vpm.bluwizard.net
            </span>
          </div>

          <div className="overflow-hidden rounded-xl bg-mist-50 ring-1 ring-mist-950/5 dark:bg-mist-950/70 dark:ring-white/5">
            <div className="flex items-center justify-between gap-4 border-b border-mist-950/5 px-4 py-3 dark:border-white/5">
              <p className="truncate font-display text-sm font-semibold text-mist-900 dark:text-white">
                BluWizard LABS Repository
              </p>
              <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {packages.length} documented
              </span>
            </div>

            <ul className="divide-y divide-mist-950/5 dark:divide-white/5">
              {packages.map((pkg, i) => (
                <li
                  key={pkg.to}
                  style={{'--i': i} as CSSProperties}
                  className="flex items-center gap-3 px-4 py-3 transition delay-[calc(300ms+var(--i)*80ms)] duration-500 ease-out starting:translate-x-3 starting:opacity-0 motion-reduce:transition-none">
                  <span
                    className={clsx(
                      'grid size-9 shrink-0 place-items-center rounded-lg bg-linear-to-br/oklch text-sm text-white shadow-md inset-ring inset-ring-white/20',
                      pkg.accent,
                    )}>
                    <FontAwesomeIcon icon={pkg.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-mist-900 dark:text-white">
                      {pkg.name}
                    </span>
                    <span className="block truncate text-xs text-mist-500 dark:text-mist-400">
                      {pkg.tag}
                    </span>
                  </span>
                  <span className="rounded-md bg-brand-600/10 px-2 py-1 font-mono text-[11px] font-semibold text-brand-700 dark:bg-brand-400/10 dark:text-brand-300">
                    + Add
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Floating chips, pushed toward the viewer along the Z axis. */}
        <div className="absolute -top-5 -left-3 translate-z-16 sm:-left-8">
          <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-mist-800 shadow-xl ring-1 ring-mist-950/10 motion-safe:animate-float dark:bg-mist-800 dark:text-white dark:ring-white/10">
            <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-[10px] text-white">
              <FontAwesomeIcon icon={faCheck} />
            </span>
            MIT licensed
          </div>
        </div>
        <div className="absolute -right-3 -bottom-5 translate-z-24 sm:-right-6">
          <div className="rounded-xl bg-brand-600 px-3 py-2 font-mono text-xs font-semibold text-white shadow-xl shadow-brand-600/30 inset-ring inset-ring-white/20 [animation-delay:-3.5s] motion-safe:animate-float">
            VCC ready
          </div>
        </div>
      </div>
    </div>
  );
}
