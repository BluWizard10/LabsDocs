import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowRight, faCheck, faCopy, faPlus} from '@fortawesome/free-solid-svg-icons';
import {VCC_ADD_REPO_URL, VCC_LISTING_URL} from '@site/src/data/packages';
import SectionHeading from './SectionHeading';

export default function GetStarted(): ReactNode {
  return (
    <section className="relative border-y border-mist-950/5 bg-mist-50/70 py-24 sm:py-32 dark:border-white/5 dark:bg-white/2">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get started"
          title="Up and running in three steps"
          description="Every package ships through the BluWizard LABS listing for the VRChat Creator Companion."
        />

        <ol className="mt-16 grid gap-5 lg:grid-cols-3">
          <Step number="01" title="Add the listing">
            <p>
              Add the BluWizard LABS repository to the Creator Companion in one click, or paste the
              listing URL under <strong className="font-semibold text-mist-800 dark:text-mist-200">Settings → Packages</strong>.
            </p>
            <CopyField value={VCC_LISTING_URL} />
            <a
              href={VCC_ADD_REPO_URL}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300">
              <FontAwesomeIcon icon={faPlus} className="text-xs" />
              Add to VCC
            </a>
          </Step>

          <Step number="02" title="Add a package">
            <p>
              Open your project in the Creator Companion, find the BluWizard LABS package you
              need, and add it. VCC keeps it updated from then on.
            </p>
          </Step>

          <Step number="03" title="Follow the guide">
            <p>Each package has a guide here covering setup, options, and tips.</p>
            <Link
              to="/docs"
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300">
              Browse the docs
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

/** Read-only URL with a copy button. Long values scroll sideways on a thin, themed scrollbar. */
function CopyField({value}: {value: string}): ReactNode {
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
      // Clipboard access can be blocked (e.g. non-HTTPS); the URL is still selectable.
    }
  }

  return (
    <div className="mt-5 flex w-full items-center gap-2 rounded-xl bg-mist-950 p-1.5 pl-4 ring-1 ring-white/10 dark:bg-black/40">
      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-[13px] whitespace-nowrap text-mist-200 select-all scrollbar-thin scrollbar-thumb-white/25 scrollbar-track-transparent">
        {value}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy listing URL'}
        className="grid size-8 shrink-0 place-items-center rounded-lg text-mist-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-500">
        <FontAwesomeIcon icon={copied ? faCheck : faCopy} className={copied ? 'text-emerald-400' : undefined} />
      </button>
    </div>
  );
}
