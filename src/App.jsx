import { useEffect, useRef, useState } from 'react'
import './App.css'

const roadmaps = {
  beginner: {
    label: 'Starting from scratch',
    detail: 'Start with the building blocks of the web.',
    steps: [
      {
        title: 'HTML & CSS foundations',
        time: '2 weeks',
        why: 'Every interface starts with structure and style. Learn how a page is built before adding behavior.',
        learn: [
          { title: 'Semantic structure', detail: 'Headings, landmarks, links, and accessible forms' },
          { title: 'CSS layout', detail: 'Flexbox, Grid, spacing, and sizing' },
          { title: 'Responsive foundations', detail: 'Viewport units, breakpoints, and mobile-first rules' },
        ],
      },
      {
        title: 'JavaScript essentials',
        time: '3 weeks',
        why: 'JavaScript turns static pages into interactive experiences and is the foundation for modern frontend tools.',
        learn: [
          { title: 'Core syntax', detail: 'Variables, functions, scope, and return values' },
          { title: 'Data & control flow', detail: 'Arrays, objects, conditions, and loops' },
          { title: 'Browser events', detail: 'Select elements, handle events, update the page' },
        ],
      },
      {
        title: 'Git & GitHub',
        time: '1 week',
        why: 'Version control helps you experiment safely and is how developers collaborate on real projects.',
        learn: [
          { title: 'Version history', detail: 'Stage changes and write useful commits' },
          { title: 'Branches', detail: 'Create a branch and merge finished work' },
          { title: 'GitHub basics', detail: 'Push code and understand a project README' },
        ],
      },
      {
        title: 'Build responsive pages',
        time: '2 weeks',
        why: 'Practice combining HTML and CSS by making layouts that work on phones, tablets, and desktops.',
        learn: [
          { title: 'Mobile-first CSS', detail: 'Start small, then add responsive breakpoints' },
          { title: 'Reusable patterns', detail: 'Build consistent spacing and page layouts' },
          { title: 'Browser devtools', detail: 'Inspect elements and debug layout issues' },
        ],
      },
      {
        title: 'Your first React app',
        time: '3 weeks',
        why: 'Once JavaScript feels familiar, React gives you a practical way to build larger interfaces from components.',
        learn: [
          { title: 'Components & props', detail: 'Split a UI into reusable pieces' },
          { title: 'State & events', detail: 'Respond to clicks and update the interface' },
          { title: 'Portfolio project', detail: 'Plan, build, and share a small React app' },
        ],
      },
    ],
  },
  basics: {
    label: 'I know the basics',
    detail: 'Connect the dots and get comfortable in the browser.',
    steps: [
      {
        title: 'JavaScript in the browser',
        time: '2 weeks',
        why: 'A solid grasp of the DOM, events, and async code makes framework concepts much easier to understand.',
        learn: [
          { title: 'DOM interaction', detail: 'Select elements, listen for events, update content' },
          { title: 'Async JavaScript', detail: 'Fetch data with promises and async/await' },
          { title: 'Debugging', detail: 'Use breakpoints and inspect errors in devtools' },
        ],
      },
      {
        title: 'Git for everyday work',
        time: '1 week',
        why: 'A reliable Git workflow lets you build in small steps and makes collaboration less intimidating.',
        learn: [
          { title: 'Everyday Git', detail: 'Make focused commits and work on branches' },
          { title: 'Pull requests', detail: 'Share changes and respond to review feedback' },
          { title: 'Merge conflicts', detail: 'Read conflict markers and resolve changes safely' },
        ],
      },
      {
        title: 'Accessible, responsive UI',
        time: '2 weeks',
        why: 'Good interfaces work for more people and on more screens. These habits pay off in every project.',
        learn: [
          { title: 'Accessible markup', detail: 'Labels, landmarks, headings, and page structure' },
          { title: 'Keyboard support', detail: 'Focus order, visible focus, and usable controls' },
          { title: 'Responsive layouts', detail: 'Flexible grids, media queries, and touch targets' },
        ],
      },
      {
        title: 'React fundamentals',
        time: '3 weeks',
        why: 'Learn components and state by building on the JavaScript skills you already have.',
        learn: [
          { title: 'Component design', detail: 'Props, composition, and reusable UI boundaries' },
          { title: 'State & effects', detail: 'Manage interactions and synchronize with the browser' },
          { title: 'Forms', detail: 'Controlled inputs, validation, and submit states' },
        ],
      },
      {
        title: 'Ship a complete project',
        time: '2 weeks',
        why: 'A finished project ties the concepts together and gives you something real to share and improve.',
        learn: [
          { title: 'Project scope', detail: 'Choose a small problem and define a useful first version' },
          { title: 'Deployment', detail: 'Build and publish a working app to the web' },
          { title: 'Project story', detail: 'Document setup, features, and what you learned' },
        ],
      },
    ],
  },
  projects: {
    label: 'I’ve built a few projects',
    detail: 'Level up your craft and build production-ready habits.',
    steps: [
      {
        title: 'TypeScript for safer UI',
        time: '2 weeks',
        why: 'Types catch common mistakes early and make larger codebases easier to navigate.',
        learn: [
          { title: 'Typed components', detail: 'Define props, state, and event handler types' },
          { title: 'Safe branching', detail: 'Use unions and narrowing for predictable UI states' },
          { title: 'API models', detail: 'Represent response data and handle optional fields' },
        ],
      },
      {
        title: 'React architecture',
        time: '2 weeks',
        why: 'Thoughtful component boundaries keep projects understandable as features and teams grow.',
        learn: [
          { title: 'Composition', detail: 'Build flexible components from smaller building blocks' },
          { title: 'State ownership', detail: 'Keep state close to where it is used' },
          { title: 'Feature structure', detail: 'Organize code around product capabilities' },
        ],
      },
      {
        title: 'Test what matters',
        time: '2 weeks',
        why: 'A focused test suite gives you confidence to change code without relying on manual checks alone.',
        learn: [
          { title: 'Component tests', detail: 'Render UI and query it the way users do' },
          { title: 'Useful assertions', detail: 'Check visible outcomes instead of implementation details' },
          { title: 'Critical flows', detail: 'Cover key interactions, forms, and error states' },
        ],
      },
      {
        title: 'Performance & polish',
        time: '2 weeks',
        why: 'Measure real bottlenecks, then make the experience faster and more resilient for users.',
        learn: [
          { title: 'Web performance', detail: 'Measure loading, responsiveness, and layout stability' },
          { title: 'Asset budgets', detail: 'Optimize images and understand bundle size' },
          { title: 'Resilient UI', detail: 'Design loading, empty, and recoverable error states' },
        ],
      },
      {
        title: 'Deploy with confidence',
        time: '1 week',
        why: 'A repeatable release process helps your work reach people safely and consistently.',
        learn: [
          { title: 'Release checks', detail: 'Run lint, tests, and production builds before shipping' },
          { title: 'Configuration', detail: 'Keep environment-specific values out of source code' },
          { title: 'Continuous integration', detail: 'Automate repeatable checks on every change' },
        ],
      },
    ],
  },
}

