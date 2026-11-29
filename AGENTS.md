# Timra website

Use this repository for the public Astro site. Start with [the brand audit](docs/brand-audit.md) and [the release guide](README.md).

- Use `timra-website-development`, `timra-technical-seo`, `timra-content-publishing` and `timra-web-performance-audit` for their corresponding tasks. These project skills complement the existing Timra production roles and evidence rules.
- Keep business and customer evidence outside this repository. Publish redacted derivatives only after they pass the Timra evidence and release review. Label illustrations and avoid invented results or social proof.
- Keep production static and portable. Run `npm run check` and the checks described in the relevant skill before calling a change ready. If Astro cannot be installed, `npm run preview:offline` renders the same page data and templates for local review and has its own verification mode.
