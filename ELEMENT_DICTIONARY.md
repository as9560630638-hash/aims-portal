# AIMS Portal (`https://aimsportal.com/`) — Legacy Site Dictionary & Redesign Specification

> **Source crawled:** `https://aimsportal.com/` (saved raw HTML in `scraped_pages/`)
> **Brand:** **Anand Info Media Solutions Pvt Ltd** (`AIMS Portal`)
> **Project Root:** `C:\pb projects\aims\`

---

## Part 1 — Legacy Content Preserved from `https://aimsportal.com/`

### Brand Identity & Contacts (Exact Verified Strings)
- **Legal Company Name:** `Anand Info Media Solutions Pvt Ltd`
- **Short Navbar Brand:** `Anand Info Media Solutions` (AIMS)
- **Tagline:** `Web Deployment & AI Solutions` *(expanded in redesign to include Engineering & AI Internships)*
- **Phone / Helpline:** `+91 9034524029` (`tel:9034524029`, short display `9034524029`)
- **Email:** `info@anandinfomedia.com`
- **Copyright:** `© 2026 Anand Info Media Solutions Pvt Ltd. All Rights Reserved.`
- **Legacy Images / Logos:** None on the legacy site (`0` `<img>` tags, `0` `<svg>`, no favicon). Custom Nano Banana assets are generated in `public/assets/img/`.

### Legacy Navigation (`index.php`, `about.php`, `services.php`, `projects.php`, `blog.php`, `contact.php`, `admin/login.php`)
- `Home` (`index.php`)
- `About Us` (`about.php`)
- `Services` (`services.php`)
- `Projects` (`projects.php`)
- `Blog` (`blog.php`)
- `Reach Us` (`contact.php`)
- CTA Button: `9034524029` (`tel:9034524029`)
- Footer link: `Admin Login` (`admin/login.php`)

### Legacy Page Content Map

#### 1. Home (`scraped_pages/index.html`)
- **Hero Badge:** `Web Deployment & AI Solutions`
- **Hero H1:** `Next-Gen Web Deployment & AI Solutions`
- **Hero Lead:** `Empowering businesses with intelligent automation, cloud architecture, and scalable web applications.`
- **Hero CTAs:** `Start Your Project` (`contact.php`), `Call 9034524029` (`tel:9034524029`)
- **Welcome Section:**
  - H2: `Welcome to Anand Info Media Solutions Pvt Ltd`
  - Body: `At Anand Info Media Solutions Pvt Ltd, we bridge the gap between cutting-edge Artificial Intelligence and robust web deployment. Whether you need custom LLM integration, automated workflows, or enterprise cloud hosting, our team delivers measurable results.`
- **Our Core Solutions (3 cards):**
  1. `AI & Machine Learning Solutions` — `Custom AI chatbots, predictive analytics, computer vision, and workflow automation tailored to your business.`
  2. `Cloud & Web Deployment` — `Zero-downtime CI/CD pipelines, AWS/GCP server management, Docker containerization, and high-speed web hosting.`
  3. `Custom Web Development` — `Full-stack enterprise web applications, SaaS platforms, and dynamic portals built for performance and security.`
- **Featured Deployments & AI Projects (2 case studies):**
  1. Badge: `Web Deployment` | Client: `ShopKart Retail` | Title: `AutoScale E-Commerce Cloud` | Summary: `Migrated a high-traffic retail platform to a load-balanced Kubernetes cluster with 99.99% uptime.`
  2. Badge: `AI Solution` | Client: `FinCorp India` | Title: `FinBot AI Assistant` | Summary: `Deployed an NLP-driven customer support assistant reducing ticket resolution time by 65%.`

#### 2. About Us (`scraped_pages/about.html`)
- **Banner:** `About Anand Info Media Solutions Pvt Ltd` — `Innovating the Digital Landscape with AI & Cloud Excellence`
- **Who We Are:** `Founded with a vision to democratize enterprise-grade AI and seamless web deployment, Anand Info Media Solutions Pvt Ltd has helped startups and established enterprises scale securely. Our core strength lies in combining modern full-stack engineering with predictive AI models.`
- **Callout:** `Need a custom AI or Cloud consultation? Call our engineering desk directly at 9034524029.`
- **Why Choose Us? (4 pillars):**
  - `Enterprise AI & LLM Integration`
  - `99.9% Uptime Cloud Deployment`
  - `Scalable Full-Stack Architecture`
  - `24/7 Dedicated Technical Support`

