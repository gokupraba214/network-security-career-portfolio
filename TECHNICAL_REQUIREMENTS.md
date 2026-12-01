# Technical Requirements

## Proposed stack

Subject to review at implementation time:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide icons
- Framer Motion only for restrained, accessible motion
- Git/GitHub
- Render as a possible future hosting platform

Use current stable versions when starting implementation and consult official documentation.

## Architecture

A portfolio site does not require a backend or database unless a concrete need appears. Prefer a static or server-rendered, content-driven Next.js application.

Suggested structure:

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  navigation/
  sections/
  cards/
  evidence/
  ui/
content/
  portfolio.ts
  career-paths.ts
  development-plan.ts
public/
  evidence/
    education/
    certifications/
    projects/
    professional-experience/
  images/
```

Keep content separate from reusable UI components. Use typed data structures for career pathways, skill groups, milestones and evidence items.

## Required functionality

- Responsive single-page portfolio with anchor navigation.
- Academic/about section.
- Three career-pathway profiles and comparison.
- Selected Cloud Engineer career section explaining network-security relevance.
- Future trends with citations and publication dates.
- Transferable skills and competency gaps.
- Realistic career-development timeline.
- Personal reflection.
- Supporting evidence gallery and references.
- Working GitHub, LinkedIn, Coursera and source links.
- Accessible mobile navigation.

No contact form is required. Do not expose a personal email or phone number unless the owner explicitly opts in.

## Accessibility

- Semantic HTML landmarks and headings.
- Keyboard-accessible links, buttons and menus.
- Visible focus styles and reduced-motion support.
- Adequate contrast and useful alt text.
- No important information conveyed only by colour or animation.

## SEO and performance

- Meaningful page title and description.
- Open Graph metadata without fabricated social imagery.
- Properly licensed or original favicon/visuals.
- Optimised local images.
- Avoid unnecessary client components and animation dependencies.

## Quality checks

Before declaring the site ready:
- Install dependencies.
- Run lint and TypeScript type checking.
- Run a production build.
- Test mobile and desktop layouts.
- Test navigation, external links and keyboard use.
- Check reduced-motion behaviour.
- Confirm every citation supports the claim it accompanies.
- Review all factual claims against the planning documents.
- Check evidence files for privacy/confidentiality.

## Deployment

Deployment is future work, not a current requirement. The owner has a tight academic schedule and has not committed to immediately deploying this portfolio or their personal API testing project.

If deploying later, verify current Render support and Next.js hosting requirements. Never commit secrets. Add the public URL to README only after deployment succeeds.

## VS Code coding-agent instructions

1. Read all Markdown planning documents before editing code.
2. Preserve all eight assignment components.
3. Maintain factual accuracy; do not invent facts, awards, evidence or citations.
4. Leave clearly labelled placeholders for missing information.
5. Implement incrementally and explain key architecture decisions.
6. Run lint, typecheck and production build; report actual results.
