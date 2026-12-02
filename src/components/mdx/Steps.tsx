import type {ReactNode} from 'react';

/**
 * Turns a plain numbered list into a vertical timeline (styles in src/css/site/mdx.css).
 * Leave blank lines around the list so MDX parses it as markdown:
 *
 *   <Steps>
 *
 *   1. **Add the listing**
 *
 *      Open VCC and add the BluWizard LABS repository.
 *
 *   2. **Add the package**
 *
 *   </Steps>
 */
export default function Steps({children}: {children: ReactNode}): ReactNode {
  return <div className="steps">{children}</div>;
}
