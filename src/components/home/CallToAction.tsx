import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight} from '@fortawesome/free-solid-svg-icons';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {GITHUB_URL} from '@site/src/data/packages';

export default function CallToAction(): ReactNode {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-950 px-6 py-20 text-center shadow-2xl shadow-brand-950/30 ring-1 ring-white/10 sm:px-16 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-grid text-white/6 [--grid-size:2.5rem] mask-b-from-10% mask-b-to-90%"
          />
          <div
            aria-hidden="true"
            className="absolute -top-80 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-conic/oklch from-brand-500 via-violet-500 to-brand-500 opacity-40 blur-3xl"
          />

          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand-300 uppercase">
            Fresh from the LABS
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight text-balance text-white font-stretch-semi-expanded text-shadow-lg text-shadow-brand-950/50 sm:text-5xl">
            Build something you&apos;re proud of.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg/8 text-pretty text-brand-100/80">
            Everything here is free and open source under the MIT license. Start with the docs, or
            dig into the source on GitHub.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/docs"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 shadow-lg transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Browse the docs
              <FontAwesomeIcon
                icon={faArrowRight}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href={GITHUB_URL}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <FontAwesomeIcon icon={faGithub} className="text-base" />
              BluWizard10 on GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
