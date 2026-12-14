# Mohammad Sahil — Personal Portfolio

A cinematic, space-inspired, single-page portfolio for **Mohammad Sahil**, a MERN Stack Developer with 2+ years of professional experience. The experience should feel immersive and memorable while keeping the content clear, fast, accessible, and recruiter-friendly.

## 1. Product goal

Build a polished portfolio that helps recruiters, engineering leads, and potential clients quickly understand:

- Who Sahil is and what kind of developer he is.
- His professional experience and strongest technical skills.
- The projects he has contributed to and his specific role in each.
- His additional work with AI, RAG, MCP, LLM integrations, and n8n automation.
- How to contact him or view his professional profiles.

**Primary audience:** recruiters and hiring teams. **Secondary audience:** freelance clients and collaborators.

**Positioning:** Full-Stack Developer focused on React, Node.js, and AI-powered automation. Keep the supporting description accurate: frontend is Sahil's strongest area, with professional experience in full-stack development and additional hands-on AI/automation work. Do not present him as a senior AI engineer or claim expertise beyond the resume.

Suggested hero copy:

> **Building modern web experiences with React, Node.js & AI-powered automation.**
>
> MERN Stack Developer with 2+ years of professional experience building responsive applications, integrations, and automation workflows.

## 2. Design direction

**Theme:** deep-space galaxy mixed with a premium, minimal cosmic interface.

- Use a near-black / deep-navy foundation, subtle stars, restrained nebula gradients, soft blue-violet highlights, and occasional luminous accents.
- Create a cinematic but uncluttered hero with an interactive 3D ringed planet as the main visual.
- Keep typography, project content, navigation, and calls to action highly readable.
- Use generous spacing, clear visual hierarchy, subtle borders, and restrained glow effects.
- The result should feel like a premium developer portfolio, not a game dashboard or a busy sci-fi control panel.
- Support a consistent visual language across all sections; do not introduce unrelated visual styles.

### Inspiration

Use these as references for direction, not templates to copy:

- https://nareshkhatri.dev/
- https://suraj-prajapati-portfolio.vercel.app/
- https://reactbits.dev/ — use selected components/effects where they genuinely improve the experience.

## 3. Required page structure

Build one responsive SPA with smooth in-page navigation. Do not create separate content pages or add a backend for the initial release.

1. **Hero** — name, positioning, short introduction, primary actions (`Explore Projects`, `Contact Me`), and interactive 3D planet.
2. **About** — concise professional introduction and developer focus.
3. **Tech Stack** — grouped skills: Frontend, Backend, AI & Automation, Tools & Platforms.
4. **Experience** — chronological professional timeline.
5. **Featured Projects** — project cards with role, summary, technologies, and available links.
6. **AI & Automation** — dedicated presentation of n8n workflows, RAG document chat, MCP exploration, and LLM/tool integrations. Clearly distinguish professional work from learning or personal work.
7. **Contact** — public email, GitHub, LinkedIn, and a clear contact CTA.

Include a sticky navigation bar with active-section indication, smooth scrolling, and a back-to-top action. Keep the navigation compact and usable on mobile.

## 4. Hero and interaction requirements

### Hero visual

- Create a rotating 3D planet with rings, a subtle atmosphere, stars/particles, and gentle cursor-responsive movement.
- Keep the text and CTA buttons in normal, accessible HTML rather than embedding them in the WebGL canvas.
- The planet should enhance the introduction without obscuring it.
- Use a lightweight fallback (static CSS/image-based visual or gradient composition) when WebGL is unavailable or on constrained devices.

### Motion system

Use animation intentionally and avoid competing animation systems:

- **Three.js / React Three Fiber / Drei:** the hero planet, atmosphere, rings, and space particles.
- **GSAP + ScrollTrigger:** selected section entrances and a small number of scroll-driven storytelling effects.
- **Framer Motion:** UI transitions, card hover/focus states, navigation feedback, and small component-level transitions.
- **React Bits:** selectively adopt suitable text effects, backgrounds, and micro-interactions; review each component's bundle and accessibility impact before adding it.

Do not animate the same element with both GSAP and Framer Motion. Avoid excessive parallax, constant motion, long intro sequences, or scroll hijacking. Respect `prefers-reduced-motion`.

## 5. Technology stack

Use the following stack unless a genuine compatibility issue requires a documented change:

| Area | Technology |
|---|---|
| Build tool | Vite |
| UI framework | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Component library | shadcn/ui only where useful |
| 3D | Three.js via React Three Fiber and Drei |
| Animation | GSAP + ScrollTrigger and Framer Motion |
| Reusable effects | Selected React Bits components |
| Icons | Lucide React |
| Hosting | Vercel |

