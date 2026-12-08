# Journal project handover

**Snapshot dated 2026-12-08 (Asia/Kathmandu)**

The checkout is `D:\Vsc\Journal` on branch `main` at `b04c9ac` (`Initial commit`, dated 2026-12-06).

This handover describes the **working tree**, including modified, moved, and untracked files. A checkout at `b04c9ac` alone does not contain the current app. No changes were staged when inspected. Git status showed `main...origin/main` against the locally recorded tracking ref. The remote, live deployment, and hosting settings were not queried.

The record draws on the checkout, tracked and untracked file lists, staged and unstaged Git comparisons, local commit history, this session’s implementation and verification results, and relevant earlier Journal notes. Checks are labelled **verified during this handover**, **verified earlier in this session**, or **reported or unverified**.

## 1. Start here

Journal is a local-first illustrated reading and reflection app. The content is aimed at someone looking for a quiet place to read about grief, care, and raising a child through difficult days, then write for themselves. The site header says **Paperback**. The Home headline, browser title after React loads, and print title come from `site.title` in `client/data/site.ts` and currently say **Fuck Happiness**. The footer still labels the site **A Quiet Season · Sample edition** and the author credit is sample copy.

This is a React 18 and TypeScript single-page app. Vite 8 builds it, React Router DOM 7 handles browser URLs, and Tailwind CSS 4 with PostCSS handles styling. The UI also uses Radix, Lucide, and Vitest. `package.json` and `pnpm-lock.yaml` describe the actual tooling. `AGENTS.md` still describes a fuller Fusion Starter with Express, older tooling versions, and a production start script. This checkout currently has no Express server folder, API routes, database, sign-in, cloud sync, or production `start` script. Vite serves the frontend in development. The built app is static and requires an SPA fallback for direct route loads on the host.

A visitor can open **Home → Start reading → Contents**, choose a chapter, and use **Write a reflection** to open that chapter’s Journal prompt. Under **Readers** they can create and switch between local reader profiles. **Editor** personalizes the active reader’s copy without changing the source text. **Print** previews that reader’s version and offers printable chapter notes and writing lines. **Stories** provides sample reading, session-only reactions, and a preview of a typed story. **Help** contains sample listings with placeholder contacts.

The four chapter rows are real entries in `client/data/chapters.ts`. Chapters I and III have prose. Chapters II and IV have titles, captions, and prompts, and display “This chapter is coming soon.” where their prose would be. The opening note and Closing are present. This is a local sample edition with a working read, write, edit, and print flow. Story publishing and live help contacts are still absent.

## 2. Run it on Windows

### Setup for a new contributor

Open a normal PowerShell in the checkout. The locked package manager is pnpm **10.14.0**. `.mise.toml` pins Node **22.23.4** and pnpm **10.14.0**. Installed Vite 8.3.8 declares a Node requirement of `^20.19.0 || >=22.12.0`. The Windows shell used for this handover ran Node **26.13.0** and npm **11.20.0**.

```powershell
Set-Location -LiteralPath 'D:\Vsc\Journal'
node --version
pnpm.cmd --version
pnpm.cmd install --frozen-lockfile
pnpm.cmd run dev
```

The install line is the intended locked setup command for a working pnpm 10.14.0 installation. A fresh install was **not verified** here. Dependencies were already present. On this machine the first `pnpm.cmd` in PATH points to a missing Corepack entry point. A second launcher reported **12.18.0** and could not use the project-pinned version because opening its store operation lock returned **Access is denied (os error 5)**. This is separate from the Vite cache problem below. Use a working installation of the pinned pnpm version for dependency installation. The npm commands below run this checkout’s already-installed scripts without relying on the broken pnpm shim.

```powershell
Set-Location -LiteralPath 'D:\Vsc\Journal'
npm.cmd run dev
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
```

Run the development command in its own terminal. Open the **Local** URL Vite prints, normally `http://localhost:8080/`. `vite.config.ts` configures port `8080` and does not set `strictPort`, so check the printed URL if the port is busy. Press **Ctrl+C** in the terminal that started Vite. If the terminal is unavailable, inspect `netstat -ano -p tcp | Select-String ':8080'` and confirm the owning PID and its project before stopping that specific server. PIDs from earlier checks should never be reused. As of the handover, an existing Node listener on `8080` responded. It was left running. The handover did not establish who launched it.

The production output is `dist/spa/`. `netlify.toml` builds with npm and configures a wildcard fallback to `/index.html`. The **untracked** `vercel.json` uses `pnpm run build`, `dist/spa`, an SPA rewrite, and security headers. A prior troubleshooting record reports `[NEXT_NO_VERSION] No Next.js version detected` in Vercel, consistent with the wrong framework preset. The current dashboard preset and deployment outcome are unknown. If reviewing hosting later, use **Vite** and the current output directory, not a Next.js preset or the historical advice to publish bare `dist`.

