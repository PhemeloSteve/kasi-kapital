# Accessibility checks

The browser tests run **axe**, an automated accessibility checker, over the public pages and over the pages
of a supporter, a founder and an administrator (`e2e/10-accessibility.spec.ts`). It checks WCAG 2.1 levels A
and AA: colour contrast, form labels, headings, names for buttons and links, and similar.

## Running it

It runs with the rest of the browser tests (`npm run e2e`). To run only this file:

```bash
npm run e2e -- e2e/10-accessibility.spec.ts
```

A failure lists each problem as `page: rule [how bad] what is wrong (elements, first: where)`. Fix the page.
If a rule truly cannot apply to a page, add it to `ACCEPTED` in the spec with the reason, so the exception is
visible in review.

## What automated checks cannot tell you

Axe finds roughly a third of the problems people hit. Also check by hand, now and then:

- **Keyboard only:** every page can be used with Tab, Shift+Tab, Enter and Space, in a sensible order, and you
  can always see where focus is (the site draws a ring on every focused control).
- **A screen reader:** form errors are announced, and focus moves to the message after a mistake (the sign-in
  and sign-up forms do this, and a browser test checks it).
- **Zoom to 200%** and a phone-width window: nothing is cut off or overlaps.
- **Reduced motion:** the site turns animations off for people who ask their device to.

Colours of the design (text on the green and cream backgrounds) were checked against the 4.5:1 contrast rule
when this was added; the smallest ratio was 4.55:1.