Use a client-side SPA with no router unless a real requirement emerges. No database, authentication, CMS, or custom backend is required for the first version. Keep dependencies purposeful; do not add a library just because it appears in the suggested stack.

## 6. Resume-based content

Treat the supplied resume as the source of truth. Keep descriptions concise and professionally worded. You may improve grammar and presentation, but **never invent** employers, responsibilities, metrics, awards, dates, project outcomes, users, revenue, or technologies.

### Profile

- **Name:** Mohammad Sahil
- **Title:** MERN Stack Developer | React.js | Next.js | Node.js
- **Location:** Chandigarh, India
- **Email:** mohdsahil3718@gmail.com
- **Experience statement:** 2+ years of professional experience
- **Education:** Bachelor of Computer Applications (BCA), Punjab University, 2020–2023, 77%

Do not show the phone number in the website UI. Before publishing the downloadable resume publicly, confirm that the user is comfortable with the phone number and other personal details contained in the PDF being public.

### Skills

Group the resume skills into readable categories:

- **Frontend:** HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Gatsby, Redux, Redux Toolkit, Tailwind CSS, Material UI, Ant Design, SCSS/SASS, Bootstrap, React Hook Form, Formik, Yup.
- **Backend:** Node.js, Express.js, MongoDB, REST APIs, JWT authentication, Socket.IO, API integration.
- **AI & Automation:** n8n, LLM integrations, AI workflows, RAG, MCP, AI agents, tool calling, generative AI.
- **Tools & Platforms:** Git, GitHub, Jira, Vercel, Netlify, Lighthouse, Mantis.
- **Other:** Responsive web development, SEO, website performance optimization, payment gateway integration.

Do not imply equal proficiency across every listed skill. Make the strongest emphasis on React, JavaScript/TypeScript, and frontend development.

### Professional experience

**Associate Web Developer — Webspero Solutions**  
*June 2024 – Present*

- Develop and maintain responsive web applications primarily using React.js, with hands-on experience in Next.js and Gatsby across client projects.
- Contribute to backend development using Node.js, Express.js, and MongoDB, including authentication, API development, database operations, and integrations for an in-house project.
- Integrate REST APIs, authentication flows, forms, and third-party services.
- Implement frontend payment flows for Razorpay and Bitcoin, including payment UI, API integration, and success/failure handling.
- Build reusable frontend components and implement features from business requirements, designs, and client feedback.
- Work on SEO and performance optimization, including Lighthouse-based analysis.
- Build n8n automation workflows involving email, Slack, spreadsheets, APIs, and LLM-based responses.
- Built a RAG-based document-chat application for internal AI learning; explored MCP, AI agents, tool calling, and generative AI, and shared learnings in internal sessions.
- Debug production and development issues, collaborate with backend developers, communicate with clients, estimate tasks, and provide technical updates.

**React.js Developer — Deftsoft Infomatics**  
*November 2023 – January 2024*

- Developed responsive interfaces using React.js and Ant Design.
- Managed application state with Redux and integrated APIs.
- Worked on UI components, debugging, and application enhancements; used Mantis for issue tracking.

### Selected projects

Present these in the recommended order. Use cinematic project cards with a screenshot/preview area, short summary, Sahil's contribution, relevant technologies, and links only when verified and supplied.

1. **PrizePump — Frontend Developer**
   - Developed major portions of the frontend for a React-based web application.
   - Implemented authentication, REST API integrations, and frontend payment flows for Razorpay and Bitcoin, including transaction states.
2. **Node Talk — MERN Stack Developer (Personal Project)**
   - Built a real-time chat application using the MERN stack and Socket.IO.
   - Includes JWT authentication, Bcrypt.js password hashing, MongoDB data management, and RESTful and Avatar API integration.
3. **VillaWay — Frontend / SEO & Performance**
   - Contributed to frontend development and SEO requirements.
   - Used Lighthouse to analyze and improve loading performance and overall user experience.
4. **Vibras — Frontend Developer**
   - Developed frontend pages, implemented feature updates, and delivered client-requested changes within an existing codebase.
5. **n8n Automation Projects — Automation / AI Workflows**
   - Developed workflows connecting email, Slack, spreadsheets, APIs, and LLM-based services to automate repetitive manual processes.
6. **RAG Document Chat — Internal Learning Project**
   - Built a practical document-chat application covering document ingestion, retrieval, and AI-generated responses.