### Machine history — Vite restart EPERM

- The user reported an `EPERM` while removing `node_modules/.vite-journal/deps` on restart and also reported the failure under `.vite-cache/deps`. The configured path already pointed to `.vite-cache` when this session first inspected `vite.config.ts`. The source config and `.gitignore` already had their cache-related edits. The origin of those edits and of the earlier cache path is unknown.
- On the first requested test, port `8080` was free. Two sequential `npm.cmd run dev` starts under Codex used the same `.vite-cache`. Both served the app. After the restart the app, stylesheet, cropped cover, and cached React dependency returned HTTP 200. The first process was stopped by its confirmed PID when the automation terminal’s Ctrl+C did not stop it. The second process was left running and was stopped later at the user’s request. Port `8080` was free at that stop check. This was a normal restart, without forcing a cache rebuild.
- The user then reported that both `npm run dev` and `npm.cmd run dev` still reached Vite and failed with `EPERM: operation not permitted, rmdir 'D:\Vsc\Journal\.vite-cache\deps'` in normal PowerShell. Codex was running as the separate non-elevated Windows account `Bhawana_Pc\CodexSandboxOffline`, not as the regular `Bhawana_Pc\bhawa` account. The cache directory, `deps`, and the sampled `_metadata.json` were owned by the Codex account at diagnosis. Their ACLs gave Codex delete access and did not grant the ordinary user delete access inside the cache. Opening all 37 cache entries for DELETE access under Codex produced no sharing violations at that snapshot. This did not rule out a transient lock at the earlier failure time.
- The repair added an explicit inheritable **Modify** grant for `Bhawana_Pc\bhawa` on `D:\Vsc\Journal\.vite-cache` only. The grant applied to both files and subdirectories and includes delete. It was verified on all 37 entries then present. Vite was left stopped after that repair so the user could try running, pressing Ctrl+C, and running again in their own terminal. No result from that exact two-start user test is recorded.
- The handover rechecked `.vite-cache`, `.vite-cache/deps`, and `.vite-cache/deps/_metadata.json` with `icacls.exe` and `Get-Acl`. The cache root still has the explicit user Modify grant and the sampled children inherit it. The cache root is still owned by Codex, while the sampled children are now owned by the regular user. When those children were recreated is unknown. Current HTTP 200 responses on port `8080` confirm a live listener, not the user’s restart sequence.

If the exact folder-removal error recurs, first identify the listener and check `whoami /user` and `whoami /groups` in the failing PowerShell. Inspect the affected cache path, its parent, and a generated file with `Get-Acl` and `icacls.exe`. Check for an actual open handle before deciding the cause. Scope any repair to the generated cache. A future Windows user has different account IDs and should not reuse this machine’s grant.

## 3. Feature and route inventory

Routes are relative to the app’s origin. Browser checks below were done earlier in this session unless marked **now**. The handover rechecked the route definitions and sources.

