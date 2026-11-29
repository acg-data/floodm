// Playwright is not a dependency of this project: it has to be on the machine
// (see "Check before you ship" in the README). Loading it the way `require`
// does finds a global install or one on NODE_PATH as well as a local one, so the
// QA scripts run the same on a laptop and in a cloud session.
import { createRequire } from 'node:module';
export const { chromium } = createRequire(import.meta.url)('playwright');
