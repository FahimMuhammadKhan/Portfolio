# Fahim Muhammad Khan Portfolio

A one-page React portfolio with a scroll-driven fountain pen, handwritten headings, and glass panels. The default theme is light paper. The circular header toggle switches to black and charcoal and remembers the visitor’s preference.

```sh
npm ci
npm run dev
```

Run `npm run build` to create **dist/index.html**. Open that file directly or host it as a static page. The production build embeds the fonts, portrait, video, CSS, and JavaScript. `npm run preview` serves the same build locally.

## Content and styling

- Edit `src/content.js` for the profile, case studies, studies, credentials, and contact details. The current projects are concepts. The email field enables the contact link. Add social links as `{ label, url }` and credential entries as `{ label, href }`, where `href` is optional.
- The right-side contact strips use the profile email and links. On touchscreens, tap the envelope to expand them. With no addresses configured, the preview icons lead to the Contact section. Use labels such as `LinkedIn`, `GitHub`, `Instagram`, `WhatsApp`, or `Phone` to display their matching icons.
- The portrait is a placeholder. Replace `public/images/hero-portrait.webp` or change its import in `src/content.js`. Remove the image-specific `mask` field and its import when replacing this photo, update the alt text, and remove the placeholder caption. Media in `public` is imported directly so Vite can embed it.
- Shared colors, glass treatments, and motion preferences live in `src/styles.css`. The first paint uses the theme saved in browser storage when available.

## Animation

`src/components/ink/InkText.jsx` contains the stroke guides for Allison. Headings with characters outside the guide set render as plain script. `buildTrail.js` measures the headings, glass panels, hanging icons, and seal to construct the SVG curves and scroll timeline. `InkTrail.jsx` positions the pen and `pen.js` projects its barrel, clip, and nib onto a canvas. Reduced motion shows the finished lettering and seal immediately.

On phones, each section is readable immediately and animates once as a whole. The pen traces over lighter lettering as you scroll. Desktop layouts keep individual entrance animations. `src/hooks/useScrollReveals.js` switches between these behaviors when the viewport changes.
# Portfolio