| Feature | Actual URL | What the user can do | Main source file | Data source | Verification status |
| --- | --- | --- | --- | --- | --- |
| Home | `/` | Start reading at Contents, open Journal, follow the opening-note link, see one story preview, and browse Stories. | `client/pages/Index.tsx` | `client/data/site.ts`, first story in `client/data/stories.ts`, `public/images/cover-illustration-clean.png` | Home visually checked in the UI refinement. Current live HTTP 200 now. |
| Opening note | `/her-story` | Read the opening note and open the sample Chapter III. | `client/pages/HerStory.tsx` | `client/data/site.ts` and `public/images/cover-illustration.jpg` | Link followed earlier. Current behavior inspected in code. |
| Contents | `/book` | Open any of the four numbered chapter rows. The number is the current list position. | `client/pages/BookContents.tsx` | `client/data/chapters.ts` and resolved reader overrides in `client/features/book/edition.ts` | Browser opened the correct spread and showed a saved edited title. |
| Spread | `/book/spread`, `/book/spread/:chapterId` | Resume the active reader’s last chapter, read, view artwork if assigned, start the matching reflection, move between chapters, and reach Closing. | `client/pages/BookSpread.tsx` | Original chapters, artwork metadata, and the active reader’s edition | Browser checked direct Chapter III refresh, reader resume, artwork layout, and reflection handoff. Live Chapter III path returned HTTP 200 now. |
| Legacy Read | `/read`, `/read/:chapterId` | `/read` redirects to `/read/chapter-3`. A valid chapter ID renders the same current Spread at the old URL. Invalid IDs render the app’s not-found view. | `client/App.tsx`, `client/pages/BookSpread.tsx` | Same data as Spread | Legacy Chapter III URL checked in the browser. Other legacy ID behavior inspected in code. |
| Closing | `/book/closing` | Read the closing passage, write its separate reflection, or return to Contents. | `client/pages/BookClosing.tsx` | `closing` in `client/features/book/edition.ts`, with prose reused from `client/data/site.ts` | Browser tested last chapter → Closing → Journal and a separate reloaded draft. |
| Journal | `/journal`, `/book/journal`, with optional `?chapter=chapter-3` or `?chapter=closing` | Type, see save status and a 3,000-character counter, pick another prompt, and use the Book Journal’s return link. | `client/pages/Journal.tsx`, `client/components/journal/JournalEditor.tsx` | `client/data/prompts.ts`, resolved edition, and the active reader’s drafts | Browser verified both old formats, updated prompts, reload, reader separation, failure status, and keyboard prompt controls across implementation phases. |
| Stories | `/stories` | Read sample stories, toggle their two reactions, and open a share dialog to preview up to 1,000 characters. Publishing and saving the preview are absent. | `client/pages/Stories.tsx`, `client/components/stories/StoryComposer.tsx` | `client/data/stories.ts` and React component state | Earlier browser checked preview, Escape, focus return, reaction counts, and keyboard activation. Current persistence behavior inspected in code. |
| Editor | `/book/editor`, `/book/editor/:chapterId` | Edit chapter title, prose, an existing illustration, caption, and prompt. Add a personal chapter note, preview, save, or confirm restoration. | `client/pages/BookEditor.tsx`, `client/features/book/ChapterEditForm.tsx` | Original chapters, active reader’s overrides and notes | Browser verified title propagation, prompt edit, preview, restore and failure leaving the typed form in place. |
| Print | `/book/print` | Preview the active edition, select chapter notes and writing lines, and call the browser print interface. | `client/pages/BookPrint.tsx`, `client/features/book/print.css` | Active edition, optional chapter notes, and Closing | Both options checked in screen and print media. Chromium PDFs generated. Native print dialog and physical output were not checked. |
| Readers | `/book/readers` | Add, rename, switch, or confirm removal of a local profile. The last profile cannot be removed. | `client/pages/BookReaders.tsx` | `BookProvider` and browser book data | Browser verified switching, different drafts and edits, stable rename, removal, and minimum of one reader. |
| Help | `/help` | Read sample support listings and return home. Contact controls are disabled. | `client/pages/Help.tsx` | `client/data/helplines.ts` | Journal’s Help link followed earlier. Real contact details and resource verification are missing. |
| Theme | Shared header across routes | Switch light and dark using the moon control. The choice is shared across local reader profiles in that browser origin. | `client/components/SiteLayout.tsx`, `client/global.css` | `night-mode` in localStorage | Both themes visually checked in Chromium. |

The navigation row identifies the current Book section. It is centered on desktop and collapses into a keyboard-operable **Book sections** disclosure on narrow screens. Stories and standalone Journal keep their own main navigation entries. There is no account authentication, reader profile privacy barrier, cloud sync, story submission API, or lasting reaction count.

## 4. Architecture and folder map

```text
index.html
package.json
pnpm-lock.yaml
vite.config.ts
tailwind.config.ts
postcss.config.js
tsconfig.json
netlify.toml
vercel.json                          untracked hosting config
public/
  images/                           flower, moon, original and cropped artwork
client/
  App.tsx                           React entry and router
  global.css                        theme tokens, fonts and layouts
  pages/
    Index.tsx, HerStory.tsx
    BookContents.tsx, BookSpread.tsx, BookClosing.tsx
    BookEditor.tsx, BookPrint.tsx, BookReaders.tsx
    Journal.tsx, Stories.tsx, Help.tsx, NotFound.tsx
    Placeholder.tsx                 historical placeholder, no current route
  components/
    SiteLayout.tsx
    OpeningNoteMessage.tsx, OpeningNoteFooter.tsx
    chapter/                        header, prose, figure, chapter links
    journal/                        editor, prompt list, support note
    stories/                        card, reaction, preview composer
    ui/                             existing Radix/toast/tooltip wrappers
  data/
    chapters.ts, prompts.ts, site.ts, stories.ts, helplines.ts
  features/
    book/
      edition.ts                    reader model, migration and chapter resolver
      edition.spec.ts               local model and migration tests
      BookProvider.tsx              context and storage writes
      BookLayout.tsx                Book row and active reader link
      ChapterEditForm.tsx           edit, preview, save and restore
      print.css                     browser print rules
  hooks/
    use-toast.ts
  lib/
    utils.ts, utils.spec.ts
docs/
  PROJECT_HANDOVER.md
```

