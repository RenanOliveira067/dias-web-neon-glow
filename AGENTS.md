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

- Keep the Home opening composition scoped to `.home-intro` styles with normal-flow title and description; this reserves central space without changing shared section layouts or risking overlap.
- Keep registry visual effects in their own components with adjacent TypeScript declarations; mount GradientASCII as an isolated Home background so the original renderer does not change content flow or block interactions.
- Services render a desktop tab list + panel (lg and up) and a mobile single-open accordion from the same `services` array, toggled by CSS; keeps one data source and accessible semantics per layout.
- Projects render a CSS scroll-snap carousel with dot indicators below md and the 3-column grid from md up, from the same list; no carousel library needed.
