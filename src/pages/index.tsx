import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/home/Hero';
import PackageGrid from '@site/src/components/home/PackageGrid';
import GetStarted from '@site/src/components/home/GetStarted';
import CallToAction from '@site/src/components/home/CallToAction';

/**
 * Homepage. Styled entirely with Tailwind CSS v4 (see src/css/custom.css for the theme).
 * `tw-reset` clears Infima's default margins, list bullets and link colors inside this page,
 * so the utilities start from a clean slate. Package content lives in src/data/packages.ts.
 */
export default function Home(): ReactNode {
  return (
    <Layout description="Official documentation of assets, utilities, and scripts for Unity and VRChat.">
      <main className="tw-reset overflow-x-clip font-sans text-mist-700 antialiased dark:text-mist-300">
        <Hero />
        <PackageGrid />
        <GetStarted />
        <CallToAction />
      </main>
    </Layout>
  );
}