`index.html` mounts `client/App.tsx` into `#root`. `App.tsx` wraps the routes in `BrowserRouter` and `BookProvider`, uses `SiteLayout` everywhere, and adds `BookLayout` for the Book and legacy chapter routes. The `@/` alias points to `client/`. Theme colors use shared cream, ink, sand, and terracotta tokens. Google Fonts supplies Playfair Display, Literata, Manrope, and Caveat with CSS fallbacks.

### Where do I change this?

| Task | Files and key decision |
| --- | --- |
| Change the top-level links, wordmark, footer, or theme toggle | `client/components/SiteLayout.tsx`. The header’s Paperback label is separate from `site.title` and `site.footer` in `client/data/site.ts`. |
| Change Book links, their order, centered layout, or the narrow-screen menu | `client/features/book/BookLayout.tsx`. Add or change actual routes in `client/App.tsx`. |
| Add or reorder an original chapter | `client/data/chapters.ts`. Give new entries permanent IDs and preserve existing ones. Contents, Spread neighbors, and Print use array order. Optional Journal guidance and sample counts live in `client/data/prompts.ts`. |
| Change the original Journal question | Chapter `prompt` in `client/data/chapters.ts`. For the Closing question, see `closing` in `client/features/book/edition.ts`. A saved reader override can replace a chapter question for that reader. |
| Change a reader’s edition or local storage behavior | `client/features/book/edition.ts` and `client/features/book/BookProvider.tsx`. The form is `client/features/book/ChapterEditForm.tsx`. |
| Change reader actions | `client/pages/BookReaders.tsx`. Keep profile IDs independent of names. |
| Change print contents, options, or page styling | `client/pages/BookPrint.tsx` and `client/features/book/print.css`. Keep Journal drafts out of the print document. |
| Adjust the story collection, reactions, or preview | `client/data/stories.ts` and `client/components/stories/`. Live publishing would require a new persistence and moderation flow. |
| Change support listings | `client/data/helplines.ts` and `client/pages/Help.tsx`. Verify real resources before enabling contacts. |

## 5. Data flow and persistence

### Browser state and identities

The browser origin controls which localStorage an app can read. For example, `http://localhost:8080`, a different port, `127.0.0.1`, and a deployed origin can each have different data. A local reader profile is a convenience within one origin and browser profile. Anyone sharing it can switch readers. This is not encryption, authentication, or access control.

| Key or state | Format and behavior |
| --- | --- |
| `journal-book:v1` | JSON object with `activeReaderId` and `readers`. Each reader has `id`, `name`, `lastChapterId`, and separate maps for `overrides`, `notes`, and `drafts`. |
| `journal-entry` | Legacy JSON string for Chapter II. Consulted only before the versioned book exists. |
| `journal-entry:<chapterId>` | Earlier per-chapter legacy JSON string for other chapter IDs, for example `journal-entry:chapter-3`. Consulted only before the versioned book exists. |
| `night-mode` | The literal localStorage string `true` or `false` for this browser origin. The choice is independent of the active reader. |
| Story preview and reactions | React state. They are neither in the book key nor in another browser storage key. Reloading can reset them. |
| Print options | React state on the print page. Notes default off and writing lines default on. |

The initial profile uses the stable ID `initial-reader` and starts with the display name `Reader`. Added profiles get independent random IDs. Renaming only changes the display name. Current chapter IDs are `chapter-1` through `chapter-4`. Closing is separately keyed as `closing`. The following is a **synthetic schema example**, not browser storage read from this project:

```json
{
  "activeReaderId": "synthetic-reader",
  "readers": [{
    "id": "synthetic-reader",
    "name": "Example Reader",
    "lastChapterId": "chapter-3",
    "overrides": { "chapter-3": { "title": "Example title" } },
    "notes": { "chapter-3": "Example personal chapter note" },
    "drafts": { "chapter-3": "Example reflection", "closing": "Example closing reflection" }
  }]
}
```

`readBook` validates the versioned data. When the key is absent, it builds the initial profile in memory and reads valid legacy strings up to 3,000 characters per draft. There is no migration write on read. A successful later write saves the versioned book, after which the legacy keys are ignored. Legacy keys are not erased. Invalid legacy values are skipped. Invalid versioned data raises a storage error rather than being replaced by a new empty book. If the initial reader is removed, their profile and writings disappear from the versioned book. The raw legacy keys remain as compatibility residue and are not reimported while the versioned key exists.