#### 3. Services (`scraped_pages/services.html`)
- **Banner:** `Our Services` — `End-to-End Web Deployment & Artificial Intelligence Engineering`
- **Service Cards (3):** Same 3 core solutions above, each with `Enquire Now` CTA (`contact.php`).

#### 4. Projects (`scraped_pages/projects.html`)
- **Banner:** `Our Projects` — `Successful Web Deployments & AI Case Studies`
- **Case Studies:** `AutoScale E-Commerce Cloud` (ShopKart Retail), `FinBot AI Assistant` (FinCorp India).

#### 5. Blog (`scraped_pages/blog.html`)
- **Banner:** `Insights & Tech Blog` — `Latest Updates on AI, DevOps, and Web Engineering`
- **Posts (2):**
  1. `How AI Agents are Transforming Indian Enterprises in 2026` — `By Anand Tech Team | Published on 05 Dec 2026` — `Artificial Intelligence has moved beyond simple chat interfaces. Today, autonomous AI agents handle end-to-end operations from supply chain forecasting to automated code deployment...`
  2. `Best Practices for Zero-Downtime Web Deployment` — `By DevOps Lead | Published on 05 Dec 2026` — `Deploying updates without disrupting active users is critical. Using Blue-Green deployment strategies and automated health checks ensures seamless releases...`

#### 6. Reach Us (`scraped_pages/contact.html`)
- **Banner:** `Reach Us` — `Let's Discuss Your Next Web Deployment or AI Project`
- **Direct Contact Card:** `+91 9034524029`, `info@anandinfomedia.com`, `Anand Info Media Solutions Pvt Ltd`
- **Inquiry Form Fields (`POST`):**
  - `Your Name *` (`name="name"`, required)
  - `Phone Number *` (`name="phone"`, required)
  - `Email Address *` (`name="email"`, required)
  - `Service Interested In` (`name="subject"`, optional, placeholder `e.g. AI Chatbot, Web Hosting`)
  - `Project Details *` (`name="message"`, required)
  - Submit button: `Submit Inquiry`

#### 7. Admin Login (`scraped_pages/admin_login.html`)
- Centered auth card: `Admin Panel` / `Anand Info Media Solutions Pvt Ltd`, `Username`, `Password`, `Login`, `← Back to Website`.

---

## Part 2 — Redesign & New Internship Academy Product Requirements

The redesigned **AIMS Portal** upgrades `aimsportal.com` from a static 7-page IT services brochure into an integrated **Internship Brochure, Student Enrollment & Checkout Platform, GeeksforGeeks-Style Tutorial Hub, Project Submission Workflow, and Verifiable Certification Portal**, backed by **Anand Info Media Solutions Pvt Ltd**'s enterprise engineering desk.

### 1. Public Brochure & Conversion Pages (`/`, `/internships`, `/internships/[slug]`, `/certifications`, `/about`, `/services`, `/contact`)
- **Hero & Brand Positioning:** Position **Anand Info Media Solutions (AIMS)** as an industry-backed engineering studio & internship academy where interns build real-world **Web Development** and **AI & Machine Learning** systems with production engineers.
- **Internship Program Catalog & Pricing Brochure (`/internships` + featured on `/`):**
  - Two flagship internship domains:
    1. **Web Development Internships** (e.g., *Frontend & UI Engineering Track*, *Full-Stack Next.js & Cloud Deployment Track* — durations like 4 Weeks / 8 Weeks / 12 Weeks or Foundation / Pro / Capstone tiers)
    2. **AI & Machine Learning Internships** (e.g., *Applied Python & ML Foundations Track*, *Generative AI, LLMs & Autonomous Agents Track* — durations/tiers)
  - Clear transparent **Pricing Tiers** (INR `₹` pricing, clear inclusions: written GeeksforGeeks-style tutorials, mentored code reviews, mandatory capstone project evaluations, verified internship completion certificate + Letter of Recommendation on Capstone tier, batch schedule).
  - **What We Teach (Curriculum Breakdown):** Expandable module syllabus per program, tech stack badges (React, Next.js, TypeScript, Node/Prisma, PostgreSQL, Docker, Python, PyTorch/Scikit-learn, LangChain/RAG, FastAPI), and direct preview links into sample tutorials.
- **Certifications Showcase (`/certifications` + `/verify` + `/verify/[code]`):**
  - Visual breakdown of certificates provided:
    1. **Certificate of Internship Completion** (earned after reading core tutorials + mentor approval of required projects)
    2. **Project Excellence / Capstone Distinction Badge** (for top-scoring project submissions)
    3. **QR / Unique Verification ID** (`/verify/[certificateCode]` public lookup so recruiters and colleges can verify student name, track, completion date, and approved project titles).
  - Renders a realistic live Certificate Specimen preview using our custom holographic Nano Banana seal (`/assets/img/cert-seal.png`).

