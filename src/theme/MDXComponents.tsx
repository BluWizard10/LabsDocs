import MDXComponents from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {Card, CardGrid} from '@site/src/components/mdx/Card';
import Badge from '@site/src/components/mdx/Badge';
import Steps from '@site/src/components/mdx/Steps';
import VccInstall from '@site/src/components/mdx/VccInstall';
import PackageCards from '@site/src/components/mdx/PackageCards';

/**
 * Components available in every .md/.mdx file without an import.
 * See docs/style-guide.mdx (visible with `yarn start`) for examples of each.
 */
export default {
  ...MDXComponents,
  Tabs,
  TabItem,
  Card,
  CardGrid,
  Badge,
  Steps,
  VccInstall,
  PackageCards,
};