### Typical flows

1. **Open a chapter.** `BookSpread` resolves its URL ID against the original chapter. `resolveChapter` overlays the reader’s changed fields on the source. The view records the stable chapter ID as the active reader’s reading place. The bare Spread route resumes that place or the first chapter. The art uses one of the existing asset IDs or no art.
2. **Edit a title.** `ChapterEditForm` starts from the resolved copy. Saving puts differences in `reader.overrides[chapterId]` and puts the personal note in `reader.notes[chapterId]`. Overridable chapter fields are title, paragraphs, artwork, caption, and prompt. The chapter ID and source file stay stable. Contents, Spread, Print, and Journal prompts all read the resolved result. Restore removes the override after confirmation, while notes and drafts stay in their own maps.
3. **Write a reflection.** A Spread passes the chapter ID in `/book/journal?chapter=<id>`. Closing passes `closing`. `readerPrompts` resolves the chapter question from the current edition. A plain `/journal` opens Chapter II by default. A Book Journal without an explicit ID uses the reader’s last chapter. An unknown prompt falls back to Chapter II. The editor instance is keyed by reader and prompt. Each input update attempts to save `reader.drafts[promptId]`. The UI can show **Draft saved**, or keep the unsaved text in the mounted editor and show a storage error. Unsaved in-memory text can be lost by leaving the page or reloading.
4. **Switch readers.** **Open book** saves the selected ID and navigates to Spread. The next reader’s last chapter, chapter overrides, notes, and drafts are loaded together. A new profile starts empty. Removal confirms the effect on that profile’s saved work and preserves at least one usable profile.
5. **Use Share your story.** The dialog trims the current text and displays it as a private preview in that open dialog. Nothing is transmitted, added to the public list, or saved for later. Story cards start from sample counts and increment/decrement a reaction in React state.
6. **Print.** `BookPrint` renders the book title, chapters in source order with the reader’s overrides, assigned art and captions, the reflection prompts, and Closing. When enabled, it adds four blank writing lines to each chapter and Closing. The optional notes come only from `reader.notes`, never `reader.drafts`. Stories and Journal drafts are outside the printable document. The button calls `window.print()`. Print CSS hides screen chrome, uses white paper and dark ink, sets 18 mm by 20 mm margins, starts each following chapter and Closing on a fresh page, and lets long prose flow across pages.

`BookProvider.commit` reads the latest stored state before applying a change and replaces it only after a successful write. It listens for versioned storage changes from other tabs. This is synchronous browser storage without a conflict-resolution protocol. Chapter forms retain text on a failed save. There is no automatic backup or export for site data. Keep source chapters, edition overrides, personal notes, and Journal drafts separate when extending the model.

## 6. Change record and decisions

### Work performed in this conversation, in order

| Problem or feature | Previous behavior → change and reason | Main files and check |
| --- | --- | --- |
| Vite restart | A generated cache could fail to delete from regular PowerShell. Identified the different process accounts and applied a cache-only Modify grant. This allowed the regular user’s identity to modify and delete generated files without configuring the whole project differently. | Outside Git, `.vite-cache/` ACL. Codex same-cache restart tested before the grant. Grant and inheritance checked after it and during handover. Normal PowerShell two-start result is unknown. |
| Home and shared UI | The working tree already had a new cover and two-column Home. Tightened spacing, removed the oversized destination cards, added a story excerpt, and kept the separate opening note. Unified button and theme styles and simplified mobile navigation. | `client/pages/Index.tsx`, `client/global.css`, `client/components/SiteLayout.tsx`, `client/components/OpeningNoteFooter.tsx`. Earlier desktop/mobile visual and build checks. |
| Chapter and Journal refinement | Chapter III initially linked to a generic Journal showing Chapter II. Routed the exact chapter and prompt, kept per-chapter drafts distinct, aligned notebook rules, clarified save status, compacted the prompt list, and made the support link work. | Former `client/pages/ChapterThree.tsx`, `client/components/chapter/`, `client/pages/Journal.tsx`, `client/components/journal/`, `client/data/prompts.ts`. Earlier synthetic Chapter III reload and Chapter II preservation checks. |
| Stories | Reduced spacing ahead of sample cards, made the excerpt prominent, simplified reaction toggles, and used an accessible preview dialog. The feature stayed local preview-only. | `client/pages/Stories.tsx` and `client/components/stories/`. Earlier browser preview, keyboard, focus, and count checks. |
| Book and reader editions | Replaced the special-case Chapter III reader with a shared Spread, added Contents, Closing, Editor, Print and Readers, and reused the same chapter resolver and Journal. Imported old drafts into the initial local edition without deleting old keys. Added stable reader-specific writing and last chapters. | `client/App.tsx`, `client/pages/Book*.tsx`, `client/data/chapters.ts`, `client/data/prompts.ts`, `client/features/book/`, shared chapter and Journal components. Build, typecheck, eight tests and earlier Chromium end-to-end checks. |
| Print pagination | The first PDF browser check emitted an extra blank first page because the named page was applied to the nested print page. Moving it to the print document root fixed the page sequence. | `client/features/book/print.css`. Retest generated five pages for each standard option set and 12 for a synthetic long chapter. |
| Navigation centering and naming | The Book row first sat toward the left. It was centered independently of the active-reader link. The header wordmark then changed to Paperback on request. | `client/features/book/BookLayout.tsx` and `client/components/SiteLayout.tsx`. Centering measured at 768 px and 1920 px, and mobile disclosure checked at 390 px. The wordmark change passed build. |
| Handover | Created this durable record and checked it against the current tree. | `docs/PROJECT_HANDOVER.md`. No application file was edited during the documentation request. |

