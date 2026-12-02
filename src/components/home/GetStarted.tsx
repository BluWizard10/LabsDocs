import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight, faPlus} from '@fortawesome/free-solid-svg-icons';
import {VCC_ADD_REPO_URL, VCC_LISTING_URL} from '@site/src/data/packages';
import CopyField from '@site/src/components/CopyField';
import SectionHeading from './SectionHeading';

export default function GetStarted(): ReactNode {
  return (
    <section className="relative border-y border-mist-950/5 bg-mist-50/70 py-24 sm:py-32 dark:border-white/5 dark:bg-white/2">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get Started"
          title="Add to your Project"
          description="All packages are shipped in my VCC Repository for Creator Companion and ALCOM."
        />

        <ol className="mt-16 grid gap-5 lg:grid-cols-3">
          <Step number="01" title="Add the Listing">
            <p>
              Add the BluWizard LABS Repository to the Creator Companion or ALCOM by clicking below, or paste the
              listing URL under <strong className="font-semibold text-mist-800 dark:text-mist-200">Settings → Packages</strong>.
            </p>
            <CopyField value={VCC_LISTING_URL} label="Copy listing URL" className="mt-5" />
            <a
              href={VCC_ADD_REPO_URL}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300">
              <FontAwesomeIcon icon={faPlus} className="text-xs" />
              Add to VCC
            </a>
          </Step>

          <Step number="02" title="Add a Package">
            <p>
              All packages are labeled starting with BluWizard LABS. Pick the ones you want to add to install them.
            </p>
          </Step>

          <Step number="03" title="Enjoy!">
            <p>If you need information on how to use them including options and tips, browse the Docs.</p>
            <Link
              to="/docs"
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300">
              Browse the Docs
              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-xs transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Step>
        </ol>
      </div>
    </section>
  );
}

type StepProps = {number: string; title: string; children: ReactNode};

function Step({number, title, children}: StepProps): ReactNode {
  return (
    <li className="relative flex flex-col rounded-2xl bg-white p-6 shadow-xs ring-1 ring-mist-950/10 sm:p-8 dark:bg-mist-950/40 dark:ring-white/10">
      <span className="bg-linear-to-br/oklch from-brand-500 to-violet-500 bg-clip-text font-mono text-sm font-bold text-transparent">
        {number}
      </span>
      <h3 className="mt-3 font-display text-xl font-semibold text-mist-950 dark:text-white">
        {title}
      </h3>
      <div className="mt-3 flex flex-1 flex-col items-start text-sm/6 text-mist-600 dark:text-mist-400">
        {children}
      </div>
    </li>
  );
}
