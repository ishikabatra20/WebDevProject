# JS Mastery Project Status

## Project Root

`C:\Users\Welcome\Documents\Codex\2026-06-05\files-mentioned-by-the-user-pasted\work\JS-Mastery`

## Current Tech Stack

- Vite React app.
- React 18 with `react-router-dom`.
- Tailwind CSS using class-based dark mode.
- `framer-motion` for animations.
- `lucide-react` for icons.
- Main source files are currently concentrated in `src/App.jsx`, `src/courseData.js`, `src/main.jsx`, and `src/index.css`.

## Current Routes

Defined in `src/App.jsx`:

- `/` renders `LandingPage`.
- `/learn` renders `LearningApp`, then redirects/replaces to the current lesson route.
- `/learn/:lessonId` renders `LearningApp` for a specific lesson.

There are no dedicated routes yet for bookmarks, achievements, JS Lab, or separate module challenge pages.

## Current Pages

- `LandingPage`: marketing-style landing page with hero, feature cards, roadmap preview, testimonials, and footer.
- `LearningApp`: main learning experience with left roadmap sidebar, lesson content area, and right progress/sidebar rail.

The app does not currently split pages into separate files; page-level components live inside `src/App.jsx`.

## Current Components

All current React components are defined in `src/App.jsx`:

- `App`
- `LandingPage`
- `TopNav`
- `LearningApp`
- `Sidebar`
- `LessonView`
- `VisualExplainer`
- `MemoryBox`
- `TruthyGame`
- `LoopAnimation`
- `ExampleSection`
- `PracticeSection`
- `RightRail`
- `ProgressCard`
- `SmallMeter`
- `HeroPreview`
- `RoadmapPreview`
- `Testimonials`
- `SectionTitle`
- `ThemeButton`
- `Toast`
- `CodeMark`

Data-driven UI definitions are in `src/courseData.js`:

- `modules`
- `lockedTopics`
- `allLessons`
- `achievements`
- `toc`
- `landingFeatures`

## Existing Roadmap Implementation

The roadmap is implemented through the `modules` array in `src/courseData.js`.

Current modules:

- JavaScript Foundations
- Variables & Data Types
- Operators & Logic
- Decision Making
- Loops
- Numbers & Math
- Strings

Each module contains lesson objects created through the local `lesson()` helper. Lessons include IDs, titles, module IDs, estimated minutes, difficulty, overview text, analogy text, runnable example code, expected output, challenge prompt, quiz data, and visual type.

The sidebar in `LearningApp` renders modules, lesson links, completion counts, expand/collapse behavior, and search filtering.

Current locked topics:

- Functions
- Arrays
- Objects
- DOM
- Events
- Event Delegation
- Async JavaScript
- Promises
- Async Await
- Fetch API
- APIs
- OOP

Locked topics are displayed in the sidebar's Future roadmap section as disabled/future content-style buttons that trigger a browser alert.

## Existing Bookmark Implementation

Bookmarks already exist as state in `LearningApp`.

- Storage key: `jsm.bookmarks`
- State shape: array of lesson IDs.
- Toggled from the lesson header bookmark button.
- `Bookmark` icon displays when not saved.
- `BookmarkCheck` icon displays when saved.
- Right rail shows only the first bookmarked lesson found from `allLessons`.

Limitations:

- There is no dedicated bookmarks page.
- Users cannot see all bookmarked lessons at once.
- Users cannot remove bookmarks from a centralized page.
- The right rail only exposes one bookmarked lesson title and does not link to all saved content.

## Existing Progress Tracking

Progress is based on completed lesson IDs.

- Storage key: `jsm.completed`
- State shape: array of completed lesson IDs.
- Completion is triggered by `Mark Complete`.
- Course progress is calculated as `completed.length / allLessons.length`.
- Sidebar shows per-module completed lesson counts.
- Lesson header shows `Completed` or `In progress`.
- Right rail shows a circular course completion meter.
- Right rail also tracks reading progress based on window scroll position.

Limitations:

- Completing a lesson multiple times is prevented, but the button does not visibly become disabled.
- Progress is global by lesson count only, not module-weighted.
- Practice answers and quiz attempts are not persisted.
- Completion does not automatically navigate to the next lesson.

## Existing localStorage Usage

The app uses the `useStoredState()` helper in `src/App.jsx`.

Current storage keys:

- `jsm.completed`: completed lesson ID array.
- `jsm.bookmarks`: bookmarked lesson ID array.
- `jsm.theme`: current theme string, defaulting to `dark`.
- `jsm.current`: current lesson ID, defaulting to `history`.
- `jsm.streak`: object with `days` and `lastVisit`.

Behavior:

- Values are read from `localStorage` during initial state setup.
- Values are JSON parsed and stringified.
- Invalid reads fall back to the initial value.
- State updates write to `localStorage` through `useEffect`.

Limitations:

- No schema validation for stored data.
- No migration/versioning strategy.
- Achievements are derived from completion state and are not saved as their own persisted unlock history.
- Lesson editor code/output state is local component state only.
- Practice and quiz state are not stored.

## Theme Implementation

Theme is implemented with Tailwind's class-based dark mode.

- `tailwind.config.js` sets `darkMode: "class"`.
- Theme state uses `jsm.theme` in `localStorage`.
- `App` toggles the `dark` class on `document.documentElement`.
- `ThemeButton` is reused in the learning app mobile header and right rail.
- `TopNav` has its own theme toggle button.
- CSS defines `:root` and `.dark` color schemes.
- Body background changes between light and dark gradients in `src/index.css`.

Limitations:

- Default theme is always `dark` instead of respecting system preference.
- Theme controls are implemented in two places with slightly different markup.

## Existing Features

- Landing page with animated hero and preview UI.
- Roadmap-based lesson navigation.
- Expandable/collapsible modules.
- Lesson search in the sidebar.
- Interactive visual explainers for concepts such as variables, hoisting, TDZ, references, truthy/falsy values, loops, and floating point behavior.
- Editable lesson code examples with a Run button.
- Console output capture for `console.log`.
- Practice answer box.
- Multiple-choice quiz interaction with immediate visual feedback.
- Lesson completion tracking.
- Bookmark toggling.
- Course completion meter.
- Reading progress meter.
- Streak tracking.
- Derived achievement badge display in the right rail.
- Future roadmap locked topic display.
- Dark/light mode.
- Mobile learning header and slide-in sidebar.
- Toast feedback when marking progress.

## Existing UI/UX Issues

- The learning layout creates nested vertical scrolling because both `Sidebar` and `RightRail` use `lg:h-screen` with `overflow-y-auto`, while the main document also scrolls.
- The right rail currently has its own scrollbar on desktop, which conflicts with the desired single-page-scroll experience.
- The left sidebar also has independent scrolling on desktop and mobile.
- `window.innerWidth` is read during render in `LearningApp`, which can be fragile and can cause rendering issues in non-browser or resize scenarios.
- The landing navbar has a `Start Learning` CTA even though the hero already has a primary `Start Learning` CTA.
- Bookmarks are not discoverable beyond a small right rail preview.
- Achievement badges are only visible in the right rail and are derived rather than explicitly unlocked/saved.
- The right rail is hidden on smaller screens, so progress/bookmark/badge info disappears on mobile.
- The Future roadmap uses `alert()`, which feels less premium and is not ideal for accessibility.
- Quiz state gives feedback only after selection but does not explain why an answer is correct or incorrect.
- Practice answers are not evaluated, saved, or guided.
- Some visual types from lesson data fall back to the generic visual explainer because not every visual type has a unique renderer.
- The app is mostly implemented in one large file, which makes future feature work harder to maintain.
- There are no loading states for route/data transitions.
- There is no explicit empty state page for bookmarks or achievements.

## Missing Features

- Dedicated Bookmarks page.
- Dedicated JS Lab page.
- Dedicated Achievements section/page with persisted unlocks.
- Module challenge sections at the end of each module.
- Better landing-page learning-platform sections such as course statistics, progress preview, and learning journey.
- User-facing page or route for all completed progress details.
- Saved quiz/practice attempts.
- Next/previous lesson navigation.
- More complete accessibility handling for sidebars, focus states, alerts, and mobile overlays.
- Tests or automated verification.
- Dedicated component/file organization for routes, shared layout, storage helpers, and feature modules.

## Notes For Future Implementation

- Keep the existing Vite/React architecture.
- Avoid scaffolding or replacing the app.
- Preserve existing branding, Tailwind styling, and data-driven lesson model.
- Prefer extracting small components/helpers only where it reduces the current `src/App.jsx` size and supports the requested features.
- Fixing the double scrollbar should focus on layout and overflow behavior before adding new features.
