# Metadata and structured-data audit

- Shared canonical origin comes from `src/config/siteOrigin.ts`. Public layout defaults supply route-specific metadata pending supplied copy. Existing approved page metadata takes precedence. Verify actual final title and description uniqueness and correct canonical paths after route hydration.
- Removed Event JSON-LD from the legacy award template. About page Organization publisher uses the programme host. Profile inference, older layouts and protected route metadata require additional review.
- The sitemap generator uses an explicit approved list, award catalogue and canonical regional registry. The redirect generator reads confirmed aliases and the route declarations. Generated artifacts were intentionally not updated during the execution hold.
- Check all OG and Twitter cards, descriptions, JSON-LD, preview-domain remnants, linked imagery, social caches and alternate-language URLs in isolated QA. Confirm which legacy pages warrant indexing and review protected diffs.
