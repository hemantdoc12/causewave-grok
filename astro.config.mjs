// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/** Per-URL lastmod (YYYY-MM-DD). Insights use datePublished; money pages use this SEO pass. */
const LASTMOD_BY_PATH = {
  '/': '2026-11-12',
  '/brand-film/': '2026-10-21',
  '/about/': '2026-09-21',
  '/services/': '2026-11-12',
  '/ai-video/': '2026-11-12',
  '/contact/': '2026-10-19',
  '/insights/': '2026-12-28',
  '/weekly/': '2026-12-28',
  '/weekly/impact-weekly/2026-10-11/': '2026-10-18',
  '/weekly/ai-health-weekly/2026-10-11/': '2026-10-18',
  '/weekly/impact-weekly/2026-10-18/': '2026-10-25',
  '/weekly/ai-health-weekly/2026-10-18/': '2026-10-25',
  '/weekly/impact-weekly/2026-10-25/': '2026-11-01',
  '/weekly/ai-health-weekly/2026-10-25/': '2026-11-01',
  '/weekly/impact-weekly/2026-11-01/': '2026-11-08',
  '/weekly/ai-health-weekly/2026-11-01/': '2026-11-08',
  '/weekly/impact-weekly/2026-11-08/': '2026-11-15',
  '/weekly/ai-health-weekly/2026-11-08/': '2026-11-15',
  '/weekly/impact-weekly/2026-11-15/': '2026-11-22',
  '/weekly/ai-health-weekly/2026-11-15/': '2026-11-22',
  '/weekly/impact-weekly/2026-11-22/': '2026-11-29',
  '/weekly/ai-health-weekly/2026-11-22/': '2026-11-29',
  '/weekly/impact-weekly/2026-11-29/': '2026-12-06',
  '/weekly/ai-health-weekly/2026-11-29/': '2026-12-06',
  '/weekly/impact-weekly/2026-12-06/': '2026-12-28',
  '/weekly/ai-health-weekly/2026-12-06/': '2026-12-28',
  '/weekly/impact-weekly/2026-12-13/': '2026-12-28',
  '/weekly/ai-health-weekly/2026-12-13/': '2026-12-28',
  '/weekly/impact-weekly/2026-12-20/': '2026-12-28',
  '/weekly/ai-health-weekly/2026-12-20/': '2026-12-28',
  '/weekly/impact-weekly/2026-12-27/': '2026-12-28',
  '/weekly/ai-health-weekly/2026-12-27/': '2026-12-28',
  '/insights/csr-ticket-size/': '2026-11-21',
  '/insights/the-agency-took-the-cheque/': '2026-10-07',
  '/insights/indias-csr-draft-against-the-major-economy-test/': '2026-11-21',
  '/insights/before-you-say-ai-can-do-it/': '2026-11-21',
  '/insights/poshan-tracker/': '2026-10-19',
  '/insights/two-nutrition-numbers/': '2026-09-21',
  '/insights/132-districts/': '2026-10-19',
  '/insights/634-down-94-up/': '2026-10-19',
  '/insights/four-states-hold-half-the-red/': '2026-10-12',
  '/insights/wasting-has-no-season/': '2026-10-19',
  '/insights/founder-story/': '2026-01-15',
  '/insights/why-indias-csr-cheque-size-wont-budge/': '2026-08-05',
  '/insights/concentrators-vs-sprayers-csr-strategies/': '2026-08-11',
  '/insights/csr-sector-ticket-league/': '2026-08-19',
  '/insights/geography-of-the-cheque-csr-states/': '2026-08-26',
  '/insights/the-12-lakh-company-csr-median/': '2026-08-31',
  '/insights/education-health-csrs-volume-machines/': '2026-09-08',
  '/insights/what-would-actually-raise-indias-csr-ticket-size/': '2026-09-10',
  '/insights/csr-ticket-size-playbook/': '2026-11-21',
  '/insights/csr-compliance-companies-act-2013/': '2026-09-08',
  '/insights/impactful-csr-programs-healthcare/': '2026-04-01',
  '/insights/measuring-csr-impact-framework/': '2026-03-01',
  '/privacy-policy/': '2026-05-29',
  '/terms-of-service/': '2026-05-29',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://causewave.in',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter(page) {
        return !page.includes('/services/ai-video');
      },
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = LASTMOD_BY_PATH[path] ?? '2026-09-08';
        item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});