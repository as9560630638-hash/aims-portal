import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding AIMS Portal database...");

  // ── USERS ─────────────────────────────────────────────────────────────────
  const adminHash = await bcrypt.hash("Admin@2026!", 12);
  const studentHash = await bcrypt.hash("Student@2026!", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@aimsportal.com" },
    update: {},
    create: {
      name: "AIMS Admin",
      email: "admin@aimsportal.com",
      phone: "+919034524029",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  const student1 = await prisma.user.upsert({
    where: { email: "demo.student@aimsportal.com" },
    update: {},
    create: {
      name: "Priya Sharma",
      email: "demo.student@aimsportal.com",
      phone: "+919876543210",
      college: "IIT Delhi",
      passwordHash: studentHash,
      role: "STUDENT",
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: "demo.aiml@aimsportal.com" },
    update: {},
    create: {
      name: "Arjun Mehta",
      email: "demo.aiml@aimsportal.com",
      phone: "+919123456789",
      college: "NIT Warangal",
      passwordHash: studentHash,
      role: "STUDENT",
    },
  });

  console.log(`✅ Users: admin, 2 demo students`);

  // ── PROGRAMS ──────────────────────────────────────────────────────────────
  const webPrograms = [
    {
      slug: "web-dev-foundation",
      title: "Frontend & UI Engineering",
      trackSlug: "web-development",
      trackName: "Web Development",
      tier: "Foundation",
      durationWeeks: 4,
      priceInr: 2999,
      originalPriceInr: 4999,
      description:
        "Master HTML5, CSS3, JavaScript ES2024, and React fundamentals by building real production UIs. Perfect for beginners entering the engineering track.",
      highlights: JSON.stringify([
        "Live mentor code reviews",
        "5 hands-on projects",
        "Certificate of completion",
        "Letter of Recommendation",
        "Job referral support",
      ]),
      syllabus: JSON.stringify([
        {
          module: "HTML5 & Modern CSS",
          topics: [
            "Semantic HTML5",
            "Flexbox & CSS Grid",
            "CSS Variables & Animations",
            "Responsive Design Patterns",
          ],
        },
        {
          module: "JavaScript ES2024",
          topics: [
            "DOM Manipulation",
            "Async/Await & Promises",
            "Fetch API & REST",
            "Error Handling Patterns",
          ],
        },
        {
          module: "React Fundamentals",
          topics: [
            "Components & Props",
            "State & Lifecycle",
            "React Hooks",
            "Routing with React Router",
          ],
        },
        {
          module: "Capstone Project",
          topics: [
            "Portfolio site",
            "GitHub deployment",
            "Code review sessions",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Git",
        "Vercel",
      ]),
      batchStart: "2026-02-01",
    },
    {
      slug: "web-dev-pro",
      title: "Full-Stack Next.js & Cloud",
      trackSlug: "web-development",
      trackName: "Web Development",
      tier: "Pro",
      durationWeeks: 8,
      priceInr: 5999,
      originalPriceInr: 9999,
      description:
        "End-to-end full-stack engineering with Next.js 15, TypeScript, Prisma, PostgreSQL, Docker, and cloud deployment. Build production-grade systems.",
      highlights: JSON.stringify([
        "Weekly 1:1 mentor sessions",
        "8 real-world projects",
        "Full-Stack Certificate",
        "LinkedIn recommendation",
        "Interview prep sessions",
        "Job referral network",
      ]),
      syllabus: JSON.stringify([
        {
          module: "Next.js 15 & TypeScript",
          topics: [
            "App Router Architecture",
            "Server Components & SSR",
            "API Routes & Middleware",
            "Type-safe Forms with Zod",
          ],
        },
        {
          module: "Database Engineering",
          topics: [
            "Prisma ORM",
            "PostgreSQL & SQLite",
            "Query Optimization",
            "Database Migrations",
          ],
        },
        {
          module: "Authentication & Security",
          topics: [
            "JWT & Sessions",
            "RBAC & Permissions",
            "OWASP Top 10",
            "Rate Limiting",
          ],
        },
        {
          module: "Cloud Deployment",
          topics: ["Docker & Containers", "AWS/GCP Basics", "CI/CD Pipelines", "Vercel & Render"],
        },
        {
          module: "Capstone",
          topics: [
            "SaaS product build",
            "Live deployment",
            "Performance audit",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "Next.js",
        "TypeScript",
        "React",
        "Prisma",
        "PostgreSQL",
        "Docker",
        "AWS",
        "Vercel",
      ]),
      batchStart: "2026-02-01",
    },
    {
      slug: "web-dev-capstone",
      title: "Full-Stack Capstone Intensive",
      trackSlug: "web-development",
      trackName: "Web Development",
      tier: "Capstone",
      durationWeeks: 12,
      priceInr: 9999,
      originalPriceInr: 15999,
      description:
        "The complete engineering immersion. All Pro content plus system design, micro-services, Redis caching, real-time features, and a production-grade capstone.",
      highlights: JSON.stringify([
        "Dedicated senior mentor",
        "12+ production projects",
        "Capstone Distinction Certificate",
        "Letter of Recommendation",
        "Mock interviews (5 rounds)",
        "Placement assistance",
        "Alumni network access",
      ]),
      syllabus: JSON.stringify([
        {
          module: "Advanced Architecture",
          topics: [
            "System Design",
            "Microservices",
            "Event-Driven Architecture",
          ],
        },
        {
          module: "Performance & Scale",
          topics: [
            "Redis Caching",
            "CDN Strategy",
            "Database Indexing",
            "Load Testing",
          ],
        },
        {
          module: "Real-Time Features",
          topics: ["WebSockets", "Server-Sent Events", "Optimistic Updates"],
        },
        {
          module: "Production Capstone",
          topics: [
            "Full SaaS product",
            "Live traffic handling",
            "Monitoring & Alerts",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "Next.js",
        "TypeScript",
        "Redis",
        "PostgreSQL",
        "Docker",
        "K8s",
        "AWS",
        "Prisma",
        "WebSockets",
      ]),
      batchStart: "2026-02-01",
    },
  ];

  const aimlPrograms = [
    {
      slug: "aiml-foundation",
      title: "Applied Python & ML Foundations",
      trackSlug: "ai-ml",
      trackName: "AI & Machine Learning",
      tier: "Foundation",
      durationWeeks: 4,
      priceInr: 3499,
      originalPriceInr: 5999,
      description:
        "Learn Python for data science, NumPy, Pandas, Matplotlib, and classical ML algorithms (regression, classification, clustering) with hands-on datasets.",
      highlights: JSON.stringify([
        "Mentor-guided labs",
        "4 ML mini-projects",
        "Certificate of completion",
        "Kaggle starter kit",
        "Job referral support",
      ]),
      syllabus: JSON.stringify([
        {
          module: "Python for Data Science",
          topics: [
            "NumPy & Pandas",
            "Matplotlib & Seaborn",
            "Data Cleaning",
            "EDA Techniques",
          ],
        },
        {
          module: "Classical ML",
          topics: [
            "Linear & Logistic Regression",
            "Decision Trees & Random Forests",
            "K-Means & DBSCAN",
            "Model Evaluation Metrics",
          ],
        },
        {
          module: "Applied Projects",
          topics: [
            "Titanic Survival Predictor",
            "House Price Model",
            "Customer Churn Analysis",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "Python",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Matplotlib",
        "Jupyter",
      ]),
      batchStart: "2026-02-15",
    },
    {
      slug: "aiml-pro",
      title: "Deep Learning & LLM Engineering",
      trackSlug: "ai-ml",
      trackName: "AI & Machine Learning",
      tier: "Pro",
      durationWeeks: 8,
      priceInr: 6999,
      originalPriceInr: 11999,
      description:
        "PyTorch deep learning, computer vision (CNNs), NLP transformers, fine-tuning LLMs, and deploying ML models as production APIs with FastAPI.",
      highlights: JSON.stringify([
        "Weekly deep-dives with ML engineers",
        "7 real AI projects",
        "Deep Learning Certificate",
        "HuggingFace model hosting",
        "Interview prep",
        "Placement network",
      ]),
      syllabus: JSON.stringify([
        {
          module: "Deep Learning with PyTorch",
          topics: [
            "Neural Networks from Scratch",
            "CNNs & ResNet",
            "Transfer Learning",
            "Model Training Loops",
          ],
        },
        {
          module: "NLP & Transformers",
          topics: [
            "Tokenization & Embeddings",
            "BERT & GPT Architecture",
            "Fine-Tuning with HuggingFace",
            "Sentiment & Classification",
          ],
        },
        {
          module: "LLM Engineering",
          topics: [
            "Prompt Engineering",
            "RAG Systems with LangChain",
            "OpenAI & Groq APIs",
            "Evaluation & Benchmarking",
          ],
        },
        {
          module: "ML Deployment",
          topics: [
            "FastAPI model serving",
            "Docker containers",
            "HuggingFace Spaces",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "Python",
        "PyTorch",
        "HuggingFace",
        "LangChain",
        "FastAPI",
        "Docker",
        "OpenAI",
      ]),
      batchStart: "2026-02-15",
    },
    {
      slug: "aiml-capstone",
      title: "Generative AI & Autonomous Agents",
      trackSlug: "ai-ml",
      trackName: "AI & Machine Learning",
      tier: "Capstone",
      durationWeeks: 12,
      priceInr: 11999,
      originalPriceInr: 19999,
      description:
        "The complete AI engineering track. Build autonomous agents, multimodal pipelines, production RAG systems, and deploy enterprise-grade AI products.",
      highlights: JSON.stringify([
        "1:1 ML scientist mentorship",
        "10+ AI products built",
        "Generative AI Distinction Certificate",
        "Letter of Recommendation",
        "Mock interviews (5 rounds)",
        "Placement & freelance network",
        "Research paper guidance",
      ]),
      syllabus: JSON.stringify([
        {
          module: "Advanced LLM Systems",
          topics: [
            "Multi-agent architectures",
            "Tool use & function calling",
            "Long-context RAG",
            "LLM evaluation frameworks",
          ],
        },
        {
          module: "Multimodal AI",
          topics: [
            "Vision-Language Models",
            "Image & video generation",
            "Speech recognition",
          ],
        },
        {
          module: "Production AI Engineering",
          topics: [
            "LLMOps & monitoring",
            "Cost optimization",
            "Safety & alignment basics",
          ],
        },
        {
          module: "Capstone Product",
          topics: [
            "End-to-end AI SaaS",
            "Live deployment",
            "Demo day presentation",
          ],
        },
      ]),
      techStack: JSON.stringify([
        "Python",
        "PyTorch",
        "LangChain",
        "LangGraph",
        "OpenAI",
        "Anthropic",
        "FastAPI",
        "Pinecone",
        "Docker",
      ]),
      batchStart: "2026-02-15",
    },
  ];

  for (const p of [...webPrograms, ...aimlPrograms]) {
    await prisma.program.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }
  console.log(`✅ Programs: 6 programs (3 Web Dev + 3 AI/ML)`);

  // ── PROMO CODES ───────────────────────────────────────────────────────────
  await prisma.promoCode.upsert({
    where: { code: "AIMS25" },
    update: {},
    create: {
      code: "AIMS25",
      discountPct: 25,
      usesLeft: 50,
    },
  });
  await prisma.promoCode.upsert({
    where: { code: "EARLYBIRD" },
    update: {},
    create: {
      code: "EARLYBIRD",
      discountPct: 15,
      usesLeft: 100,
      expiresAt: new Date("2026-03-01"),
    },
  });
  console.log(`✅ Promo codes: AIMS25 (25% off), EARLYBIRD (15% off)`);

  // ── TUTORIAL MODULES & ARTICLES (Web Dev) ────────────────────────────────
  const webModules = [
    {
      trackSlug: "web-development",
      slug: "html-css-fundamentals",
      title: "HTML5 & CSS Fundamentals",
      order: 1,
    },
    {
      trackSlug: "web-development",
      slug: "javascript-essentials",
      title: "JavaScript Essentials",
      order: 2,
    },
    {
      trackSlug: "web-development",
      slug: "react-fundamentals",
      title: "React Fundamentals",
      order: 3,
    },
    {
      trackSlug: "web-development",
      slug: "nextjs-fullstack",
      title: "Next.js & Full-Stack",
      order: 4,
    },
    {
      trackSlug: "web-development",
      slug: "databases-and-apis",
      title: "Databases & APIs",
      order: 5,
    },
  ];

  const aiModules = [
    {
      trackSlug: "ai-ml",
      slug: "python-data-science",
      title: "Python for Data Science",
      order: 1,
    },
    {
      trackSlug: "ai-ml",
      slug: "classical-ml",
      title: "Classical Machine Learning",
      order: 2,
    },
    {
      trackSlug: "ai-ml",
      slug: "deep-learning",
      title: "Deep Learning with PyTorch",
      order: 3,
    },
    {
      trackSlug: "ai-ml",
      slug: "nlp-transformers",
      title: "NLP & Transformers",
      order: 4,
    },
    {
      trackSlug: "ai-ml",
      slug: "llm-engineering",
      title: "LLM Engineering & Agents",
      order: 5,
    },
  ];

  const createdModules: Record<string, string> = {};

  for (const m of [...webModules, ...aiModules]) {
    const mod = await prisma.tutorialModule.upsert({
      where: { trackSlug_slug: { trackSlug: m.trackSlug, slug: m.slug } },
      update: {},
      create: m,
    });
    createdModules[`${m.trackSlug}:${m.slug}`] = mod.id;
  }

  // ── TUTORIALS ─────────────────────────────────────────────────────────────
  const tutorials = [
    // Web Dev — HTML/CSS
    {
      trackSlug: "web-development",
      moduleKey: "web-development:html-css-fundamentals",
      articleSlug: "html5-semantic-structure",
      title: "HTML5 Semantic Structure",
      difficulty: "Beginner",
      readMinutes: 8,
      isPreview: true,
      order: 1,
      tags: JSON.stringify(["HTML5", "Semantic HTML", "Accessibility"]),
      excerpt:
        "Learn why semantic HTML matters and how to structure modern web pages with meaningful elements.",
      content: `# HTML5 Semantic Structure

## Why Semantics Matter

Semantic HTML uses elements that describe their own meaning to both the browser and the developer. Instead of using \`<div>\` for everything, modern HTML5 gives you purpose-built elements that improve accessibility, SEO, and maintainability.

> **Note:** Search engines like Google weight content in semantic elements (like \`<article>\`, \`<h1>\`) higher than content buried in generic \`<div>\` tags.

## Core Semantic Elements

| Element | Purpose |
|---------|---------|
| \`<header>\` | Page or section header |
| \`<nav>\` | Navigation links |
| \`<main>\` | Primary page content |
| \`<article>\` | Self-contained content |
| \`<section>\` | Thematic grouping |
| \`<aside>\` | Related sidebar content |
| \`<footer>\` | Page or section footer |

## Basic Page Structure

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
</head>
<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/projects">Projects</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main>
    <article>
      <h1>Building Modern Web Apps</h1>
      <p>An introduction to semantic HTML...</p>
    </article>

    <aside>
      <h2>Related Articles</h2>
      <!-- sidebar content -->
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Your Name</p>
  </footer>
</body>
</html>
\`\`\`

## Interview Tip

> **Interview Tip:** Interviewers frequently ask why \`<div>\` soup is bad. The answer is: it harms screen reader navigation, reduces SEO signal strength, and makes CSS targeting fragile. Always use semantic elements first.

## Accessibility Benefits

Screen readers (used by millions of visually impaired users) rely on semantic structure to navigate pages. With proper semantics:
- Users can jump directly to \`<main>\` content
- \`<nav>\` landmarks are announced
- \`<article>\` elements get described as self-contained

## Forms & Inputs

Forms are a critical semantic area. Always pair labels with inputs:

\`\`\`html
<!-- ❌ Bad — no label association -->
<div>Name: <input type="text" /></div>

<!-- ✅ Good — explicit label -->
<label for="name">Your Name</label>
<input type="text" id="name" name="name" required />

<!-- ✅ Also Good — implicit label -->
<label>
  Your Name
  <input type="text" name="name" required />
</label>
\`\`\`

## Key Takeaways

- Use \`<section>\` when content needs a heading; use \`<div>\` only for styling hooks
- Every \`<img>\` needs \`alt\` text (empty string \`alt=""\` for decorative images)
- Heading hierarchy matters: one \`<h1>\` per page, \`<h2>\`→\`<h3>\` in order
- Forms must have associated \`<label>\` elements for every input
`,
    },
    // Web Dev — JS
    {
      trackSlug: "web-development",
      moduleKey: "web-development:javascript-essentials",
      articleSlug: "async-await-promises",
      title: "Async/Await & Promises",
      difficulty: "Intermediate",
      readMinutes: 12,
      isPreview: true,
      order: 1,
      tags: JSON.stringify([
        "JavaScript",
        "Async",
        "Promises",
        "ES2024",
      ]),
      excerpt:
        "Master asynchronous JavaScript: understand the event loop, Promises, and the async/await syntax that makes async code readable.",
      content: `# Async/Await & Promises

## The Problem: Callback Hell

Before Promises, handling async operations (network requests, file I/O) meant nesting callbacks:

\`\`\`javascript
// ❌ Callback hell — hard to read & debug
fetchUser(userId, (user) => {
  fetchPosts(user.id, (posts) => {
    fetchComments(posts[0].id, (comments) => {
      console.log(comments); // deeply nested
    });
  });
});
\`\`\`

## Promises — The Solution

A Promise represents a value that will be available in the future:

\`\`\`javascript
// Creating a Promise
const fetchUser = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: "Priya" });
      else reject(new Error("Invalid ID"));
    }, 1000);
  });
};

// Using Promise chains
fetchUser(1)
  .then(user => fetchPosts(user.id))
  .then(posts => fetchComments(posts[0].id))
  .then(comments => console.log(comments))
  .catch(err => console.error("Error:", err));
\`\`\`

## Async/Await — Readable Async Code

\`async/await\` is syntax sugar over Promises that makes async code look synchronous:

\`\`\`javascript
// ✅ Clean async/await version
async function loadDashboard(userId) {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchPosts(user.id);
    const comments = await fetchComments(posts[0].id);
    return { user, posts, comments };
  } catch (error) {
    console.error("Failed to load dashboard:", error);
    throw error; // re-throw so the caller can handle it
  }
}
\`\`\`

> **Architecture Note:** Always wrap \`await\` calls in \`try/catch\` blocks. Unhandled promise rejections crash Node.js processes in production.

## Parallel Execution with Promise.all

Running async operations in sequence is slow when they're independent:

\`\`\`javascript
// ❌ Sequential — 3 seconds total
const user = await fetchUser(id);    // 1s
const posts = await fetchPosts(id);  // 1s
const stats = await fetchStats(id);  // 1s

// ✅ Parallel — ~1 second total
const [user, posts, stats] = await Promise.all([
  fetchUser(id),
  fetchPosts(id),
  fetchStats(id),
]);
\`\`\`

## Error Handling Patterns

\`\`\`javascript
// Pattern 1: try/catch (cleanest for async/await)
async function getPost(id) {
  try {
    const response = await fetch(\`/api/posts/\${id}\`);
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    return await response.json();
  } catch (err) {
    console.error("getPost failed:", err);
    return null; // graceful fallback
  }
}

// Pattern 2: .catch() on Promise chains
fetch("/api/data")
  .then(res => res.json())
  .then(data => processData(data))
  .catch(err => handleError(err));
\`\`\`

## Real-World: Fetch API

\`\`\`javascript
async function createEnrollment(programId, token) {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": \`Bearer \${token}\`,
    },
    body: JSON.stringify({ programId }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Checkout failed");
  }

  return response.json();
}
\`\`\`

## Key Takeaways

- \`async\` functions always return a Promise
- \`await\` pauses execution until the Promise settles
- Use \`Promise.all\` for parallel independent operations
- Always handle rejections — either with \`try/catch\` or \`.catch()\`
- \`Promise.allSettled\` is useful when you want all results even if some fail
`,
    },
    // Web Dev — React
    {
      trackSlug: "web-development",
      moduleKey: "web-development:react-fundamentals",
      articleSlug: "react-hooks-deep-dive",
      title: "React Hooks Deep Dive",
      difficulty: "Intermediate",
      readMinutes: 15,
      isPreview: false,
      order: 1,
      tags: JSON.stringify([
        "React",
        "Hooks",
        "useState",
        "useEffect",
        "useCallback",
      ]),
      excerpt:
        "Master the five most important React hooks: useState, useEffect, useContext, useCallback, and useMemo — with real patterns used in production.",
      content: `# React Hooks Deep Dive

## Why Hooks?

Before React 16.8, stateful logic lived only in class components. Hooks let you use state and lifecycle features in functional components, making code shorter, more reusable, and easier to test.

## useState — Local Component State

\`\`\`tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // ✅ Use functional updates when new state depends on old
  const increment = () => setCount(prev => prev + 1);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
\`\`\`

## useEffect — Side Effects

\`\`\`tsx
import { useEffect, useState } from "react";

function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      const res = await fetch(\`/api/users/\${userId}\`);
      const data = await res.json();
      if (!cancelled) setUser(data);
    }

    loadUser();

    // Cleanup: cancel stale requests
    return () => { cancelled = true; };
  }, [userId]); // Re-run when userId changes

  if (!user) return <p>Loading...</p>;
  return <h1>{user.name}</h1>;
}
\`\`\`

> **Interview Tip:** Always return a cleanup function from useEffect when it starts async work or subscribes to events. This prevents "setState on unmounted component" warnings and stale closure bugs.

## useCallback — Memoized Functions

\`\`\`tsx
import { useCallback, useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState<string[]>([]);

  // ✅ Stable function reference — won't trigger child re-renders
  const addTodo = useCallback((text: string) => {
    setTodos(prev => [...prev, text]);
  }, []); // empty deps = created once

  return <TodoInput onAdd={addTodo} />;
}
\`\`\`

## useMemo — Expensive Computation

\`\`\`tsx
import { useMemo } from "react";

function StudentStats({ enrollments }) {
  // Only recalculates when enrollments changes
  const stats = useMemo(() => ({
    total: enrollments.length,
    active: enrollments.filter(e => e.status === "ACTIVE").length,
    completed: enrollments.filter(e => e.status === "COMPLETED").length,
  }), [enrollments]);

  return <div>{stats.active} active students</div>;
}
\`\`\`

## Custom Hooks — Reusable Logic

Extract shared logic into custom hooks:

\`\`\`tsx
// hooks/useApi.ts
function useApi<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Usage
function Dashboard() {
  const { data, loading, error } = useApi<User>("/api/auth/me");
  if (loading) return <Spinner />;
  if (error) return <Error message={error} />;
  return <Welcome name={data!.name} />;
}
\`\`\`

## Key Takeaways

- \`useState\`: use functional updates (\`prev => ...\`) when new state depends on old
- \`useEffect\`: always clean up — cancel fetches, remove listeners
- \`useCallback\`: stabilize function references passed to memoized children
- \`useMemo\`: memoize expensive computations (not every computation — benchmark first)
- Custom hooks: extract any logic used in 2+ components
`,
    },
    // AI/ML — Python
    {
      trackSlug: "ai-ml",
      moduleKey: "ai-ml:python-data-science",
      articleSlug: "pandas-data-analysis",
      title: "Data Analysis with Pandas",
      difficulty: "Beginner",
      readMinutes: 10,
      isPreview: true,
      order: 1,
      tags: JSON.stringify(["Python", "Pandas", "Data Analysis", "EDA"]),
      excerpt:
        "Master the most important Pandas operations for cleaning, transforming, and analyzing real-world datasets.",
      content: `# Data Analysis with Pandas

## Why Pandas?

Pandas is the backbone of data science in Python. It gives you two powerful data structures — \`Series\` (1D) and \`DataFrame\` (2D table) — with over 200 built-in operations for loading, cleaning, transforming, and analyzing data.

\`\`\`python
import pandas as pd
import numpy as np

# Load a CSV dataset
df = pd.read_csv("students.csv")
print(df.shape)   # (1000, 8) — 1000 rows, 8 columns
print(df.dtypes)  # column types
print(df.head())  # first 5 rows
\`\`\`

## Exploring Your Data

\`\`\`python
# Statistical summary
df.describe()

# Check for missing values
df.isnull().sum()

# Count unique values in a column
df["program"].value_counts()
\`\`\`

> **Note:** Always run \`df.info()\` and \`df.describe()\` before any analysis. Missing data and incorrect dtypes are the #1 cause of silent ML bugs.

## Filtering & Selecting

\`\`\`python
# Select columns
df[["name", "score", "program"]]

# Filter rows
high_scorers = df[df["score"] > 85]

# Multiple conditions
web_high = df[(df["program"] == "web-dev") & (df["score"] > 80)]

# Query syntax (more readable)
top_students = df.query("score > 90 and status == 'ACTIVE'")
\`\`\`

## Handling Missing Data

\`\`\`python
# Drop rows with any missing values
df_clean = df.dropna()

# Fill missing values
df["score"] = df["score"].fillna(df["score"].median())
df["college"] = df["college"].fillna("Not specified")

# Drop rows where specific columns are null
df = df.dropna(subset=["email", "name"])
\`\`\`

## GroupBy — Aggregation

\`\`\`python
# Average score per program
df.groupby("program")["score"].mean()

# Multiple aggregations
summary = df.groupby("program").agg({
    "score": ["mean", "std", "count"],
    "age": "median"
})

# Pivot table
pivot = df.pivot_table(
    values="score",
    index="program",
    columns="tier",
    aggfunc="mean"
)
\`\`\`

## Applying Functions

\`\`\`python
# Apply a function to a column
df["grade"] = df["score"].apply(lambda x:
    "A" if x >= 90 else
    "B" if x >= 80 else
    "C" if x >= 70 else "F"
)

# Apply to entire rows
def enrollment_status(row):
    if row["score"] > 85 and row["projects_done"] >= 3:
        return "ELIGIBLE_FOR_CERT"
    return "IN_PROGRESS"

df["cert_status"] = df.apply(enrollment_status, axis=1)
\`\`\`

## Real-World Example: Student Analysis

\`\`\`python
import pandas as pd

df = pd.read_csv("enrollments.csv")

# Completion rate by program
completion = (
    df.groupby("program")["status"]
    .apply(lambda x: (x == "COMPLETED").sum() / len(x) * 100)
    .round(1)
    .rename("completion_rate_%")
)

# Top performing colleges
top_colleges = (
    df.groupby("college")
    .agg(avg_score=("score", "mean"), count=("id", "count"))
    .query("count >= 5")  # only colleges with 5+ students
    .sort_values("avg_score", ascending=False)
    .head(10)
)

print(completion)
print(top_colleges)
\`\`\`

## Key Takeaways

- \`df.info()\` and \`df.describe()\` before every analysis
- Use \`.query()\` for readable filtering with multiple conditions
- \`groupby().agg()\` for multi-column aggregations
- \`fillna()\` / \`dropna()\` based on domain knowledge, not blindly
- \`apply()\` with a lambda for custom transformations
`,
    },
    // AI/ML — LLM Engineering
    {
      trackSlug: "ai-ml",
      moduleKey: "ai-ml:llm-engineering",
      articleSlug: "building-rag-systems",
      title: "Building RAG Systems with LangChain",
      difficulty: "Advanced",
      readMinutes: 20,
      isPreview: false,
      order: 1,
      tags: JSON.stringify([
        "LangChain",
        "RAG",
        "LLM",
        "Vector DB",
        "OpenAI",
      ]),
      excerpt:
        "Build a production-ready Retrieval-Augmented Generation (RAG) system that answers questions from your own documents with cited sources.",
      content: `# Building RAG Systems with LangChain

## What is RAG?

Retrieval-Augmented Generation (RAG) combines the reasoning power of LLMs with real-time document retrieval. Instead of relying on the LLM's training data (which can be outdated or wrong), RAG systems:

1. **Retrieve** relevant documents from your own knowledge base
2. **Augment** the prompt with those documents as context
3. **Generate** an answer grounded in the retrieved facts

> **Architecture Note:** RAG solves the two biggest LLM problems in production: hallucination and knowledge cutoff. Every serious enterprise AI product uses it.

## System Architecture

\`\`\`
User Query
    ↓
[Embedding Model] → Query Vector
    ↓
[Vector DB Search] → Top-k Relevant Chunks
    ↓
[Prompt Assembly] → "Answer using this context: ..."
    ↓
[LLM] → Grounded Answer + Sources
\`\`\`

## Setup

\`\`\`bash
pip install langchain langchain-openai langchain-community chromadb pypdf tiktoken
\`\`\`

## Step 1: Document Loading & Chunking

\`\`\`python
from langchain.document_loaders import PyPDFLoader, DirectoryLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

# Load documents
loader = DirectoryLoader("./docs", glob="**/*.pdf", loader_cls=PyPDFLoader)
documents = loader.load()

# Chunk documents — critical parameter tuning
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,       # characters per chunk
    chunk_overlap=200,     # overlap to preserve context across chunks
    separators=["\\n\\n", "\\n", " ", ""],
)
chunks = splitter.split_documents(documents)
print(f"Created {len(chunks)} chunks from {len(documents)} documents")
\`\`\`

## Step 2: Embeddings & Vector Store

\`\`\`python
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma

# Create embeddings
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

# Build vector store
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db",
)

# Persist for reuse
vectorstore.persist()
print("Vector store created and persisted")
\`\`\`

## Step 3: RAG Chain with Citations

\`\`\`python
from langchain_openai import ChatOpenAI
from langchain.chains import RetrievalQAWithSourcesChain
from langchain.prompts import PromptTemplate

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

# Custom prompt that asks for grounded answers
prompt_template = """You are an expert assistant for AIMS Portal.
Use ONLY the following context to answer the question.
If the answer is not in the context, say "I don't have that information."
Always cite the source document.

Context:
{summaries}

Question: {question}

Answer (with source):"""

prompt = PromptTemplate(
    template=prompt_template,
    input_variables=["summaries", "question"],
)

chain = RetrievalQAWithSourcesChain.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever(
        search_type="mmr",          # Maximal Marginal Relevance — reduces redundancy
        search_kwargs={"k": 5},
    ),
    chain_type_kwargs={"prompt": prompt},
    return_source_documents=True,
)
\`\`\`

## Step 4: Query & Evaluate

\`\`\`python
def ask(question: str):
    result = chain({"question": question})

    print(f"Q: {question}")
    print(f"A: {result['answer']}")
    print(f"Sources: {result['sources']}")
    print()

    return result

ask("What are the prerequisites for the AI/ML Capstone program?")
ask("How does the certification verification work?")
\`\`\`

## Production Considerations

\`\`\`python
# 1. Use a persistent vector store (Pinecone, Weaviate, Qdrant for prod)
from langchain_community.vectorstores import Pinecone
import pinecone

# 2. Add reranking for better relevance
from langchain.retrievers import ContextualCompressionRetriever
from langchain.retrievers.document_compressors import LLMChainExtractor

compressor = LLMChainExtractor.from_llm(llm)
compression_retriever = ContextualCompressionRetriever(
    base_compressor=compressor,
    base_retriever=vectorstore.as_retriever()
)

# 3. Add conversational memory
from langchain.memory import ConversationBufferWindowMemory
from langchain.chains import ConversationalRetrievalChain

memory = ConversationBufferWindowMemory(
    k=5,  # keep last 5 turns
    memory_key="chat_history",
    return_messages=True,
)

conv_chain = ConversationalRetrievalChain.from_llm(
    llm=llm,
    retriever=vectorstore.as_retriever(),
    memory=memory,
)
\`\`\`

## Key Takeaways

- Chunk size matters: 500–1500 chars is the sweet spot for most docs
- MMR retrieval reduces redundancy compared to simple similarity search
- Always cite sources — it builds trust and lets users verify answers
- For production, replace Chroma with Pinecone/Qdrant for scale
- Reranking (Cohere, BGE) significantly improves retrieval quality
`,
    },
  ];

  for (const t of tutorials) {
    const moduleId = createdModules[t.moduleKey];
    if (!moduleId) continue;
    await prisma.tutorial.upsert({
      where: {
        trackSlug_articleSlug: {
          trackSlug: t.trackSlug,
          articleSlug: t.articleSlug,
        },
      },
      update: {},
      create: {
        moduleId,
        trackSlug: t.trackSlug,
        articleSlug: t.articleSlug,
        title: t.title,
        content: t.content,
        excerpt: t.excerpt,
        difficulty: t.difficulty,
        readMinutes: t.readMinutes,
        isPreview: t.isPreview,
        order: t.order,
        tags: t.tags,
      },
    });
  }
  console.log(`✅ Tutorials: ${tutorials.length} articles across 2 tracks`);

  // ── PROJECT REQUIREMENTS ──────────────────────────────────────────────────
  const webDevPro = await prisma.program.findUnique({
    where: { slug: "web-dev-pro" },
  });
  const aimlPro = await prisma.program.findUnique({
    where: { slug: "aiml-pro" },
  });

  if (webDevPro) {
    const existing = await prisma.projectRequirement.findFirst({
      where: { programId: webDevPro.id, title: "Personal Portfolio & Blog" },
    });
    if (!existing) {
      await prisma.projectRequirement.createMany({
        data: [
          {
            programId: webDevPro.id,
            title: "Personal Portfolio & Blog",
            description:
              "Build a fully responsive personal portfolio site with a blog section. Deploy to Vercel with custom domain.",
            rubric: JSON.stringify([
              "Responsive on mobile, tablet, and desktop",
              "At least 3 projects showcased with live demos",
              "Blog with at least 2 technical posts",
              "Contact form with real email delivery",
              "Lighthouse score > 90 on all metrics",
            ]),
            order: 1,
          },
          {
            programId: webDevPro.id,
            title: "Full-Stack SaaS MVP",
            description:
              "Build a production-ready SaaS app with Next.js, Prisma, and Stripe payment integration. Must have user auth, dashboard, and subscription logic.",
            rubric: JSON.stringify([
              "User registration & login with secure sessions",
              "Stripe checkout and webhook handling",
              "Protected dashboard with user data",
              "Admin panel to view subscriptions",
              "Deployed on Vercel + Railway",
            ]),
            order: 2,
          },
        ],
      });
    }
  }

  if (aimlPro) {
    const existing = await prisma.projectRequirement.findFirst({
      where: { programId: aimlPro.id, title: "ML Model Pipeline" },
    });
    if (!existing) {
      await prisma.projectRequirement.createMany({
        data: [
          {
            programId: aimlPro.id,
            title: "ML Model Pipeline",
            description:
              "Train and evaluate a machine learning model on a real dataset. Publish results as a Jupyter notebook on GitHub and deploy an interactive demo on HuggingFace Spaces.",
            rubric: JSON.stringify([
              "Complete EDA with Pandas and Matplotlib",
              "Model training with at least 3 algorithms compared",
              "Cross-validation and proper train/test split",
              "Confusion matrix, F1, AUC-ROC reported",
              "Live HuggingFace Spaces demo",
            ]),
            order: 1,
          },
          {
            programId: aimlPro.id,
            title: "LLM-Powered Application",
            description:
              "Build a production-ready LLM application using LangChain and OpenAI API. Can be a RAG system, an AI tutor, a code explainer, or a customer support bot.",
            rubric: JSON.stringify([
              "Uses RAG or tool-use, not just raw completions",
              "FastAPI or Streamlit interface deployed",
              "Handles edge cases (empty context, refusals)",
              "Cost and latency measured and documented",
              "Source code on GitHub with README",
            ]),
            order: 2,
          },
        ],
      });
    }
  }
  console.log(`✅ Project requirements seeded`);

  // ── DEMO ENROLLMENT for student1 (Web Dev Pro) ───────────────────────────
  const webDevProProgram = await prisma.program.findUnique({
    where: { slug: "web-dev-pro" },
  });

  if (webDevProProgram) {
    const existingOrder = await prisma.order.findFirst({
      where: { userId: student1.id, programId: webDevProProgram.id },
    });

    if (!existingOrder) {
      const order = await prisma.order.create({
        data: {
          userId: student1.id,
          programId: webDevProProgram.id,
          amountInr: webDevProProgram.priceInr,
          status: "PAID",
        },
      });

      await prisma.payment.create({
        data: {
          orderId: order.id,
          gateway: "sandbox",
          gatewayPaymentId: "sandbox_demo_pay_001",
          amountInr: webDevProProgram.priceInr,
          status: "SUCCESS",
        },
      });

      await prisma.enrollment.create({
        data: {
          userId: student1.id,
          programId: webDevProProgram.id,
          orderId: order.id,
          status: "ACTIVE",
          startedAt: new Date(),
        },
      });
    }
  }
  console.log(`✅ Demo enrollment: Priya → Web Dev Pro (ACTIVE)`);

  console.log(`
╔══════════════════════════════════════════════════════╗
║           AIMS Portal Seed Complete ✅               ║
╠══════════════════════════════════════════════════════╣
║  Admin:   admin@aimsportal.com / Admin@2026!         ║
║  Student: demo.student@aimsportal.com / Student@2026!║
║  Student: demo.aiml@aimsportal.com / Student@2026!   ║
╠══════════════════════════════════════════════════════╣
║  Promo codes: AIMS25 (25% off), EARLYBIRD (15% off)  ║
╚══════════════════════════════════════════════════════╝
  `);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
