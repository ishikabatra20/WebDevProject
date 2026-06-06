import React, { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  CirclePlay,
  Flame,
  Gauge,
  LayoutDashboard,
  Lock,
  Menu,
  Moon,
  Play,
  Search,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import {
  achievements,
  allLessons,
  landingFeatures,
  lockedTopics,
  modules,
  toc,
} from "./courseData.js";

const STORAGE = {
  completed: "jsm.completed",
  bookmarks: "jsm.bookmarks",
  badges: "jsm.badges",
  theme: "jsm.theme",
  current: "jsm.current",
  streak: "jsm.streak",
};

function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [theme, setTheme] = useStoredState(STORAGE.theme, "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <Routes>
      <Route
        path="/"
        element={<LandingPage theme={theme} setTheme={setTheme} />}
      />
      <Route
        path="/bookmarks"
        element={<BookmarksPage theme={theme} setTheme={setTheme} />}
      />
      <Route
        path="/learn"
        element={<LearningApp theme={theme} setTheme={setTheme} />}
      />
      <Route
        path="/learn/:lessonId"
        element={<LearningApp theme={theme} setTheme={setTheme} />}
      />
    </Routes>
  );
}

function LandingPage({ theme, setTheme }) {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <TopNav theme={theme} setTheme={setTheme} />
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-700 dark:text-indigo-200">
            <Sparkles size={16} />
            Hackathon-ready learning platform
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal text-slate-950 dark:text-white md:text-7xl">
            Learn JavaScript Visually
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Understand JavaScript through animations, interactive examples,
            quizzes, and visual explanations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/learn/history"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-indigo-500"
            >
              <CirclePlay size={18} />
              Start Learning
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300/80 bg-white/70 px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            >
              View Roadmap
            </a>
          </div>
        </motion.div>
        <HeroPreview />
      </section>
      <section
        id="features"
        className="border-y border-slate-200/70 bg-white/60 py-16 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-3 lg:px-8">
          {landingFeatures.map((feature) => (
            <div key={feature.title} className="glass rounded-lg p-6">
              <feature.icon className="text-indigo-500" size={26} />
              <h2 className="mt-5 text-lg font-extrabold">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1fr_0.8fr] lg:px-8">
        <RoadmapPreview />
        <Testimonials />
      </section>
      <footer className="border-t border-slate-200 px-5 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        JS Mastery. Built for visual, beginner-first JavaScript learning.
      </footer>
    </main>
  );
}

function TopNav({ theme, setTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-600 text-white shadow-glow">
            <CodeMark />
          </div>
          <span className="text-lg font-black">JS Mastery</span>
        </Link>
        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-1 text-sm font-bold text-slate-600 dark:text-slate-300 sm:flex">
            <Link
              to="/learn/history"
              className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-900 dark:hover:text-indigo-300"
            >
              Learn
            </Link>
            <Link
              to="/bookmarks"
              className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-900 dark:hover:text-indigo-300"
            >
              Bookmarks
            </Link>
          </nav>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function BookmarksPage({ theme, setTheme }) {
  const [bookmarks, setBookmarks] = useStoredState(STORAGE.bookmarks, []);
  const bookmarkedLessons = bookmarks
    .map((id) => allLessons.find((lesson) => lesson.id === id))
    .filter(Boolean);
  const removeBookmark = (id) =>
    setBookmarks((items) => items.filter((item) => item !== id));

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <TopNav theme={theme} setTheme={setTheme} />
      <section className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-indigo-600 dark:text-indigo-300">
              Saved lessons
            </div>
            <h1 className="mt-2 text-4xl font-black tracking-normal md:text-5xl">
              Bookmarks
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              Keep your most useful JavaScript lessons close for fast review
              before the next practice session.
            </p>
          </div>
          <Link
            to="/learn/history"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-indigo-500"
          >
            <CirclePlay size={18} />
            Continue Learning
          </Link>
        </div>

        {bookmarkedLessons.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {bookmarkedLessons.map((lesson) => (
              <article key={lesson.id} className="glass rounded-lg p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-indigo-600 dark:text-indigo-300">
                      {lesson.moduleTitle}
                    </div>
                    <h2 className="mt-2 text-xl font-black">{lesson.title}</h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {lesson.overview}
                    </p>
                  </div>
                  <button
                    onClick={() => removeBookmark(lesson.id)}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-slate-300 bg-white text-slate-500 transition hover:border-rose-300 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900"
                    aria-label={`Remove ${lesson.title} bookmark`}
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2 text-xs font-bold">
                    <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-indigo-700 dark:text-indigo-200">
                      {lesson.minutes} min
                    </span>
                    <span className="rounded-full bg-sky-500/10 px-3 py-1 text-sky-700 dark:text-sky-200">
                      {lesson.difficulty}
                    </span>
                  </div>
                  <Link
                    to={`/learn/${lesson.id}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-200"
                  >
                    Open Lesson
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <Bookmark className="mx-auto text-indigo-500" size={34} />
            <h2 className="mt-4 text-2xl font-black">No bookmarks yet</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
              Bookmark lessons from the learning page and they will appear here
              for quick access.
            </p>
            <Link
              to="/learn/history"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              <CirclePlay size={18} />
              Start Learning
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

function LearningApp({ theme, setTheme }) {
  const params = useParams();
  const navigate = useNavigate();
  const [completed, setCompleted] = useStoredState(STORAGE.completed, []);
  const [bookmarks, setBookmarks] = useStoredState(STORAGE.bookmarks, []);
  const [earnedBadges, setEarnedBadges] = useStoredState(STORAGE.badges, []);
  const [current, setCurrent] = useStoredState(STORAGE.current, "history");
  const [streak, setStreak] = useStoredState(STORAGE.streak, {
    days: 7,
    lastVisit: new Date().toDateString(),
  });
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(() =>
    modules.map((item) => item.id),
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reading, setReading] = useState(0);
  const [toast, setToast] = useState("");

  const lesson =
    allLessons.find((item) => item.id === params.lessonId) ??
    allLessons.find((item) => item.id === current) ??
    allLessons[0];
  const progress = Math.round((completed.length / allLessons.length) * 100);

  useEffect(() => {
    if (!params.lessonId) navigate(`/learn/${lesson.id}`, { replace: true });
    setCurrent(lesson.id);
  }, [lesson.id, navigate, params.lessonId, setCurrent]);

  useEffect(() => {
    const today = new Date().toDateString();
    if (streak.lastVisit !== today)
      setStreak({ days: streak.days + 1, lastVisit: today });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setReading(
        max <= 0 ? 0 : Math.min(100, Math.round((window.scrollY / max) * 100)),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lesson.id]);

  useEffect(() => {
    const nextBadges = achievements
      .filter((badge) => badge.rule(completed.length, completed))
      .map((badge) => badge.id);
    const merged = Array.from(new Set([...earnedBadges, ...nextBadges]));
    if (merged.length !== earnedBadges.length) setEarnedBadges(merged);
  }, [completed, earnedBadges, setEarnedBadges]);

  const unlockedBadges = achievements.filter((badge) =>
    earnedBadges.includes(badge.id),
  );

  const markComplete = () => {
    if (completed.includes(lesson.id)) return;
    setCompleted([...completed, lesson.id]);
    setToast("Achievement progress updated");
    setTimeout(() => setToast(""), 2200);
  };

  const toggleBookmark = () => {
    setBookmarks((items) =>
      items.includes(lesson.id)
        ? items.filter((id) => id !== lesson.id)
        : [...items, lesson.id],
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <AnimatePresence>{toast && <Toast text={toast} />}</AnimatePresence>
      <div className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 lg:hidden">
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 dark:border-slate-700"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <Link to="/" className="flex items-center gap-2 font-black">
          <CodeMark /> JS Mastery
        </Link>
        <ThemeButton theme={theme} setTheme={setTheme} />
      </div>
      <div className="mx-auto grid max-w-[1720px] items-start lg:grid-cols-[320px_minmax(0,1fr)_320px]">
        <Sidebar
          completed={completed}
          expanded={expanded}
          setExpanded={setExpanded}
          query={query}
          setQuery={setQuery}
          activeId={lesson.id}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />
        <main className="min-w-0 px-4 py-8 md:px-8 lg:px-10">
          <LessonView
            lesson={lesson}
            completed={completed.includes(lesson.id)}
            bookmarked={bookmarks.includes(lesson.id)}
            markComplete={markComplete}
            toggleBookmark={toggleBookmark}
          />
        </main>
        <RightRail
          progress={progress}
          reading={reading}
          lesson={lesson}
          completed={completed}
          bookmarks={bookmarks}
          streak={streak}
          badges={unlockedBadges}
          theme={theme}
          setTheme={setTheme}
        />
      </div>
    </div>
  );
}

function Sidebar({
  completed,
  expanded,
  setExpanded,
  query,
  setQuery,
  activeId,
  mobileOpen,
  setMobileOpen,
}) {
  const filteredModules = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return modules;
    return modules
      .map((module) => ({
        ...module,
        lessons: module.lessons.filter((lesson) =>
          lesson.title.toLowerCase().includes(term),
        ),
      }))
      .filter((module) => module.lessons.length);
  }, [query]);

  const toggleModule = (id) => {
    setExpanded((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  };

  return (
    <motion.aside
      initial={{ x: mobileOpen ? -340 : 0, opacity: mobileOpen ? 0 : 1 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -340, opacity: 0 }}
      className={`${mobileOpen ? "fixed" : "hidden"} inset-y-0 left-0 z-50 w-[320px] border-r border-slate-200 bg-white/92 p-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/92 lg:sticky lg:top-4 lg:z-auto lg:block lg:self-start`}
    >
      <div className="mb-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-600 text-white">
            <CodeMark />
          </div>
          <div>
            <div className="font-black">JS Mastery</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Beginner roadmap
            </div>
          </div>
        </Link>
        <button
          className="grid h-9 w-9 place-items-center rounded-lg border border-slate-300 dark:border-slate-700 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>
      <label className="mb-5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <Search size={18} className="text-slate-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Topics..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </label>
      <nav className="space-y-3">
        {filteredModules.map((module) => {
          const ModuleIcon = module.icon;
          const moduleDone = module.lessons.filter((item) =>
            completed.includes(item.id),
          ).length;
          const isOpen = expanded.includes(module.id) || query;
          return (
            <section
              key={module.id}
              className="rounded-lg border border-slate-200 bg-white/60 p-2 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <button
                onClick={() => toggleModule(module.id)}
                className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <ModuleIcon size={17} className="shrink-0 text-indigo-500" />
                  <span className="truncate text-sm font-extrabold">
                    {module.title}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  {moduleDone}/{module.lessons.length}
                  <ChevronDown
                    size={16}
                    className={`transition ${isOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-1 pt-1">
                      {module.lessons.map((item) => (
                        <Link
                          key={item.id}
                          to={`/learn/${item.id}`}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-2 rounded-md px-2 py-2 text-sm transition ${
                            activeId === item.id
                              ? "bg-indigo-600 text-white shadow-glow"
                              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          }`}
                        >
                          {completed.includes(item.id) ? (
                            <Check size={15} />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                          )}
                          <span className="truncate">{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          );
        })}
        <section className="rounded-lg border border-dashed border-slate-300 p-3 dark:border-slate-700">
          <div className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-500 dark:text-slate-400">
            <Lock size={16} /> Future roadmap
          </div>
          <div className="grid grid-cols-2 gap-2">
            {lockedTopics.map((topic) => (
              <button
                key={topic}
                disabled
                className="truncate rounded-md bg-slate-100 px-2 py-2 text-left text-xs font-semibold text-slate-500 dark:bg-slate-900 dark:text-slate-500"
              >
                Locked: {topic}
              </button>
            ))}
          </div>
        </section>
      </nav>
    </motion.aside>
  );
}

function LessonView({
  lesson,
  completed,
  bookmarked,
  markComplete,
  toggleBookmark,
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={lesson.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-5xl"
      >
        <header className="glass rounded-lg p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <div className="text-sm font-bold text-indigo-600 dark:text-indigo-300">
                {lesson.moduleTitle}
              </div>
              <h1 className="mt-2 text-3xl font-black tracking-normal md:text-5xl">
                {lesson.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-indigo-700 dark:text-indigo-200">
                  {lesson.minutes} min read
                </span>
                <span className="rounded-full bg-sky-500/10 px-3 py-1 text-sky-700 dark:text-sky-200">
                  {lesson.difficulty}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-200">
                  {completed ? "Completed" : "In progress"}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={toggleBookmark}
                className="grid h-11 w-11 place-items-center rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900"
                aria-label="Bookmark"
              >
                {bookmarked ? (
                  <BookmarkCheck className="text-indigo-500" size={20} />
                ) : (
                  <Bookmark size={20} />
                )}
              </button>
              <button
                onClick={markComplete}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                <Check size={18} /> Mark Complete
              </button>
            </div>
          </div>
        </header>
        <section
          id="introduction"
          className="lesson-prose mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60 md:p-8"
        >
          <SectionTitle>Lesson Overview</SectionTitle>
          <p>{lesson.overview}</p>
        </section>
        <section
          id="real-world-analogy"
          className="lesson-prose mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60 md:p-8"
        >
          <SectionTitle>Real World Analogy</SectionTitle>
          <p>{lesson.analogy}</p>
        </section>
        {/* <section id="visual-explanation" className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60 md:p-8">
          <SectionTitle>Visual Explanation</SectionTitle>
          <VisualExplainer type={lesson.visual} />
        </section> */}
      <section
  id="visual-explanation"
  className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60 md:p-8"
>
  <SectionTitle>Visual Explanation</SectionTitle>

  {lesson.visualExplanation ? (
    <pre className="whitespace-pre-wrap text-sm leading-7">
      {lesson.visualExplanation}
    </pre>
  ) : (
    <VisualExplainer type={lesson.visual} />
  )}
</section>
     

       
       <ExampleSection lesson={lesson} />
<PracticeSection lesson={lesson} />
{/* //--changes// */}
{lesson.commonMistakes?.length > 0 && (
  <section
    id="common-mistakes"
    className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60"
  >
    <SectionTitle>Common Mistakes</SectionTitle>

    <ul className="mt-4 list-disc pl-5">
      {lesson.commonMistakes.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
)}

{lesson.bestPractices?.length > 0 && (
  <section
    id="best-practices"
    className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60"
  >
    <SectionTitle>Best Practices</SectionTitle>

    <ul className="mt-4 list-disc pl-5">
      {lesson.bestPractices.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
)}

{lesson.practice?.length > 0 && (
  <section
    id="practice"
    className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60"
  >
    <SectionTitle>Practice</SectionTitle>

    <ul className="mt-4 list-disc pl-5">
      {lesson.practice.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
)}

{lesson.summary && (
  <section
    id="summary"
    className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60"
  >
    <SectionTitle>Summary</SectionTitle>

    <p className="mt-4 text-slate-700 dark:text-slate-300">
      {lesson.summary}
    </p>
  </section>
)}
      </motion.article>
    </AnimatePresence>
  );
}

function VisualExplainer({ type }) {
  const common =
    "rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70";
  if (type === "variable") {
    return (
      <div className={`${common} grid gap-4 md:grid-cols-[180px_1fr]`}>
        <div className="rounded-lg border-2 border-indigo-400 bg-white p-4 text-center font-mono shadow-sm dark:bg-slate-900">
          <div className="text-xs font-bold text-slate-500">age</div>
          <div className="mt-3 rounded-md bg-indigo-600 px-4 py-5 text-3xl font-black text-white">
            20
          </div>
        </div>
        <div className="grid content-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <p>
            The name points to a value, so your code can reuse the value later.
          </p>
          <div className="font-mono text-xs text-indigo-600 dark:text-indigo-300">
            let age = 20;
          </div>
        </div>
      </div>
    );
  }
  if (type === "hoisting" || type === "tdz") {
    return (
      <div className={`${common} space-y-4`}>
        {[
          "Creation phase",
          "Declaration registered",
          type === "tdz" ? "TDZ until initialized" : "var starts as undefined",
          "Execution phase",
        ].map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-center gap-3"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-600 text-sm font-black text-white">
              {index + 1}
            </div>
            <div className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-sky-500"
                style={{ width: `${(index + 1) * 25}%` }}
              />
            </div>
            <div className="w-44 text-sm font-bold">{step}</div>
          </motion.div>
        ))}
      </div>
    );
  }
  if (type === "reference") {
    return (
      <div className={`${common} grid gap-5 md:grid-cols-2`}>
        <MemoryBox title="Primitive copy" rows={["a = 10", "b = 10"]} />
        <MemoryBox
          title="Reference copy"
          rows={["userA -> #42", "userB -> #42", "#42 { name: Ada }"]}
        />
      </div>
    );
  }
  if (type === "truthy") return <TruthyGame />;
  if (type === "loop") return <LoopAnimation />;
  if (type === "floating") {
    return (
      <div className={`${common} text-center`}>
        <div className="font-mono text-2xl font-black">0.1 + 0.2</div>
        <div className="mx-auto my-5 h-2 max-w-lg overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <motion.div
            className="h-full bg-indigo-600"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 1.2 }}
          />
        </div>
        <div className="inline-flex rounded-lg bg-amber-100 px-4 py-3 font-mono text-sm font-black text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">
          0.30000000000000004
        </div>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          The binary representation is extremely close, but not exact, so
          JavaScript reveals the tiny difference.
        </p>
      </div>
    );
  }
  return (
    <div className={`${common} grid gap-3 md:grid-cols-3`}>
      {["Input", "JavaScript engine", "Output"].map((label, index) => (
        <div
          key={label}
          className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-900"
        >
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-lg bg-indigo-500/10 text-lg font-black text-indigo-600">
            {index + 1}
          </div>
          <div className="font-extrabold">{label}</div>
        </div>
      ))}
    </div>
  );
}

function MemoryBox({ title, rows }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
      <div className="mb-3 text-sm font-extrabold text-indigo-600 dark:text-indigo-300">
        {title}
      </div>
      <div className="space-y-2 font-mono text-sm">
        {rows.map((row) => (
          <div
            key={row}
            className="rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800"
          >
            {row}
          </div>
        ))}
      </div>
    </div>
  );
}

function TruthyGame() {
  const values = ["0", '"hello"', '""', "[]", "null", "42"];
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mb-4 text-sm font-bold text-slate-600 dark:text-slate-300">
        Classify values by how JavaScript sees them in a condition.
      </div>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {values.map((value) => {
          const truthy = !["0", '""', "null"].includes(value);
          return (
            <motion.div
              whileHover={{ y: -3 }}
              key={value}
              className={`rounded-lg p-4 font-mono font-black ${truthy ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-200" : "bg-rose-500/12 text-rose-700 dark:text-rose-200"}`}
            >
              {value}
              <div className="mt-2 text-xs font-sans">
                {truthy ? "Truthy" : "Falsy"}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function LoopAnimation() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mb-5 font-mono text-sm font-bold">
        for(let i = 1; i &lt;= 3; i++)
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {["i = 1", "i = 2", "i = 3", "Condition failed"].map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.12 }}
            className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-900"
          >
            <div className="text-xs font-bold text-slate-500">
              {index < 3 ? `Step ${index + 1}` : "Loop Ends"}
            </div>
            <div className="mt-2 font-mono text-lg font-black">{step}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ExampleSection({ lesson }) {
  const [code, setCode] = useState(lesson.code);
  const [output, setOutput] = useState(lesson.output);

  useEffect(() => {
    setCode(lesson.code);
    setOutput(lesson.output);
  }, [lesson]);

  const runCode = () => {
    const logs = [];
    try {
      Function(
        "console",
        code,
      )({ log: (...args) => logs.push(args.join(" ")) });
      setOutput(logs.join("\n") || "(no output)");
    } catch (error) {
      setOutput(error.message);
    }
  };

  return (
    <section id="example" className="mt-6 grid gap-6 lg:grid-cols-2">
      <div className="rounded-lg bg-slate-950 p-5 text-white shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <SectionTitle light>Example</SectionTitle>
          <button
            onClick={runCode}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white"
          >
            <Play size={14} /> Run
          </button>
        </div>
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="min-h-52 w-full resize-y rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-sm leading-6 text-sky-100 outline-none focus:border-indigo-500"
        />
      </div>
      <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900/60">
        <SectionTitle>Output</SectionTitle>
        <pre className="mt-3 min-h-24 whitespace-pre-wrap rounded-lg bg-slate-100 p-4 font-mono text-sm text-slate-800 dark:bg-slate-950 dark:text-slate-100">
          {output}
        </pre>
        <SectionTitle className="mt-5">Explanation</SectionTitle>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Read each line from top to bottom. JavaScript stores values, evaluates
          expressions, and sends visible results to the console.
        </p>
      </div>
    </section>
  );
}

function PracticeSection({ lesson }) {
  const [answer, setAnswer] = useState("");
  const [choice, setChoice] = useState("");
  return (
    <section
      id="practice"
      className="mt-6 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900/60 md:p-8"
    >
      <SectionTitle>Try It Yourself</SectionTitle>
      <div className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 p-4 text-sm font-semibold text-indigo-900 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-100">
        {lesson.challenge}
      </div>
      <textarea
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        placeholder="Write your answer..."
        className="mt-4 min-h-28 w-full rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
      />
      <div id="quiz" className="mt-8">
        <SectionTitle>Quiz</SectionTitle>
        <p className="mt-3 font-semibold">{lesson.quiz.question}</p>
        <div className="mt-4 grid gap-2">
          {lesson.quiz.options.map((option) => (
            <button
              key={option}
              onClick={() => setChoice(option)}
              className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition ${
                choice === option
                  ? option === lesson.quiz.answer
                    ? "border-emerald-400 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200"
                    : "border-rose-400 bg-rose-500/10 text-rose-700 dark:text-rose-200"
                  : "border-slate-200 hover:border-indigo-300 dark:border-slate-800"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function RightRail({
  progress,
  reading,
  lesson,
  completed,
  bookmarks,
  streak,
  badges,
  theme,
  setTheme,
}) {
  const bookmarkedLesson = allLessons.find((item) =>
    bookmarks.includes(item.id),
  );
  return (
    <aside className="hidden self-start border-l border-slate-200 p-5 dark:border-slate-800 lg:sticky lg:top-4 lg:block">
      <div className="mb-5 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-indigo-500"
        >
          <LayoutDashboard size={17} /> Landing
        </Link>
        <ThemeButton theme={theme} setTheme={setTheme} />
      </div>
      <div className="space-y-4">
        <ProgressCard
          progress={progress}
          label="Course Completed"
          icon={Gauge}
        />
        <SmallMeter label="Reading Progress" value={reading} />
        <div className="glass rounded-lg p-4">
          <div className="mb-3 text-sm font-extrabold">On This Page</div>
          <div className="space-y-2">
            {toc.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                className="block rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {index + 1}. {item}
              </a>
            ))}
          </div>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="text-sm font-extrabold">Continue Learning</div>
          <div className="mt-3 text-lg font-black">{lesson.title}</div>
          <div className="mt-2 text-xs font-bold text-slate-500">
            {progress}% completed
          </div>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-extrabold">
            <Bookmark size={16} /> Bookmark
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">
            {bookmarkedLesson ? bookmarkedLesson.title : "No bookmarks yet"}
          </div>
          <Link
            to="/bookmarks"
            className="mt-3 inline-flex text-xs font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
          >
            View all bookmarks
          </Link>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="flex items-center gap-2 text-lg font-black">
            <Flame className="text-orange-500" size={20} /> {streak.days} Day
            Streak
          </div>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-extrabold">
            <Trophy size={17} /> Achievement Badges
          </div>
          <div className="grid gap-2">
            {achievements.map((badge) => {
              const unlocked = badges.some((item) => item.id === badge.id);
              return (
                <div
                  key={badge.id}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-bold ${unlocked ? "bg-slate-100 dark:bg-slate-800" : "border border-dashed border-slate-300 text-slate-400 dark:border-slate-700"}`}
                >
                  <badge.icon
                    size={16}
                    className={unlocked ? "text-indigo-500" : "text-slate-400"}
                  />{" "}
                  {badge.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}

function ProgressCard({ progress, label, icon: Icon }) {
  return (
    <div className="glass rounded-lg p-5 text-center">
      <div
        className="relative mx-auto grid h-32 w-32 place-items-center rounded-full"
        style={{
          background: `conic-gradient(rgb(79 70 229) ${progress}%, rgba(148,163,184,.18) 0)`,
        }}
      >
        <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
          <div>
            <Icon className="mx-auto mb-1 text-indigo-500" size={20} />
            <div className="text-2xl font-black">{progress}%</div>
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm font-bold text-slate-500">{label}</div>
    </div>
  );
}

function SmallMeter({ label, value }) {
  return (
    <div className="glass rounded-lg p-4">
      <div className="mb-2 flex items-center justify-between text-sm font-extrabold">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-2 rounded-full bg-sky-500 transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="glass rounded-lg p-4 md:p-5"
    >
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className="rounded-lg bg-slate-950 p-4 text-white">
          <div className="mb-4 h-8 rounded-md bg-indigo-500/30" />
          {["Foundations", "Variables", "Operators", "Loops"].map(
            (item, index) => (
              <div
                key={item}
                className="mb-2 flex items-center gap-2 rounded-md bg-white/8 px-3 py-2 text-sm"
              >
                <span
                  className={`h-2 w-2 rounded-full ${index < 2 ? "bg-emerald-400" : "bg-slate-600"}`}
                />
                {item}
              </div>
            ),
          )}
        </div>
        <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-indigo-500">
                Variables & Data Types
              </div>
              <div className="mt-1 text-2xl font-black">Hoisting</div>
            </div>
            <div className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-200">
              42%
            </div>
          </div>
          <VisualExplainer type="hoisting" />
        </div>
      </div>
    </motion.div>
  );
}

function RoadmapPreview() {
  return (
    <div className="glass rounded-lg p-6">
      <h2 className="text-2xl font-black">Roadmap Preview</h2>
      <div className="mt-5 grid gap-3">
        {modules.slice(0, 5).map((module, index) => (
          <div
            key={module.id}
            className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900"
          >
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-500/10 font-black text-indigo-600">
              {index + 1}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold">{module.title}</div>
              <div className="text-sm text-slate-500">
                {module.lessons.length} guided lessons
              </div>
            </div>
            <Award className="text-indigo-500" size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const data = [
    ["Aarav", "The memory diagrams finally made variables click."],
    ["Mia", "Feels like a paid product, but easy enough for day one."],
    ["Noah", "The roadmap keeps me moving without getting lost."],
  ];
  return (
    <div className="grid gap-4">
      {data.map(([name, text]) => (
        <div key={name} className="glass rounded-lg p-5">
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            "{text}"
          </p>
          <div className="mt-4 font-black">{name}</div>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children, light, className = "" }) {
  return (
    <h2
      className={`text-base font-black tracking-normal ${light ? "text-white" : "text-slate-950 dark:text-white"} ${className}`}
    >
      {children}
    </h2>
  );
}

function ThemeButton({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function Toast({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed left-1/2 top-5 z-[80] -translate-x-1/2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white shadow-glow dark:bg-white dark:text-slate-950"
    >
      {text}
    </motion.div>
  );
}

function CodeMark() {
  return <span className="font-mono text-sm font-black">JS</span>;
}

export default App;
