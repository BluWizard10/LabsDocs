import type {ReactNode} from 'react';
import {packages} from '@site/src/data/packages';
import {Card, CardGrid} from './Card';

/** Every package from src/data/packages.ts as a grid of link cards. */
export default function PackageCards(): ReactNode {
  return (
    <CardGrid>
      {packages.map((pkg) => (
        <Card key={pkg.to} title={pkg.name} href={pkg.to} icon={pkg.icon} accent={pkg.accent}>
          {pkg.description}
        </Card>
      ))}
    </CardGrid>
  );
}