### File ledger — changes from this conversation

A modification can be layered on earlier uncommitted work. For tracked files, `git diff HEAD` shows that combined result. Use `git status --short --untracked-files=all` to identify new files as well. The moved entry appears as a tracked deletion plus an untracked new file until staged.

| Path | Action | Purpose |
| --- | --- | --- |
| `client/App.tsx` | Modified | Add Book provider, nested Book routes, and legacy chapter handling. |
| `client/global.css` | Modified | Refine reading surfaces and shared controls, then add Book and editor layout styles. |
| `client/components/SiteLayout.tsx` | Modified | Refine header, mobile nav, theme rendering, print hiding, Book destination, and Paperback wordmark. |
| `client/components/OpeningNoteFooter.tsx` | Modified | Use shared primary-button styling for the existing sample-chapter link. |
| `client/components/chapter/ChapterBody.tsx` | Modified | Shared readable prose and empty-chapter text for Spread, Editor preview, and Print. |
| `client/components/chapter/ChapterFigure.tsx` | Modified | Resolve the selected artwork and caption with intrinsic image dimensions. |
| `client/components/chapter/ChapterHeader.tsx` | Modified | Move from the special chapter heading to shared numbered Spread headings. |
| `client/components/chapter/ChapterNavigation.tsx` | Modified | Link real neighboring chapters, Contents, and Closing. |
| `client/components/journal/JournalEditor.tsx` | Modified | Ruled editor, labelled prompt, accurate storage feedback, and reader-scoped drafts. |
| `client/components/journal/JournalSupportNote.tsx` | Modified | Replace a disabled control with the existing Help link. |
| `client/components/journal/PromptList.tsx` | Modified | Compact keyboard-operable prompts and explicit sample counts. |
| `client/components/stories/ReactionButton.tsx` | Modified | Derive counts from a local pressed state and make controls easier to read. |
| `client/components/stories/StoryCard.tsx` | Modified | Focus the layout on the story text and quieter attribution. |
| `client/components/stories/StoryComposer.tsx` | Modified | Use an accessible dialog for story preview. |
| `client/data/chapters.ts` | Modified | Add artwork IDs and metadata alongside existing chapter text. |
| `client/data/prompts.ts` | Modified | Resolve chapter questions from editions and include Closing. |
| `client/pages/Index.tsx` | Modified | Rework Home, show the existing excerpt, and link Start reading to Contents. |
| `client/pages/Journal.tsx` | Modified | Select the active reader’s prompt, support Book handoffs, and return to the chapter. |
| `client/pages/Stories.tsx` | Modified | Rework responsive layout and share-dialog placement. |
| `client/pages/ChapterThree.tsx` → `client/pages/BookSpread.tsx` | Modified, then moved | Replace the special Chapter III implementation with a shared Spread while retaining progress behavior and the old route. |
| `client/pages/BookContents.tsx` | Created | Numbered list of the active edition’s chapters. |
| `client/pages/BookClosing.tsx` | Created | Closing passage and a separately identified reflection. |
| `client/pages/BookEditor.tsx` | Created | Chapter list and active reader’s edit route. |
| `client/pages/BookPrint.tsx` | Created | Preview, print options, and browser print action. |
| `client/pages/BookReaders.tsx` | Created | Profile add, open, rename, and confirmed removal actions. |
| `client/features/book/BookLayout.tsx` | Created, then refined | Context navigation, active reader link, mobile disclosure, centered desktop links. |
| `client/features/book/BookProvider.tsx` | Created | Shared reader state, safe storage commits, and cross-tab refresh. |
| `client/features/book/ChapterEditForm.tsx` | Created | Editable fields, preview, save state, and restore confirmation. |
| `client/features/book/edition.ts` | Created | Storage schema, migration, stable IDs, chapter resolution, and Closing definition. |
| `client/features/book/edition.spec.ts` | Created | Check legacy input, failed writes, edition separation, and independent drafts. |
| `client/features/book/print.css` | Created, then refined | Screen writing lines, white print layout, page margins and pagination. |
| `docs/PROJECT_HANDOVER.md` | Created | Record the implementation, provenance, checks, and work to continue. |