const learningExamples = {
  'Semantic structure': 'Accessible article page',
  'CSS layout': 'Responsive card gallery',
  'Responsive foundations': 'Mobile-first landing page',
  'Core syntax': 'Small quiz calculator',
  'Data & control flow': 'Character inventory filter',
  'Browser events': 'Interactive counter',
  'Version history': 'Personal learning journal',
  'Branches': 'Two-feature portfolio demo',
  'GitHub basics': 'Published project README',
  'Mobile-first CSS': 'Phone-to-desktop navbar',
  'Reusable patterns': 'Reusable button and card set',
  'Browser devtools': 'Layout debugging checklist',
  'Components & props': 'Reusable profile cards',
  'State & events': 'Theme and favorites toggle',
  'Portfolio project': 'Personal project showcase',
  'DOM interaction': 'Interactive to-do list',
  'Async JavaScript': 'Live weather dashboard',
  'Debugging': 'Bug-fixing practice board',
  'Everyday Git': 'Feature branch workflow',
  'Pull requests': 'Documented code review',
  'Merge conflicts': 'Resolve a sample branch',
  'Accessible markup': 'Keyboard-friendly form',
  'Keyboard support': 'Accessible navigation menu',
  'Responsive layouts': 'Three-breakpoint photo grid',
  'Component design': 'Composable dashboard',
  'State & effects': 'Search with loading state',
  'Forms': 'Validated sign-up form',
  'Project scope': 'One-feature mini app',
  'Deployment': 'Public portfolio release',
  'Project story': 'Case-study README',
  'Typed components': 'Typed profile component',
  'Safe branching': 'Options and loading states',
  'API models': 'Typed product catalog',
  'Composition': 'Flexible page layout',
  'State ownership': 'Shared shopping cart',
  'Feature structure': 'Organized course dashboard',
  'Component tests': 'Login form test',
  'Useful assertions': 'Visible success message',
  'Critical flows': 'Checkout journey test',
  'Web performance': 'Fast image gallery',
  'Asset budgets': 'Optimized portfolio media',
  'Resilient UI': 'Recoverable error screen',
  'Release checks': 'Pre-launch quality checklist',
  'Configuration': 'Environment switch demo',
  'Continuous integration': 'Automated test pipeline',
}

function getLearningExample(title) {
  return learningExamples[title] ?? `Small ${title.toLowerCase()} exercise`
}

const aiTools = [
  {
    label: 'EXPLAIN',
    title: 'Explain it simply',
    prompt: 'Explain CSS Grid like I’m seeing it for the first time.',
    response: 'Think of CSS Grid as a page made of rows and columns. Each item is placed into a box, and gap controls the space between those boxes.',
  },
  {
    label: 'DEBUG',
    title: 'Debug with context',
    prompt: 'Why is my React component showing the old value?',
    response: 'Start by checking when state is updated and whether the new value is derived from a stale render. React state updates are asynchronous.',
  },
  {
    label: 'PLAN',
    title: 'Plan a project',
    prompt: 'Turn “build a study timer” into a beginner-friendly plan.',
    response: 'Start with the one-minute timer, add pause and reset, then improve the interface. Finish with a deployment and a short README.',
  },
  {
    label: 'REVIEW',
    title: 'Review my code',
    prompt: 'Review this form without rewriting every line.',
    response: 'A focused review will check labels, keyboard use, validation, state updates, and readability—without taking over the whole solution.',
  },
]

