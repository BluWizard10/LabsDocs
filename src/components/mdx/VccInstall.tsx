import type {ReactNode} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faPlus} from '@fortawesome/free-solid-svg-icons';
import CopyField from '@site/src/components/CopyField';
import {VCC_ADD_REPO_URL, VCC_LISTING_URL} from '@site/src/data/packages';

/**
 * Install panel for package pages: one-click "Add to VCC" plus the listing URL to copy.
 *
 *   <VccInstall name="Enhanced Hierarchy" />
 */
export default function VccInstall({name}: {name?: string}): ReactNode {
  return (
    <div className="tw-reset relative isolate my-6 overflow-hidden rounded-2xl bg-brand-950 p-6 text-white shadow-xl shadow-brand-950/20 ring-1 ring-white/10">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-conic/oklch from-brand-500 via-violet-500 to-brand-500 opacity-40 blur-3xl"
      />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-brand-300 uppercase">
            Install with VCC
          </p>
          <p className="mt-1 font-display text-lg font-semibold">
            Add the BluWizard LABS listing
          </p>
          <p className="mt-1 text-sm/6 text-brand-100/80">
            Then add {name ? <strong className="font-semibold text-white">{name}</strong> : 'this package'}{' '}
            to your project from the Creator Companion.
          </p>
        </div>
        <a
          href={VCC_ADD_REPO_URL}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-brand-950 shadow-sm transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <FontAwesomeIcon icon={faPlus} className="text-brand-600" />
          Add to VCC
        </a>
      </div>
      <CopyField value={VCC_LISTING_URL} label="Copy listing URL" className="mt-5" />
    </div>
  );
}