### Pre-existing work and generated artifacts

- `.gitignore` already ignored `.vite-cache`, `vite.config.ts` already selected that path, and `client/data/site.ts` already had the “Fuck Happiness” title and its subtitle. They differed from HEAD before the first task. The exact editor or action that made the cache changes is unknown.
- The untracked files `public/images/cover-illustration-clean.png` and `vercel.json` were present at the first status check. Previous Journal notes record the former as an actual crop of `public/images/cover-illustration.jpg`. Its current dimensions were measured at **346 × 226**, and the original’s at **512 × 286**. The creator and date of `vercel.json` are unknown.
- `client/components/SiteLayout.tsx`, all four `client/components/chapter/` files, `client/components/journal/JournalEditor.tsx`, `client/global.css`, `client/pages/Index.tsx`, and the former `client/pages/ChapterThree.tsx` already had working-tree edits when this conversation began. Later changes are layered onto those versions. `b04c9ac` alone is insufficient to assign the earlier edits to a person.
- Outside Git, the ACL change is documented in section 2. Vite starts and builds generated ignored files under their cache/output paths, including `.vite-cache/` and `dist/spa/`. The exact historic list of generated files and recreations is unknown. Browser checks created temporary scripts `journal-ui-cdp.mjs`, `journal-book-cdp.mjs`, and `journal-book-center.mjs`, and isolated Chrome profiles, screenshots, contact sheets, logs, and synthetic PDFs under Windows’ temporary directory. Temporary directories used names such as `Journal-ui-review-*`, `Journal-browser-probe-*`, and `Journal-book-review-*`. The handover build emitted a separate `journal-handover-build-*` temporary output. Generated files and browser profiles are outside the source tree.
- No commit, push, deployment, application dependencies, or tracked lockfile was changed in this conversation. Historical changes made before the first observed status are recorded only where the evidence supports them.

## 7. Verification and known issues

| Check | Command or manual steps | Observed result | Evidence or limitation |
| --- | --- | --- | --- |
| Current Git snapshot | `git status --short --branch --untracked-files=all`, `git diff --cached --name-status`, `git diff --name-status`, and `git log` | `main` at `b04c9ac` with staged changes empty and the working-tree edits above. | **Verified now.** Local history only. |
| Fresh install | Intended `pnpm.cmd install --frozen-lockfile` | No clean install result. | **Not verified.** Default shim is broken on this machine and the alternate launcher could not open the pinned-version store lock. |
| Current production build | `npm.cmd run build -- --outDir <temporary-directory>` | Passed on Vite 8.3.8. | **Verified now.** Output was directed outside the checkout. Earlier normal builds to `dist/spa` also passed. |
| Current typecheck and tests | `npm.cmd run typecheck` and `npm.cmd test` | Both passed. Two test files, eight tests. | **Verified now.** The edition tests cover migration, failed writes, resolving an edit, and distinct draft keys. |
| Live dev HTTP | Request `/`, `/book/spread/chapter-3`, `/client/App.tsx` on localhost:8080 | All HTTP 200. | **Verified now** against an existing Node listener. No restart or new launch during handover. |
| Vite restart and ACL | Earlier two `npm.cmd run dev` starts on the Codex account, then read-only cache checks before and after ACL repair | Codex restart passed. User later reported `EPERM` under normal PowerShell. Scoped grant confirmed, including in the current ACLs. | Earlier completed launches plus **current ACL** check. The user’s two consecutive launches after the repair are still unconfirmed. |
| Mobile, dark, and focus | Isolated Chrome on the UI refinement at 1440, 844, 390, and 375 px. Later Book routes at 1440 and 390 px in both themes. Centering at 768 and 1920 px with mobile disclosure at 390 px. | Earlier visual and keyboard checks passed for the stated widths. | **Earlier browser evidence.** This handover did not rerun the visual checks. Google Fonts was unreachable during testing, so the browser used font fallbacks. Physical devices and other browsers were not verified. |
| Direct routes and content updates | Open Chapter III from Contents and by direct URL, refresh, visit the legacy link, then edit its title and prompt | Direct Spread reloaded. Legacy Chapter III rendered. Title reached Contents, Spread, and Print. Edited question reached Journal. | **Earlier isolated Chrome.** Hosted rewrite behavior not verified. |
| Draft survival and reader isolation | Seed both legacy formats in an isolated browser, type a Chapter III draft, reload, switch and rename profiles, restore a chapter, remove a test profile | Legacy drafts were available, the second profile started empty, switching back restored the first, and restoring preserved notes and drafts. | **Earlier isolated Chrome** using synthetic data. No personal entries read for this handover. |
| Closing reflection | Open Chapter IV → Next → Closing, type its reflection and reload | Closing draft survived separately from the Chapter IV draft. | **Earlier isolated Chrome.** |
| Story interactions | Open preview, type synthetic copy, close via Escape, and toggle reaction by mouse and keyboard | Preview worked, focus returned to the trigger, and reaction counts moved by one. | **Earlier isolated Chrome.** Publishing and persistence are absent by design. |
| Print privacy and pagination | Toggle both print options. Inspect print media, instrument the button’s browser-print call, and generate PDFs with Chrome. | Notes and lines appeared only with their options enabled. No Journal drafts in the print document. Five pages for both regular PDF variants, 12 for the long-chapter case. | **Earlier isolated Chrome.** Native print dialog, physical paper output, browser-specific margins, and offline fonts are unverified. |
| Help and incomplete content | Review `helplines.ts` and chapter array. Follow Journal’s Help link. | Help exists with sample contacts. Chapters II and IV have no original paragraphs. | Link checked earlier. Missing contact data and paragraphs **verified now in code**. |
| Hosting | Review `netlify.toml` and untracked `vercel.json`. Consult prior deployment troubleshooting notes. | Both declare SPA fallback and `dist/spa`. Historical Vercel preset error was reported. | **Configuration inspected only.** Current deployment status and built deep-link behavior on a host are unknown. |