### 2. Student Sign Up / Sign In, Enrollment & Payment Checkout (`/login`, `/register`, `/checkout/[programSlug]`, `/dashboard`)
- **Direct Student Registration & Sign In:** Students can create an account (Name, Email, Phone, College/University, Password) or sign in directly from the navbar/program CTA (`Enroll & Pay`).
- **Checkout & Payment Flow (`/checkout/[programSlug]`):**
  - Select program track + pricing tier/duration + optional promo/scholarship code (server-validated).
  - Real server-side `Order` / `Payment` + `Enrollment` creation inside `prisma.$transaction`.
  - Pluggable Payment Gateway architecture: supports **Razorpay** (or Stripe) webhook/signature verification via `.env` keys when configured, **plus** an explicit documented **Test / Sandbox Checkout Mode** in local dev so full end-to-end student enrollment & payment testing works non-mocked against the SQLite/Postgres DB (`Payment` record -> `PAID` -> active `Enrollment` unlocked immediately!).
- **Payment Receipt & Invoice:** Students see active enrollments, payment receipt ID, amount paid, and cohort status in `/dashboard`.

### 3. GeeksforGeeks-Style Written Tutorial Hub (`/tutorials`, `/tutorials/[trackSlug]/[articleSlug]`)
- **Familiar Technical Documentation / GfG Reading UX:**
  - Left collapsible **Curriculum Sidebar** grouped by Module -> Topic / Chapter (`Web Development` & `AI-ML`), showing difficulty tags (`Beginner`, `Intermediate`, `Advanced`), estimated read time, and green checkmarks for completed chapters.
  - Main editorial reading pane: crisp typography, structured concept explanations, architecture diagrams/callouts (`Tip`, `Important`, `Interview Note`), **syntax-highlighted multi-language code blocks with one-click Copy**, complexity/key-takeaway summary boxes, and **Previous / Next Topic** footer navigation.
  - **"Mark as Completed"** interactive progress button persisted to DB (`TutorialProgress`), updating the student's track completion percentage!
  - **Access Model:** Public sample/preview chapters (so visitors & search engines can read real material right from the brochure!) + full deep-dive modules & project starter guides unlocked for enrolled students (or previewable cleanly).
  - **Search & Filter:** Instant keyword search across tutorial titles/tags + filter by track (`All`, `Web Development`, `AI & ML`).

### 4. Required Internship Projects & Submission Workflow (`/dashboard/projects` + `/admin/submissions`)
- Every internship program defines **mandatory hands-on projects** students must build and submit to complete the internship (e.g., 2–3 structured projects per track with problem statement, functional requirements, grading rubric, and starter checklist).
- **Student Submission Form:**
  - Submit GitHub Repository URL, Live Deployed URL (Vercel/Render/HuggingFace/Colab), optional Demo Video URL, and Implementation Notes.
  - Tracks submission status: `NOT_STARTED` → `SUBMITTED` → `CHANGES_REQUESTED` (shows mentor feedback!) → `APPROVED`.
- **Automatic Completion & Certification:**
  - Once a student completes required tutorials and receives `APPROVED` status on all required projects for their enrolled program, Admin/Mentor (or one-click "Issue Certificate" action after verification) issues a cryptographically unique `Certificate` (`AIMS-2026-WEB-XXXX` / `AIMS-2026-AIML-XXXX`), viewable and printable in `/dashboard/certificates` and publicly verifiable at `/verify/[code]`.

### 5. Admin & Mentor Portal (`/admin`)
- Preserves and upgrades the legacy `/admin/login.php` (`Admin Panel`) into a clean role-gated Next.js Admin Workspace (`/admin`):
  - **Students & Enrollments:** View enrolled students, payment statuses, revenue totals.
  - **Programs & Pricing:** Create/edit internship tracks, tiers, prices, and active promos.
  - **Tutorial CMS:** Create/edit/publish GfG-style written tutorial articles (Markdown/rich content, module order, preview flag).
  - **Project Submissions Queue:** Review student GitHub/Live URLs, enter rubric scores & mentor feedback, click **Approve** or **Request Changes**, and issue **Verified Certificates**.
  - **Enterprise Client Inquiries:** View and manage project inquiries submitted via `/contact` (replacing legacy PHP mail/DB form).
