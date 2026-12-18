<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep link-in-bio styling scoped to its own tokens and `.links-editorial` selectors, and load its fonts in the leaf route head; this prevents changes leaking into the main portfolio.
- Scope portfolio presentation to `.home-editorial` and its tokens, with fonts loaded by the home leaf head, so /links stays unchanged.
- Use FixedScale's responsive presentation mode for the editorial home while retaining its shared single-active-video provider; this preserves player coordination without scaling mobile text.
- Use EditorialTitle for home section headings so italic highlights remain consistent without changing section content.
- Keep investment totals and video quantities in the browser-safe investments module; derive per-video amounts from these values so mobile tabs and desktop cards cannot diverge.
- Keep campaign proof in ResultsSection with scoped home styles and an accessible image dialog; this preserves the original screenshot and isolates interactions from portfolio video playback.
- Keep page-specific SEO and JSON-LD in leaf route heads, with absolute public-origin URLs and a share-sized rendition of the cover; this preserves initial-HTML discovery without changing visible content.
- Serve the explicitly requested two-page sitemap as public/sitemap.xml, preserving its content-change dates rather than using build dates; this keeps the response XML and independent of SPA rendering.
