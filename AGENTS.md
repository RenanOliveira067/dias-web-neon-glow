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

- Scope the Home split layout and background to `.home-intro`; normal-flow copy and character prevent overlap on small screens.
- Keep unused registry effects isolated; Home uses an asset-backed background rather than mounting their renderers, avoiding unnecessary WebGL work.
- Services render a desktop tab list + panel (lg and up) and a mobile single-open accordion from the same `services` array, toggled by CSS; keeps one data source and accessible semantics per layout.
- Projects use one configurable list and native CSS scroll-snap at all sizes (three/two/one-peek cards), with controls derived from visible count; avoids extra carousel dependencies.

- Home sections expose stable hash IDs; shared navigation targets Home hashes while existing standalone pages remain accessible.
- About and FAQ are reusable sections in the existing sections module; FAQ is single-open with accessible controls.
- Every project in `src/config/projects.ts` links to a real published demo; never fabricate destination links. Covers live in `src/assets/projects` as 1200x900 WebP built from real screenshots of each demo.