function getLearningCode(title) {
  const lowerTitle = title.toLowerCase()

  if (lowerTitle.includes('semantic') || lowerTitle.includes('markup') || lowerTitle.includes('structure')) {
    return '<article>\n  <h1>My learning journal</h1>\n  <p>Today I learned semantic HTML.</p>\n</article>'
  }
  if (lowerTitle.includes('layout') || lowerTitle.includes('grid') || lowerTitle.includes('responsive')) {
    return '.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n}'
  }
  if (lowerTitle.includes('form') || lowerTitle.includes('input')) {
    return '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required />\n  <button type="submit">Continue</button>\n</form>'
  }
  if (lowerTitle.includes('async') || lowerTitle.includes('api') || lowerTitle.includes('fetch')) {
    return 'const response = await fetch("/api/projects")\n\nif (!response.ok) {\n  throw new Error("Could not load projects")\n}\n\nconst projects = await response.json()'
  }
  if (lowerTitle.includes('component') || lowerTitle.includes('props') || lowerTitle.includes('state') || lowerTitle.includes('react')) {
    return 'function ProfileCard({ name, level }) {\n  return (\n    <article>\n      <h2>{name}</h2>\n      <p>{level}</p>\n    </article>\n  )\n}'
  }
  if (lowerTitle.includes('test') || lowerTitle.includes('assertion') || lowerTitle.includes('flow')) {
    return 'test("shows the saved profile", () => {\n  render(<ProfileCard name="Alex" />)\n\n  expect(screen.getByText("Alex")).toBeVisible()\n})'
  }
  if (lowerTitle.includes('git') || lowerTitle.includes('branch') || lowerTitle.includes('commit') || lowerTitle.includes('merge') || lowerTitle.includes('github')) {
    return 'git switch -c learn-responsive-ui\ngit add src/\ngit commit -m "Add responsive UI section"\ngit push -u origin learn-responsive-ui'
  }
  if (lowerTitle.includes('deployment') || lowerTitle.includes('release') || lowerTitle.includes('configuration') || lowerTitle.includes('continuous')) {
    return 'npm run lint\nnpm run build\nnpm run preview\n\n# When the checks pass, deploy the dist/ folder.'
  }
  if (lowerTitle.includes('debug') || lowerTitle.includes('browser') || lowerTitle.includes('devtools')) {
    return '// Pause here and inspect the current value\nconst nextStep = steps.find((step) => !step.complete)\n\nconsole.table(nextStep)'
  }
  if (lowerTitle.includes('performance') || lowerTitle.includes('asset') || lowerTitle.includes('polish')) {
    return '<img\n  src="/project-preview.webp"\n  alt="Project preview"\n  width="640"\n  height="360"\n  loading="lazy"\n/>'
  }
  if (lowerTitle.includes('keyboard') || lowerTitle.includes('accessible') || lowerTitle.includes('resilient')) {
    return 'button:focus-visible {\n  outline: 3px solid #587658;\n  outline-offset: 3px;\n}'
  }
  if (lowerTitle.includes('javascript') || lowerTitle.includes('syntax') || lowerTitle.includes('control') || lowerTitle.includes('browser') || lowerTitle.includes('dom') || lowerTitle.includes('event')) {
    return 'const button = document.querySelector("#save")\n\nbutton.addEventListener("click", () => {\n  button.textContent = "Saved"\n})'
  }

  return `// Example: ${getLearningExample(title)}\nconst goal = "${title}"\n\nconsole.log(goal)`
}

const learningGuides = {
  'CSS layout': {
    overview:
      'CSS layout tools control how elements line up and share space. Use Flexbox when items flow in one direction; use Grid when you need rows and columns together.',
    purpose:
      'These tools are useful for navigation bars, page columns, card collections, dashboards, and any interface where spacing and alignment need to stay predictable.',
    concepts: [
      {
        title: 'Flexbox',
        detail:
          'A one-dimensional layout for arranging items in a row or column. It is a good fit for nav bars, toolbars, button groups, and aligning content inside a component.',
      },
      {
        title: 'CSS Grid',
        detail:
          'A two-dimensional layout for controlling columns and rows together. Use it for card galleries, dashboards, and larger page regions.',
      },
      {
        title: 'Gap & alignment',
        detail:
          'Use gap for consistent space between items, then align-items and justify-content to control how they sit within the available space.',
      },
    ],
    howTo: [
      'Sketch the layout and decide whether items flow in one direction or need both rows and columns.',
      'Try display: flex for a row or column; choose display: grid when you need a two-dimensional track layout.',
      'Add gap for spacing, then resize the browser to check how the layout behaves on smaller screens.',
    ],
    practice:
      'Build a small toolbar with Flexbox, then make a 2-column card gallery with Grid. Resize the page and adjust the layout so both remain easy to use.',
    example:
      '.toolbar {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.cards {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1rem;\n}',
  },
  'Semantic structure': {
    overview:
      'Semantic HTML uses elements that describe the role of their content, rather than choosing tags only for their default appearance.',
    purpose:
      'Meaningful structure helps browsers, assistive technology, and other developers understand how a page is organized.',
    concepts: [
      { title: 'Page landmarks', detail: 'Use header, nav, main, and footer to identify major page regions.' },
      { title: 'Content sections', detail: 'Use headings and sections to create a clear, logical outline.' },
      { title: 'Native controls', detail: 'Choose links for navigation and buttons for actions; label form fields.' },
    ],
    howTo: [
      'Start with one main landmark and group related content into clearly named sections.',
      'Use headings in order so someone can scan the page by its outline.',
      'Prefer native links, buttons, and form controls before adding custom behavior.',
    ],
    practice:
      'Turn a plain article page into a semantic document with a header, navigation, main article, related-content section, and footer.',
  },
  'Responsive foundations': {
    overview:
      'Responsive design lets a page adapt to different screen sizes, orientations, and input methods without making content harder to use.',
    purpose:
      'It keeps layouts readable on phones and tablets while still using larger screens effectively.',
    concepts: [
      { title: 'Mobile-first CSS', detail: 'Write the simple, narrow-screen layout first, then enhance it at wider breakpoints.' },
      { title: 'Fluid sizing', detail: 'Use flexible widths and max-widths so content can grow without becoming too wide.' },
      { title: 'Breakpoints', detail: 'Add a media query when the content needs a layout change—not for a specific device model.' },
    ],
    howTo: [
      'Begin with a single-column layout and make sure text and controls fit a narrow screen.',
      'Widen the viewport until the content needs a new arrangement, then add a breakpoint.',
      'Test with browser devtools and check for overflow, tiny tap targets, and awkward line lengths.',
    ],
    practice:
      'Make a card list that starts as one column and becomes two columns when there is enough room for both cards to stay readable.',
  },
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  )
}

function CompassIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="13" />
      <path d="m20.8 11.2-3.1 6.5-6.5 3.1 3.1-6.5 6.5-3.1Z" />
      <path d="M16 3v3m13 10h-3M16 29v-3M3 16h3" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20.1 15.4A8.6 8.6 0 0 1 8.6 3.9a8.6 8.6 0 1 0 11.5 11.5Z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  )
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'

  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'

  try {
    const savedTheme = window.localStorage.getItem('devcompass-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch (error) {
    console.error('Unable to read the saved theme preference.', error)
  }

  return systemTheme
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [experience, setExperience] = useState('beginner')
  const [activeStep, setActiveStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState(() => new Set())
  const [celebration, setCelebration] = useState(null)
  const [activeAiPrompt, setActiveAiPrompt] = useState(0)
  const [aiPaused, setAiPaused] = useState(false)
  const [roadmapVisible, setRoadmapVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const [selectedTopic, setSelectedTopic] = useState(null)
  const roadmapRef = useRef(null)
  const aiTrackRef = useRef(null)
  const celebrationTimeoutRef = useRef(null)
  const celebrationIdRef = useRef(0)
  const detailRef = useRef(null)
  const detailHeadingRef = useRef(null)
  const cursorRef = useRef(null)
  const roadmap = roadmaps[experience]
  const completedCount = roadmap.steps.filter((_, index) =>
    completedSteps.has(`${experience}-${index}`),
  ).length
  const currentStep = roadmap.steps[activeStep]
  const isCurrentComplete = completedSteps.has(`${experience}-${activeStep}`)
  const selectedGuide = selectedTopic
    ? (() => {
        const guide = learningGuides[selectedTopic.topic.title] ?? {
        overview: selectedTopic.topic.detail,
        purpose: selectedTopic.stepWhy,
        concepts: [],
        howTo: [
          `Break ${selectedTopic.topic.title.toLowerCase()} into one small idea at a time.`,
          'Try each idea in a tiny example before adding it to a larger project.',
          'Review what worked, then use it in the project for this roadmap step.',
        ],
        practice: `Create a small feature that uses ${selectedTopic.topic.title.toLowerCase()}, then explain what it does and why you chose that approach.`,
        }
        return {
          ...guide,
          example: guide.example ?? getLearningCode(selectedTopic.topic.title),
        }
      })()
    : null

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const current = { x: target.x, y: target.y }
    let frameId = 0

    const animate = () => {
      current.x += (target.x - current.x) * 0.08
      current.y += (target.y - current.y) * 0.08
      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      frameId = window.requestAnimationFrame(animate)
    }

    const handleMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY
      cursor.classList.add('is-visible')

      const interactive = event.target.closest(
        'a, button, [role="button"], summary, select',
      )
      const textField = event.target.closest('input, textarea')

      cursor.classList.toggle('is-interactive', Boolean(interactive))
      cursor.classList.toggle('is-text', Boolean(textField))

      const label = interactive?.getAttribute('aria-label')
        || (interactive?.matches('a') ? 'Open' : 'Select')
      const labelElement = cursor.querySelector('.compass-cursor-label')
      if (labelElement) labelElement.dataset.label = textField ? 'Type' : label
    }

    const handleLeave = () => cursor.classList.remove('is-visible')

    document.addEventListener('mousemove', handleMove)
    document.documentElement.addEventListener('mouseleave', handleLeave)
    frameId = window.requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  useEffect(() => () => {
    if (celebrationTimeoutRef.current !== null) {
      window.clearTimeout(celebrationTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    const section = roadmapRef.current
    if (!section) return

    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRoadmapVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]')
    if (revealElements.length === 0) return

    if (typeof IntersectionObserver === 'undefined') {
      revealElements.forEach((element) => element.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (aiPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalId = window.setInterval(() => {
      const track = aiTrackRef.current
      if (!track || document.hidden) return

      const card = track.querySelector('.ai-tool-card')
      const distance = card ? card.getBoundingClientRect().width + 16 : 366
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4

      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + distance,
        behavior: 'smooth',
      })
      setActiveAiPrompt((current) => atEnd ? 0 : (current + 1) % aiTools.length)
    }, 3200)

    return () => window.clearInterval(intervalId)
  }, [aiPaused])

  useEffect(() => {
    if (!selectedTopic || !detailRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    detailRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    detailHeadingRef.current?.focus({ preventScroll: true })
  }, [selectedTopic])

  function chooseExperience(level) {
    setExperience(level)
    setActiveStep(0)
  }

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)

    try {
      window.localStorage.setItem('devcompass-theme', nextTheme)
    } catch (error) {
      console.error('Unable to save the theme preference.', error)
    }
  }

  function sendHelpRequest(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const topic = String(formData.get('topic') || '').trim()
    const question = String(formData.get('question') || '').trim()
    const subject = `DevCompass question: ${topic}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      '',
      'Question:',
      question,
    ].join('\n')

    window.location.href = `mailto:devcompassltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  function openLearningGuide(topic) {
    setSelectedTopic({
      topic,
      stepTitle: currentStep.title,
      stepWhy: currentStep.why,
    })
  }

  function closeLearningGuide() {
    setSelectedTopic(null)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    roadmapRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  function scrollAiTrack(direction) {
    const track = aiTrackRef.current
    if (!track) return

    const card = track.querySelector('.ai-tool-card')
    const distance = card ? card.getBoundingClientRect().width + 16 : 340
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4
    const atStart = track.scrollLeft <= 4
    const target = direction > 0 && atEnd
      ? 0
      : direction < 0 && atStart
        ? track.scrollWidth - track.clientWidth
        : track.scrollLeft + distance * direction

    track.scrollTo({
      left: target,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
    setActiveAiPrompt((current) => {
      if (direction > 0) return atEnd ? 0 : (current + 1) % aiTools.length
      return atStart ? aiTools.length - 1 : (current - 1 + aiTools.length) % aiTools.length
    })
  }

  function completeCurrentStep() {
    if (isCurrentComplete) return

    const completedTitle = currentStep.title
    const nextCompleted = new Set(completedSteps)
    nextCompleted.add(`${experience}-${activeStep}`)
    setCompletedSteps(nextCompleted)

    if (celebrationTimeoutRef.current !== null) {
      window.clearTimeout(celebrationTimeoutRef.current)
    }

    celebrationIdRef.current += 1
    setCelebration({ id: celebrationIdRef.current, stepTitle: completedTitle })
    celebrationTimeoutRef.current = window.setTimeout(() => {
      setCelebration(null)
      celebrationTimeoutRef.current = null
    }, 3000)

    const nextIndex = roadmap.steps.findIndex(
      (_, index) => !nextCompleted.has(`${experience}-${index}`),
    )
    if (nextIndex !== -1) setActiveStep(nextIndex)
  }

  return (
    <div className="site-shell">
      <div className="compass-cursor" ref={cursorRef} aria-hidden="true">
        <span className="compass-cursor-ring">
          <span className="compass-cursor-label" />
        </span>
        <img src="/compass-cursor.svg" alt="" />
      </div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="DevCompass home">
          <span className="brand-icon"><CompassIcon /></span>
          <span>DevCompass</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#ai-companion">AI companion</a>
          <a href="#roadmap">Explore a roadmap</a>
          <a href="#get-help">Ask for help</a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
          <a className="header-link" href="#roadmap">
            Find your next step <ArrowIcon />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A learning path with direction</div>
            <h1>
              Know what to
              <br />
              learn <span>next.</span>
            </h1>
            <p className="hero-description">
              A step-by-step roadmap for growing developers. Know what to focus
              on, why it matters, and where to go from here.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#roadmap">
                Explore the frontend roadmap <ArrowIcon />
              </a>
              <a className="quiet-link" href="#how-it-works">How DevCompass works</a>
            </div>
            <div className="hero-proof">
              <span><i>01</i> Clear next steps</span>
              <span><i>02</i> Know the why</span>
              <span><i>03</i> Learn at your pace</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Preview of a structured frontend learning roadmap">
            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />
            <div className="compass-decoration"><CompassIcon /></div>
            <div className="preview-card">
              <div className="preview-top">
                <span className="preview-label">YOUR FRONTEND PATH</span>
                <span className="preview-duration">01 — 05</span>
              </div>
              <div className="preview-route">
                <span className="route-line" />
                <div className="route-step is-current">
                  <span className="route-node">01</span>
                  <span><b>HTML &amp; CSS</b><small>Build a strong foundation</small></span>
                  <span className="route-status">START</span>
                </div>
                <div className="route-step">
                  <span className="route-node">02</span>
                  <span><b>JavaScript</b><small>Bring interfaces to life</small></span>
                </div>
                <div className="route-step">
                  <span className="route-node">03</span>
                  <span><b>Git &amp; GitHub</b><small>Work like a developer</small></span>
                </div>
                <div className="route-step">
                  <span className="route-node">04</span>
                  <span><b>Responsive UI</b><small>Make it work everywhere</small></span>
                </div>
                <div className="route-step">
                  <span className="route-node">05</span>
                  <span><b>React</b><small>Build your first app</small></span>
                </div>
              </div>
              <div className="preview-footer">
                <span><span className="footer-check">✓</span> One step at a time</span>
                <span>BUILT FOR YOU</span>
              </div>
            </div>
            <div className="floating-note"><span>✳</span> A path, not a pile of links.</div>
          </div>
        </section>

        <section className="how-section" id="how-it-works" aria-labelledby="how-it-works-title">
          <div className="how-motion" aria-hidden="true">
            <span className="how-motion-orbit orbit-one" />
            <span className="how-motion-orbit orbit-two" />
            <span className="how-motion-dot dot-one" />
            <span className="how-motion-dot dot-two" />
            <span className="how-motion-core">
              <span className="how-motion-mark">
                <i />
                <i />
                <i />
              </span>
            </span>
          </div>
          <div className="how-section-heading" data-scroll-reveal>
            <p className="section-kicker">How DevCompass works</p>
            <h2 id="how-it-works-title">Turn “what should I learn?” into a clear next step.</h2>
            <p>
              DevCompass turns the huge world of web development into a focused path,
              with helpful context at every step.
            </p>
          </div>
          <div className="how-steps">
            <article className="how-step" data-scroll-reveal>
              <span className="how-step-number">01</span>
              <h3>Choose your starting point</h3>
              <p>
                Pick the experience level that feels right. Your roadmap begins
                with skills suited to where you are now.
              </p>
            </article>
            <article className="how-step" data-scroll-reveal>
              <span className="how-step-number">02</span>
              <h3>Understand what comes next</h3>
              <p>
                Each milestone explains why it matters and what to learn. Open a
                topic for a deeper guide, examples, and a practice idea.
              </p>
            </article>
            <article className="how-step" data-scroll-reveal>
              <span className="how-step-number">03</span>
              <h3>Make progress at your pace</h3>
              <p>
                Mark a milestone complete when you’re ready, then focus on the
                next unfinished step. No deadlines, just a clear direction.
              </p>
            </article>
          </div>
          <a className="button button-primary how-cta" href="#roadmap" data-scroll-reveal>
            Explore the frontend roadmap <ArrowIcon />
          </a>
        </section>

        <section className="ai-section" id="ai-companion" aria-labelledby="ai-companion-title">
          <div className="ai-heading" data-scroll-reveal>
            <div>
              <p className="section-kicker">Meet your AI learning companion</p>
              <h2 id="ai-companion-title">Get unstuck.<br /><span>Keep moving.</span></h2>
            </div>
            <div className="ai-heading-copy">
              <p>
                Ask for a simpler explanation, a practical next step, or a focused code review.
                It is designed to guide the learning—not replace it.
              </p>
              <div className="ai-scroll-controls" aria-label="Scroll AI tools">
                <button type="button" onClick={() => scrollAiTrack(-1)} aria-label="Previous AI tool">←</button>
                <button type="button" onClick={() => scrollAiTrack(1)} aria-label="Next AI tool">→</button>
              </div>
            </div>
          </div>

          <div
            className="ai-track"
            ref={aiTrackRef}
            data-scroll-reveal
            onMouseEnter={() => setAiPaused(true)}
            onMouseLeave={() => setAiPaused(false)}
            onFocusCapture={() => setAiPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setAiPaused(false)
            }}
            onTouchStart={() => setAiPaused(true)}
            onTouchEnd={() => setAiPaused(false)}
          >
            {aiTools.map((tool, index) => (
              <article
                className={`ai-tool-card${activeAiPrompt === index ? ' is-active' : ''}`}
                key={tool.title}
                onMouseEnter={() => setActiveAiPrompt(index)}
                onFocus={() => setActiveAiPrompt(index)}
              >
                <div className="ai-card-top">
                  <span className="ai-card-index">0{index + 1}</span>
                  <span className="ai-card-label">{tool.label}</span>
                  <span className="ai-card-orb" aria-hidden="true"><span /></span>
                </div>
                <h3>{tool.title}</h3>
                <button
                  className="ai-prompt"
                  type="button"
                  onClick={() => setActiveAiPrompt(index)}
                  aria-label={`Try prompt: ${tool.prompt}`}
                >
                  <span>{tool.prompt}</span>
                  <span className="ai-prompt-arrow" aria-hidden="true">↗</span>
                </button>
                <div className="ai-response" aria-live="polite">
                  <span className="ai-response-mark" aria-hidden="true">✦</span>
                  <p>{tool.response}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ai-scroll-hint" data-scroll-reveal>
            <span>Swipe or scroll to explore</span>
            <span className="ai-scroll-line"><i /></span>
          </div>
        </section>

        <section
          className={`roadmap-section${roadmapVisible ? ' is-visible' : ''}`}
          id="roadmap"
          ref={roadmapRef}
        >
          <div className="roadmap-heading">
            <div className="section-intro">
              <p className="section-kicker">A place to start</p>
              <h2 className="roadmap-title">
                <span className="title-word">Your</span>{' '}
                <span className="title-word">frontend</span>{' '}
                <span className="title-word title-accent">roadmap.</span>
              </h2>
              <p>Choose the option closest to you. We’ll show you what to learn next and why.</p>
            </div>
            <div className="roadmap-badge"><CompassIcon /><span><b>Frontend development</b><small>5 steps · your own pace</small></span></div>
          </div>

          <div className="experience-picker" role="group" aria-label="Choose your current experience">
            {Object.entries(roadmaps).map(([key, path], index) => (
              <button
                type="button"
                className={`experience-option${experience === key ? ' is-selected' : ''}`}
                key={key}
                onClick={() => chooseExperience(key)}
                aria-pressed={experience === key}
              >
                <span className="option-number">0{index + 1}</span>
                <span>{path.label}</span>
                <span className="option-radio" />
              </button>
            ))}
          </div>

          <div className="roadmap-workspace">
            <div className="steps-panel">
              <div className="steps-heading">
                <div><span className="panel-kicker">YOUR LEARNING PATH</span><p>{roadmap.detail}</p></div>
                <span className="progress-count">{completedCount}/{roadmap.steps.length} done</span>
              </div>
              <div className="progress-track" aria-label={`${completedCount} of ${roadmap.steps.length} steps completed`}>
                <span style={{ width: `${(completedCount / roadmap.steps.length) * 100}%` }} />
              </div>
              <ol className="roadmap-list">
                {roadmap.steps.map((step, index) => {
                  const stepKey = `${experience}-${index}`
                  const isComplete = completedSteps.has(stepKey)
                  const isActive = index === activeStep
                  return (
                    <li key={step.title}>
                      <button
                        type="button"
                        className={`roadmap-step${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}`}
                        onClick={() => setActiveStep(index)}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <span className="step-marker">{isComplete ? '✓' : `0${index + 1}`}</span>
                        <span className="step-copy"><b>{step.title}</b><small>{step.time}</small></span>
                        {isActive && <span className="step-tag">{isComplete ? 'DONE' : 'NEXT'}</span>}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>

            <article className="recommendation-card" key={`${experience}-${activeStep}`}>
              <div className="recommendation-top">
                <span className="recommendation-icon"><CompassIcon /></span>
                <span className="recommendation-label">{isCurrentComplete ? 'STEP COMPLETE' : 'YOUR NEXT STEP'}</span>
                <span className="recommendation-time">{currentStep.time}</span>
              </div>
              <h3>{currentStep.title}</h3>
              <p className="recommendation-why">{currentStep.why}</p>
              <div className="learn-list">
                <h4>What you’ll learn</h4>
                <div className="learn-items">
                  {currentStep.learn.map((item, index) => (
                    <button
                      className="learn-item"
                      type="button"
                      key={item.title}
                      onClick={() => openLearningGuide(item)}
                      aria-label={`Learn what ${item.title} is and how to use it`}
                    >
                      <span className="learn-item-title">
                        <span className="learn-tag-number">0{index + 1}</span>
                        <b>{item.title}</b>
                      </span>
                      <small>{item.detail}</small>
                      <span className="learn-item-arrow" aria-hidden="true">↗</span>
                      <span className="learn-item-preview" aria-hidden="true">
                        <span className="learn-preview-tag">{item.title}</span>
                        <span><b>Try:</b> {getLearningExample(item.title)}</span>
                        <span><b>You’ll learn:</b> {item.detail}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <button
                className={`complete-button${isCurrentComplete ? ' is-done' : ''}`}
                type="button"
                onClick={completeCurrentStep}
                disabled={isCurrentComplete}
              >
                {isCurrentComplete
                  ? completedCount === roadmap.steps.length ? 'Roadmap complete' : 'Step already complete'
                  : 'Mark step complete'}
                {!isCurrentComplete && <ArrowIcon />}
              </button>
              <p className="gentle-reminder">
                Go at your pace. There’s no deadline here. <a href="#get-help">Need a hand?</a>
              </p>
            </article>
          </div>
        </section>

        {selectedTopic && (
          <section
            className="learning-detail-section"
            id="learn-detail"
            ref={detailRef}
            aria-labelledby="learning-detail-title"
          >
            <div className="learning-waves" aria-hidden="true">
              <svg className="learning-wave wave-back" viewBox="0 0 2400 260" preserveAspectRatio="none">
                <path d="M0 150 C150 70 450 70 600 150 C750 230 1050 230 1200 150 C1350 70 1650 70 1800 150 C1950 230 2250 230 2400 150 V260 H0 Z" />
              </svg>
              <svg className="learning-wave wave-front" viewBox="0 0 2400 260" preserveAspectRatio="none">
                <path d="M0 170 C150 90 450 90 600 170 C750 250 1050 250 1200 170 C1350 90 1650 90 1800 170 C1950 250 2250 250 2400 170 V260 H0 Z" />
              </svg>
            </div>
            <div className="learning-detail-inner">
              <button className="detail-back" type="button" onClick={closeLearningGuide}>
                <span aria-hidden="true">←</span> Back to your roadmap
              </button>
              <div className="detail-intro">
                <p className="section-kicker">Learn the skill</p>
                <h2 id="learning-detail-title" ref={detailHeadingRef} tabIndex="-1">
                  {selectedTopic.topic.title}
                </h2>
                <p>{selectedGuide.overview}</p>
                <span className="detail-context">Part of: {selectedTopic.stepTitle}</span>
              </div>

              <div className="guide-grid">
                <article className="guide-panel">
                  <p className="guide-kicker">WHY IT'S USEFUL</p>
                  <h3>What is it for?</h3>
                  <p className="guide-purpose">{selectedGuide.purpose}</p>
                  {selectedGuide.concepts.length > 0 && (
                    <div className="concept-list">
                      {selectedGuide.concepts.map((concept, index) => (
                        <div className="concept-card" key={concept.title}>
                          <span className="concept-number">0{index + 1}</span>
                          <div>
                            <h4>{concept.title}</h4>
                            <p>{concept.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>

                <article className="guide-panel guide-howto">
                  <p className="guide-kicker">A PRACTICAL START</p>
                  <h3>How to go about it</h3>
                  <ol>
                    {selectedGuide.howTo.map((item) => <li key={item}>{item}</li>)}
                  </ol>
                  {selectedGuide.example && (
                    <pre className="guide-code"><code>{selectedGuide.example}</code></pre>
                  )}
                </article>
              </div>

              <div className="practice-callout">
                <span>TRY IT</span>
                <p>{selectedGuide.practice}</p>
              </div>
            </div>
          </section>
        )}

        <section className="help-section" id="get-help" aria-labelledby="help-title">
          <div className="help-heading" data-scroll-reveal>
            <p className="section-kicker">You don’t have to figure it out alone</p>
            <h2 id="help-title">Lost, stuck, or unsure what to learn?</h2>
            <p>
              Tell us what feels unclear. Whether you need help choosing a path,
              understanding a concept, or getting past a roadblock, we’d love to hear from you.
            </p>
          </div>

          <div className="help-layout">
            <div className="help-guidance" data-scroll-reveal>
              <p className="help-subheading">WE CAN HELP WITH</p>
              <article className="help-topic">
                <span>01</span>
                <div>
                  <h3>Choosing your next step</h3>
                  <p>Share what you already know and what you hope to build. We’ll help you find a practical place to start.</p>
                </div>
              </article>
              <article className="help-topic">
                <span>02</span>
                <div>
                  <h3>Making sense of a topic</h3>
                  <p>Tell us which skill or idea isn’t clicking, and what part you’d like explained more clearly.</p>
                </div>
              </article>
              <article className="help-topic">
                <span>03</span>
                <div>
                  <h3>Getting unstuck</h3>
                  <p>Describe the step you’re on, what you tried, and where you hit a wall. Even a small clue helps.</p>
                </div>
              </article>
              <div className="help-context">
                <span aria-hidden="true">✦</span>
                <p>
                  Helpful details to include: the roadmap step, the concept or error,
                  what you expected to happen, and what you’ve already tried.
                </p>
              </div>
            </div>

            <form className="help-form" onSubmit={sendHelpRequest} data-scroll-reveal>
              <div className="help-form-heading">
                <p className="help-subheading">SEND A QUESTION</p>
                <h3>What can we help with?</h3>
                <p>Fill this in and we’ll prepare an email with the details for you.</p>
              </div>
              <div className="help-fields">
                <label className="help-field">
                  <span>Your name</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label className="help-field">
                  <span>Your email</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
              </div>
              <label className="help-field">
                <span>What do you need help with?</span>
                <select name="topic" defaultValue="" required>
                  <option value="" disabled>Choose a topic</option>
                  <option>Choosing where to start</option>
                  <option>Understanding a learning topic</option>
                  <option>Getting unstuck on a step</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="help-field">
                <span>Your question</span>
                <textarea
                  name="question"
                  rows="5"
                  maxLength="3000"
                  placeholder="What are you trying to learn? Where did you get stuck, and what have you tried so far?"
                  required
                />
              </label>
              <button className="button button-primary help-submit" type="submit">
                Open email to send <ArrowIcon />
              </button>
              <p className="help-note">
                This opens your email app with your question ready. Your message is only sent when you press Send.
              </p>
              <p className="help-direct-email">
                Prefer to write directly? <a href="mailto:devcompassltd@gmail.com">devcompassltd@gmail.com</a>
              </p>
            </form>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-orb" data-scroll-reveal><CompassIcon /></div>
          <p className="section-kicker" data-scroll-reveal>Less guessing. More growing.</p>
          <h2 data-scroll-reveal>Find your direction.<br /><span>Then keep going.</span></h2>
          <a className="button button-light" href="#roadmap" data-scroll-reveal>
            Start with the frontend roadmap <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-email" href="mailto:devcompassltd@gmail.com">
          devcompassltd@gmail.com
        </a>
        <a className="brand" href="#top" aria-label="DevCompass home">
          <span className="brand-icon"><CompassIcon /></span>
          <span>DevCompass</span>
        </a>
        <p>Built for the curious, and the next step after that.</p>
        <span className="copyright">© 2026 DevCompass</span>
        <a className="footer-help-link" href="#get-help">Ask for help</a>
      </footer>

      {celebration && (
        <div
          key={celebration.id}
          className="completion-toast"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="completion-sprinkles" aria-hidden="true">
            <span>✨</span>
            <span>⭐</span>
            <span>💫</span>
            <span>✨</span>
            <span>⭐</span>
            <span>💫</span>
          </div>
          <span className="completion-party" aria-hidden="true">🎉</span>
          <div className="completion-message">
            <strong>Congratulations!</strong>
            <p>You completed {celebration.stepTitle}.</p>
          </div>
          <span className="completion-fireworks" aria-hidden="true">🎆</span>
          <span className="completion-firecracker" aria-hidden="true">🧨</span>
        </div>
      )}
    </div>
  )
}

export default App