For client work, show only information and assets that Sahil has permission to publish. If permission, URLs, or screenshots are unavailable, use a neutral designed placeholder and the resume-supported description. Do not fabricate product screenshots or claim ownership of the full product where the resume says Sahil contributed to frontend development.

## 7. Content and asset configuration

Keep portfolio content separate from component markup so it is easy to edit. Use typed data files for navigation, skills, experience, projects, and social links.

Create clear placeholders for information not present in the resume:

- GitHub profile URL — verify before publishing. The resume lists GitHub but does not provide its full URL.
- LinkedIn profile URL — verify before publishing. The resume lists LinkedIn but does not provide its full URL.
- Project live URLs and repository URLs — add only after confirmation.
- Project screenshots and preview images — use supplied assets only; otherwise use abstract visual placeholders.
- Additional project details, dates, and technologies — request confirmation before adding.

Suggested asset locations:

```text
public/
  assets/
    projects/
    resume/
    textures/
```

Place the approved public resume at `public/assets/resume/Mohammad_Sahil_Resume.pdf`. Do not assume it is approved for public download until the personal details in it have been checked.

## 8. UX, accessibility, and performance constraints

These are acceptance requirements, not optional polish:

- Responsive layouts for desktop, tablet, and mobile.
- Mobile navigation must be easy to open, close, and use.
- Main content and navigation must remain usable if WebGL fails or is disabled.
- Lazy-load the 3D scene and non-critical below-the-fold media.
- Keep the 3D scene lightweight; cap device pixel ratio and avoid unnecessarily expensive shaders, geometry, and particle counts.
- Pause or reduce animation when the page is hidden or the device is constrained where practical.
- Provide a reduced-motion experience for users who request it.
- Use semantic landmarks, descriptive link labels, keyboard-accessible controls, visible focus states, and sufficient color contrast.
- Avoid autoplay audio, forced scroll behavior, blocking loaders, and animation that prevents reading.
- Optimize images, fonts, and assets; avoid layout shifts and unnecessary re-renders.
- Keep the initial page useful before the 3D scene finishes loading.
- Verify production build and test on current desktop and mobile browsers.

## 9. Suggested project structure

Adapt as needed, but keep responsibilities separated and components reusable:

```text
src/
  app/
    App.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      HeroSection.tsx
      AboutSection.tsx
      SkillsSection.tsx
      ExperienceSection.tsx
      ProjectsSection.tsx
      AIWorkSection.tsx
      ContactSection.tsx
    3d/
      SpaceScene.tsx
      Planet.tsx
    ui/
  data/
    profile.ts
    skills.ts
    experience.ts
    projects.ts
    socialLinks.ts
  hooks/
  lib/
  styles/
  types/
public/
  assets/
```

Keep Three.js scene logic isolated from normal page sections. Use reusable section wrappers and shared design tokens. Avoid a monolithic `App.tsx`.

## 10. Implementation order

1. Set up Vite, React, TypeScript, Tailwind, linting, and the base project structure.
2. Build the full SPA with all seven sections using accurate resume content and responsive layouts.
3. Establish the space theme, typography, color tokens, navigation, and reusable cards.
4. Implement the hero 3D planet and its non-WebGL fallback.
5. Add GSAP scroll effects and Framer Motion UI interactions without overlapping animation ownership.
6. Add project previews, verified links, social links, and the approved resume asset when supplied.
7. Optimize performance, accessibility, mobile behavior, and reduced-motion handling.
8. Run a production build and fix errors, broken links, overflow, and console warnings.

Build the content and layout first; do not spend time polishing a complex 3D scene before the core portfolio is complete and usable.

## 11. Definition of done

The portfolio is ready when:

- All seven sections are present and work as one SPA.
- Navigation, anchor scrolling, active-section state, and back-to-top behavior work correctly.
- The hero 3D planet works on capable devices and has a graceful fallback.
- Animations are smooth, purposeful, and do not conflict with one another.
- All resume-based content is accurate and no unsupported claims have been added.
- Client projects and personal information are displayed only with appropriate permission.
- GitHub, LinkedIn, project, and resume links are verified before being enabled.
- The site is responsive, keyboard usable, readable with reduced motion, and performant on mobile.
- The project builds successfully and is ready to deploy to Vercel.

## 12. Instructions to the AI coding agent

Implement the portfolio described in this README. Make reasonable design decisions without repeatedly asking for approval. Treat the resume as the factual source of truth. Where information or assets are missing, create clearly marked placeholders and do not fabricate details. Prioritize a complete, polished, responsive portfolio over unnecessary visual complexity. Keep the code maintainable, type-safe, and deployment-ready.