Potential data limitations follow from the implemented boundary. Clearing browser site data can erase local editions and drafts. Readers are not isolated from people sharing the same browser profile. Concurrent tabs use browser storage updates, without a server or merge protocol. Sample reader counts in the Journal prompt list are static labels and do not count local drafts.

## 8. What comes next

### Immediate frontend and project work

1. **Make Windows onboarding repeatable.** Verify the pinned pnpm install from an empty dependency directory or a disposable copy of the manifests, without replacing the working tree’s dependencies. Then verify the start/stop/restart sequence in the normal user PowerShell. Record the actual results and update the stale setup sections of `AGENTS.md` when authorized.
2. **Replace deliberate sample gaps.** Supply approved prose for Chapters II and IV, final author and footer copy, and verified support contacts appropriate to the intended audience. Decide whether the header, browser title, print title, and book headline should continue to use separate names.
3. **Verify the intended release environment.** Confirm the agreed hosting config and actual deploy status when authorized, then refresh a direct chapter URL on the host. Check the real webfonts, keyboard navigation, and the native print dialog in the browsers the project plans to support.

### Future backend work and decisions

- For **stories**, the integration points are `client/components/stories/StoryComposer.tsx` for submission, `client/pages/Stories.tsx` and `client/data/stories.ts` for the feed, and `client/components/stories/ReactionButton.tsx` for reactions. Decide whether submissions are anonymous, what consent is required, who moderates and can remove a submission, and how reactions are counted. Keep preview distinct from an explicit publish action.
- For **accounts and reader profiles**, `client/pages/BookReaders.tsx` is the current profile UI and `client/features/book/BookProvider.tsx` is the state boundary. Decide whether local readers remain separate from authenticated accounts, whether an account owns multiple reader editions, and what access and deletion mean on shared devices.
- For **optional Journal sync**, `client/features/book/edition.ts` and `client/features/book/BookProvider.tsx` are the storage adapter points. `client/components/journal/JournalEditor.tsx` supplies draft mutations. Decide whether sync is opt-in, how export/deletion and conflict handling work, and whether notes and private drafts have different retention and consent. Preserve stable chapter, Closing, and reader IDs and keep private drafts excluded from stories, print, and general-purpose logs.

**Recommended next task.** Verify the ordinary Windows developer workflow. Record a successful pinned `pnpm.cmd install --frozen-lockfile` in an isolated dependency setup. Then use normal PowerShell in `D:\Vsc\Journal` to start Vite, load `/book/spread/chapter-3`, stop the confirmed project server with Ctrl+C, restart using the same `.vite-cache`, and load the route again without EPERM.
