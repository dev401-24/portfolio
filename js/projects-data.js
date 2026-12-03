/**
 * projects-data.js
 * Verified portfolio dataset for Durgesh (Dev) Sonar
 * Tailored for the Editorial Chrome & Obsidian Orange UI system
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Durgesh (Dev) Sonar",
    shortName: "Durgesh Sonar",
    headline: "Curious mind. Creative code. Limitless possibilities.",
    tagline: "B.Tech CSE (AI & ML) Student · Aspiring Data & Business Analyst · IoT & Systems Builder",
    location: "Sandip University, Nashik, Maharashtra, India",
    email: "durgeshsonar97@gmail.com",
    github: "https://github.com/dev401-24",
    linkedin: "https://www.linkedin.com/in/dev-sonar-a32974453?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    status: "Open to internships and meaningful collaborations"
  },

  // 8 Verified Projects with Editorial Artwork Keys & Complete Case Study Breakdown
  projects: [
    {
      id: "apex-assistant",
      number: "01",
      title: "APEX — Personal AI Assistant",
      category: "ai",
      categoryLabel: "AI DESKTOP ECOSYSTEM",
      status: "COMPLETED",
      badge: "01 · FLAGSHIP AI",
      year: "2026",
      visualKind: "apex",
      shortSummary: "Privacy-first Windows desktop AI ecosystem built with PySide6 (Qt6), Google Gemini, SQLite long-term Memory Vault, Windows SAPI5 voice synthesis, and DPAPI credential security.",
      github: "https://github.com/dev401-24/APEX",
      liveDemo: "https://github.com/dev401-24/APEX",
      technologies: ["Python 3.12", "PySide6 (Qt6)", "Google Gemini", "SQLite", "SAPI5 Voice", "DPAPI Security"],
      caseStudy: {
        overview: "APEX ('Think · Assist · Achieve', wake phrase 'Hey Apex!!!') is a local-first, privacy-focused personal AI assistant built specifically for Windows 10/11. Engineered to run smoothly even on everyday dual-core 8 GB RAM laptops, it pairs an atmospheric PySide6 desktop shell with pluggable AI providers, a long-term SQLite memory vault, and native voice I/O.",
        problem: "Cloud-only assistants store conversation history remotely, store API keys insecurely in plain-text config files, and consume heavy RAM overhead.",
        goal: "Architect a responsive, modular desktop AI assistant with pluggable cloud/offline providers, encrypted credential storage via Windows DPAPI, persistent contextual memory, and 28 automated pytest verification checks.",
        role: "Lead Creator & Systems Architect — designed the 4-stage PySide6 desktop architecture, ProviderRegistry, SQLite memory vault, DPAPI keyring vault, SAPI5/STT audio pipeline, and pytest test suite.",
        process: "Stage 1: Core PySide6 shell & geometric visualizer → Stage 2: BaseAIProvider & Gemini/Mock registry + DPAPI keyring → Stage 3: SQLite Memory Vault & context injection → Stage 4: Windows SAPI5 TTS & Push-to-Talk STT.",
        architecture: "PySide6 UI & Geometric Visualizer → AIWorkerThread (Async Streaming) → ProviderRegistry (Gemini 2.5 Flash / Offline Mock) + SQLite Memory Vault + Windows Credential Manager (DPAPI) + SAPI5 TTS/STT.",
        challenges: "Keeping streaming UI responsive on lower-spec laptops and ensuring zero secret leakage. Solved via asynchronous Qt worker threads, lazy audio initialization, and a custom SensitiveDataFilter logger.",
        outcome: "Shipped open-source at github.com/dev401-24/APEX with 4 completed architectural stages and 28 passing unit, provider, memory, voice, and headless UI smoke tests.",
        lessons: "Separating pluggable provider abstractions from Qt worker threads and securing keys in OS-level DPAPI vaults creates an extensible, trustworthy foundation."
      }
    },
    {
      id: "aura-assistant",
      number: "02",
      title: "AI Voice Assistant — \"Aura\"",
      category: "ai",
      categoryLabel: "AI & AGENT SYSTEMS",
      status: "INCOMPLETE",
      badge: "02 · IN DEVELOPMENT",
      year: "2026",
      visualKind: "aura",
      shortSummary: "Experimental voice-enabled autonomous Windows desktop agent prototype exploring Google Gemini multimodal reasoning and an agentic ReAct loop (currently incomplete / paused in favor of APEX).",
      github: "https://github.com/dev401-24/AI-Voice-Assistant",
      liveDemo: "https://github.com/dev401-24/AI-Voice-Assistant",
      technologies: ["Python", "Google Gemini API", "ReAct Agent", "Voice AI", "Win32"],
      caseStudy: {
        overview: "Aura is an early autonomous voice-driven desktop prototype for Windows exploring Google's Gemini multimodal model inside a ReAct (Reasoning + Acting) loop. Development remains incomplete as architectural lessons evolved directly into the structured APEX ecosystem.",
        problem: "Traditional rule-based voice bots fail when user requests require multi-step desktop reasoning or error recovery.",
        goal: "Prototype an agentic voice assistant capable of decomposing intent into Windows tool actions while capturing architectural learnings for production desktop AI.",
        role: "Sole AI & Software Engineer — prototyped the ReAct loop, Gemini integration, SpeechRecognition capture, and experimental Win32 hooks.",
        process: "Requirement framing → Multimodal prompt prototyping → SpeechRecognition capture → Experimental ReAct loop → Win32 automation experiments (under development).",
        architecture: "Audio Input (SpeechRecognition) → Transcription → Experimental ReAct Engine (Google Gemini) → Tool Dispatcher → Speech Synthesis (pyttsx3).",
        challenges: "Managing latency and tool-argument stability during multi-turn loops; these challenges directly informed APEX's safer provider abstraction and threaded worker design.",
        outcome: "Marked incomplete as a prototype milestone whose core insights directly shaped the production-grade APEX Personal AI Assistant.",
        lessons: "Production desktop assistants benefit from strict OS credential vaults, bounded async workers, and automated test suites from day one."
      }
    },
    {
      id: "plant-monitoring",
      number: "03",
      title: "Smart Plant Monitoring System using IoT",
      category: "iot",
      categoryLabel: "IOT TELEMETRY",
      status: "COMPLETED",
      badge: "03 · IOT TELEMETRY",
      year: "2025",
      visualKind: "plant",
      shortSummary: "Connected ESP8266 telemetry node observing soil moisture, ambient temperature, and humidity in real time to support smarter irrigation and plant care.",
      github: "https://github.com/dev401-24",
      liveDemo: "https://github.com/dev401-24",
      technologies: ["ESP8266", "C++", "Soil Sensors", "DHT11", "Telemetry"],
      caseStudy: {
        overview: "An automated IoT environmental monitoring station for indoor plants and greenhouse beds. Powered by an ESP8266 Wi-Fi microcontroller and analog/digital sensors, it continuously measures soil hydration, temperature, and humidity and surfaces actionable alerts before stress occurs.",
        problem: "Overwatering and unnoticed dehydration remain primary causes of plant loss in indoor and small greenhouse setups when monitoring is manual and irregular.",
        goal: "Engineer a low-power wireless telemetry node that samples vital plant metrics reliably and notifies caregivers via local indicators and HTTP telemetry.",
        role: "Hardware & Firmware Developer — wired the ESP8266 circuit, calibrated soil capacitive probes, programmed C++ ADC sampling, and configured Wi-Fi reporting.",
        process: "Breadboard prototyping → Capacitive probe & DHT11 calibration → C++ ADC sampling firmware → GPIO sensor power gating → Wi-Fi HTTP telemetry dispatch.",
        architecture: "ESP8266 Node + Soil Moisture Probe + DHT11 → Threshold State Machine → Local LED/Buzzer Alert + Wi-Fi HTTP Telemetry Stream.",
        challenges: "Electrolytic corrosion on analog soil probes under constant DC voltage. Solved by switching probe power through a digital GPIO pin enabled only during sampling windows.",
        outcome: "Achieved stable live plant telemetry with timely moisture warnings, reducing wasted water while keeping soil hydration inside target ranges.",
        lessons: "Intermittent GPIO power gating dramatically extends capacitive/resistive probe longevity in damp soil environments."
      }
    },
    {
      id: "smart-lighting",
      number: "04",
      title: "IoT Smart Lighting & Distance Alert System",
      category: "iot",
      categoryLabel: "EMBEDDED COMPUTING",
      status: "COMPLETED",
      badge: "04 · EMBEDDED",
      year: "2025",
      visualKind: "light",
      shortSummary: "Intelligent physical-computing unit pairing ultrasonic proximity sensing (HC-SR04) and LDR ambient light detection on ESP8266 for adaptive illumination and hazard alerts.",
      github: "https://github.com/dev401-24",
      liveDemo: "https://github.com/dev401-24",
      technologies: ["ESP8266", "HC-SR04", "LDR Sensor", "RGB LED", "C++"],
      caseStudy: {
        overview: "A dual-purpose smart workspace and proximity alert device engineered around an ESP8266 microcontroller. It fuses ambient darkness detection (LDR) with ultrasonic rangefinding (HC-SR04) to trigger adaptive RGB illumination only when occupied in low light, while alerting users to close obstacles.",
        problem: "Unnecessary energy draw from continuously lit desks paired with a lack of real-time close-range proximity feedback in compact workspaces.",
        goal: "Combine optical LDR thresholds with time-of-flight ultrasonic ranging in non-blocking C++ firmware for responsive, flicker-free lighting and distance alerts.",
        role: "Embedded Systems Developer — engineered sensor timing routines, wrote non-blocking C++ firmware, calibrated hysteresis thresholds, and assembled hardware.",
        process: "Circuit schematic → Ultrasonic echo timing → LDR lux threshold calibration → Sliding-window smoothing & hysteresis → PWM RGB lighting control.",
        architecture: "LDR + HC-SR04 Ultrasonic → ESP8266 Microcontroller → Sliding-Window Filter & Hysteresis Logic → PWM RGB Illumination & Proximity Buzzer.",
        challenges: "Ultrasonic echo noise and dusk light flicker near threshold boundaries. Resolved via moving-average distance filtering and software hysteresis bands.",
        outcome: "Delivered reliable adaptive illumination and instantaneous obstacle warning alerts across a 2cm–400cm ultrasonic operating envelope.",
        lessons: "Hysteresis bands and sliding-window smoothing are essential whenever analog light sensors drive visual outputs."
      }
    },
    {
      id: "smarttrack",
      number: "05",
      title: "SmartTrack — Expense & Investment Tracker",
      category: "web",
      categoryLabel: "FINANCE & CLOUD",
      status: "COMPLETED",
      badge: "05 · WEB & ANALYTICS",
      year: "2025",
      visualKind: "track",
      shortSummary: "Responsive personal finance portal with interactive compound-growth forecasting calculators and serverless real-time persistence powered by Google Apps Script and Sheets.",
      github: "https://github.com/dev401-24/SmartTrack",
      liveDemo: "https://github.com/dev401-24/SmartTrack",
      technologies: ["JavaScript", "HTML5", "Google Apps Script", "Sheets API"],
      caseStudy: {
        overview: "SmartTrack is a lightweight personal finance dashboard designed to log daily cashflows, categorize expenses, and model long-term compound investment returns while storing every record in a private, user-owned Google Sheet.",
        problem: "Many budgeting apps demand recurring fees, lock financial history inside proprietary silos, or require complex backend provisioning.",
        goal: "Create a zero-cost, privacy-respecting web portal backed seamlessly by serverless Google Apps Script endpoints and Google Sheets.",
        role: "Full-Stack Developer — built the frontend ledger interface, programmed compound growth formulas, and wrote the Google Apps Script REST sync layer.",
        process: "Cashflow model definition → Compound return engine → Google Apps Script web endpoint → Asynchronous Fetch sync → Responsive ledger styling.",
        architecture: "Browser Client (HTML/CSS/JS) → Fetch REST Payloads → Google Apps Script Web App → Google Sheets Ledger + Client Compound Calculator.",
        challenges: "Handling Google Apps Script HTTP 302 redirects and CORS constraints cleanly from browser Fetch requests. Resolved with redirect-aware payload handling and optimistic UI caching.",
        outcome: "Shipped a responsive, private wealth and expense portal combining zero server maintenance with spreadsheet portability.",
        lessons: "Optimistic UI state paired with asynchronous spreadsheet writes keeps financial interfaces instantaneous even on slower cloud endpoints."
      }
    },
    {
      id: "ai-resume-builder",
      number: "06",
      title: "AI Resume Builder",
      category: "web",
      categoryLabel: "TYPOGRAPHY & ENGINE",
      status: "COMPLETED",
      badge: "06 · DOCUMENT ENGINE",
      year: "2025",
      visualKind: "type",
      shortSummary: "Client-side web application converting structured student and career details into clean, ATS-compliant resumes with real-time live preview and vector PDF print styling.",
      github: "https://github.com/dev401-24/AI-Resume-Builder",
      liveDemo: "https://github.com/dev401-24/AI-Resume-Builder",
      technologies: ["HTML5", "CSS3", "JavaScript", "Print CSS Engine"],
      caseStudy: {
        overview: "A fast, distraction-free web tool enabling students and early-career engineers to compose structured, ATS-friendly resumes. Users enter education, skills, projects, and experience into reactive panels while previewing the live formatted document.",
        problem: "Traditional word processors frequently corrupt margins during export and introduce multi-column artifacts that confuse Applicant Tracking System (ATS) parsers.",
        goal: "Engineer a pure client-side formatter with live two-way state synchronization and exact A4 print media pagination.",
        role: "Frontend Engineer — architected reactive form state binding, structured HTML document templates, and calibrated A4 print stylesheets.",
        process: "ATS parsing research → Structured JSON form state → Live DOM template projection → @media print page-break tuning → Vector PDF testing.",
        architecture: "Reactive Form Inputs → Client State Object → Live Document Renderer → @media print A4 Pagination → Browser Vector PDF Output.",
        challenges: "Aligning screen preview typography with printed A4 PDF output across browsers. Solved by locking print rules to millimeter and point dimensions.",
        outcome: "Produced a clean, dependency-free resume authoring tool that exports crisp, recruiter-ready single-page PDFs in one click.",
        lessons: "Explicit @page margin and break-inside CSS rules eliminate unpredictable page-split bugs across Chromium and Firefox print engines."
      }
    },
    {
      id: "distance-measurement",
      number: "07",
      title: "Distance Measurement System",
      category: "iot",
      categoryLabel: "WIRELESS SENSING",
      status: "COMPLETED",
      badge: "07 · INSTRUMENT",
      year: "2024",
      visualKind: "distance",
      shortSummary: "Ultrasonic rangefinder built on Arduino and ESP8266 — capturing microsecond echo pulse timing for local LCD readout and wireless Wi-Fi telemetry bridging.",
      github: "https://github.com/dev401-24/distance-measurement-system-",
      liveDemo: "https://github.com/dev401-24/distance-measurement-system-",
      technologies: ["C++", "Arduino", "ESP8266", "HC-SR04", "I2C LCD"],
      caseStudy: {
        overview: "A compact hardware telemetry instrument using ultrasonic pulse time-of-flight measurements to calculate physical distance, render immediate local feedback on an I2C LCD, and forward readings over Wi-Fi via an ESP8266 transceiver.",
        problem: "Taking manual distance measurements inside tight enclosures or test rigs is cumbersome and prevents continuous remote logging.",
        goal: "Separate real-time microsecond ultrasonic pulse capture on Arduino from serial LCD updates and wireless ESP8266 transmission.",
        role: "Embedded Hardware Programmer — calibrated speed-of-sound conversion formulas, integrated I2C LCD output, and bridged UART telemetry to ESP8266.",
        process: "Transducer physics modeling → Arduino pulseIn timing → I2C 16x2 LCD integration → UART serial protocol → ESP8266 wireless forwarding.",
        architecture: "HC-SR04 Sensor → Arduino ATmega328P (Microsecond Timing) → I2C 16x2 LCD + UART Bridge → ESP8266 Wi-Fi Telemetry.",
        challenges: "Preventing slow I2C character screen refreshes from skewing microsecond acoustic pulse windows. Solved by decoupling measurement intervals from display updates.",
        outcome: "Built a reliable portable distance sensor outputting crisp local readings and steady wireless telemetry.",
        lessons: "Decoupling tight hardware timing loops from serial I/O refreshes preserves sensor repeatability and responsiveness."
      }
    },
    {
      id: "car-racing-game",
      number: "08",
      title: "Gesture-Controlled 3D Car Racing Game",
      category: "web",
      categoryLabel: "WEBGL & VISION",
      status: "COMPLETED",
      badge: "08 · 3D & VISION",
      year: "2024",
      visualKind: "racing",
      shortSummary: "Infinite 3D WebGL arcade racer featuring Solar Highway visuals, Knockout Elimination mode, explosion particles, and real-time webcam hand steering via MediaPipe.",
      github: "https://github.com/dev401-24/car-racing-game",
      liveDemo: "https://github.com/dev401-24/car-racing-game",
      technologies: ["JavaScript", "Three.js", "MediaPipe", "WebGL"],
      caseStudy: {
        overview: "An interactive browser racing game fusing real-time Three.js 3D rendering with on-device MediaPipe hand tracking. Players tilt and gesture naturally in front of their webcam to steer down a stylized Solar Highway with Knockout Elimination mechanics and particle explosions.",
        problem: "Standard browser games remain tied to keyboard or touch controls instead of leveraging modern client-side computer vision.",
        goal: "Deliver smooth 60 FPS WebGL gameplay driven simultaneously by real-time webcam hand landmark inference.",
        role: "Game & Vision Developer — engineered the Three.js scene, vehicle physics, Knockout Elimination loop, explosion particles, and MediaPipe steering bridge.",
        process: "Three.js highway & lighting scene → MediaPipe Hand Landmarker integration → Angle-to-steering mapping → Knockout game rules → Particle effects.",
        architecture: "Webcam Feed (320x240) → MediaPipe Hand Landmarks → Steering Vector Filter → Three.js Physics & 60 FPS Render Loop.",
        challenges: "Maintaining fluid 60 FPS rendering while evaluating computer vision frames every tick. Solved by downsampling vision input frames and smoothly interpolating steering velocity.",
        outcome: "Shipped a memorable, touchless 3D browser arcade experience showcasing practical on-device ML paired with WebGL.",
        lessons: "Decoupling vision inference resolution from canvas display resolution preserves silky 60 FPS gameplay across standard laptops."
      }
    }
  ],

  // Constellation Nodes (for 02 / CAPABILITIES interactive map)
  constellationSkills: [
    { id: "python", name: "Python", type: "Programming", level: "Core Language", detail: "APEX AI assistant (PySide6), Data Analytics EDA, ReAct loops & automation", x: 22, y: 26, size: "l" },
    { id: "js", name: "JavaScript", type: "Programming", level: "ES6+ Interactive Web", detail: "Three.js 3D scenes, DOM engines, async APIs & serverless integrations", x: 45, y: 17, size: "m" },
    { id: "cpp", name: "C / C++", type: "Programming", level: "Systems & Embedded", detail: "Microcontroller firmware, ultrasonic pulse timing & foundational algorithms", x: 69, y: 26, size: "s" },
    { id: "gemini", name: "Google Gemini API", type: "AI & Vision", level: "Multimodal & Agents", detail: "Multimodal reasoning, APEX desktop integration & structured tool execution", x: 76, y: 50, size: "l" },
    { id: "mediapipe", name: "MediaPipe", type: "AI & Vision", level: "Computer Vision", detail: "Real-time webcam hand-tracking for gesture-controlled 3D gameplay", x: 86, y: 36, size: "s" },
    { id: "data-analytics", name: "Data Analytics", type: "Data & BI", level: "Completed Nov 2026", detail: "Data Analytics with Python (MyCaptain · Nov 2026): EDA, Pandas profiling, Matplotlib/Seaborn charts & executive KPI reporting", x: 56, y: 69, size: "l" },
    { id: "threejs", name: "Three.js / WebGL", type: "Web & 3D", level: "Real-time 3D", detail: "3D highway scenes, lighting, particle explosions & interactive canvases", x: 26, y: 70, size: "m" },
    { id: "htmlcss", name: "HTML5 / CSS3", type: "Web & 3D", level: "Modern Layout & Print", detail: "Semantic landmarks, CSS Grid, responsive architecture & A4 print engines", x: 39, y: 48, size: "s" },
    { id: "esp8266", name: "ESP8266 / Arduino", type: "IoT & Hardware", level: "Wireless Telemetry", detail: "NodeMCU Wi-Fi, HC-SR04 ultrasonic, LDR ambient & soil moisture automation", x: 14, y: 49, size: "m" },
    { id: "appsscript", name: "Apps Script", type: "Tools & Cloud", level: "Serverless Sync", detail: "Google Sheets REST endpoints powering SmartTrack financial persistence", x: 42, y: 83, size: "s" },
    { id: "git", name: "Git, SQLite & Qt", type: "Tools & Cloud", level: "Dev Toolchains", detail: "github.com/dev401-24 open-source repos, SQLite memory vaults, PySide6 & MSYS2", x: 82, y: 77, size: "s" }
  ],

  // Full Matrix Categories (for Matrix Toggle in 02 / CAPABILITIES)
  skillsMatrix: [
    {
      category: "Data Analyst Skills (Nov 2026)",
      items: [
        { name: "Data Analytics with Python", level: "Completed Nov 2026", detail: "End-to-end exploratory data analysis, dirty dataset profiling, revenue & margin reconciliation" },
        { name: "Data Visualization & BI", level: "Matplotlib / Seaborn / KPI", detail: "Multi-chart executive dashboards, cohort trends, distribution & variance visuals" },
        { name: "Executive Insights Reporting", level: "Jupyter / PDF / PPTX", detail: "Translating raw operational CSV datasets into actionable business recommendations" }
      ]
    },
    {
      category: "Programming",
      items: [
        { name: "Python (3.12+)", level: "Core Language", detail: "APEX desktop AI architecture, data analytics notebooks & automation scripts" },
        { name: "C & C++", level: "Embedded & Core", detail: "Arduino/ESP8266 firmware, timing logic, MSYS2 builds" },
        { name: "JavaScript (ES6+)", level: "Interactive Web", detail: "Async Fetch, reactive DOM state, WebGL game loops" }
      ]
    },
    {
      category: "AI & Computer Vision",
      items: [
        { name: "Google Gemini API", level: "Multimodal AI", detail: "Pluggable AI providers in APEX and structured reasoning workflows" },
        { name: "PySide6 (Qt6) & Voice", level: "Desktop AI Systems", detail: "Async Qt worker threads, SAPI5 voice synthesis & DPAPI credential security" },
        { name: "MediaPipe", level: "Real-Time Vision", detail: "Webcam hand landmark detection and 3D steering vectors" }
      ]
    },
    {
      category: "Web & Graphics",
      items: [
        { name: "Three.js & WebGL", level: "3D Environments", detail: "Real-time shaders, particle systems, arcade physics" },
        { name: "HTML5 Semantic", level: "Accessible Web", detail: "WCAG landmarks, keyboard navigation, native dialogs" },
        { name: "CSS3 & Print Media", level: "Editorial & PDF", detail: "Responsive grids, custom properties, A4 resume printing" }
      ]
    },
    {
      category: "IoT & Hardware",
      items: [
        { name: "ESP8266 NodeMCU", level: "Wi-Fi Microcontrollers", detail: "Wireless sensor telemetry and GPIO power gating" },
        { name: "Arduino ATmega", level: "Hardware Prototyping", detail: "Microsecond echo timing, UART serial & I2C displays" },
        { name: "Sensor Integration", level: "Physical Computing", detail: "HC-SR04 ultrasonic, LDR, DHT11, soil moisture & RGB PWM" }
      ]
    },
    {
      category: "Business, Cloud & Tools",
      items: [
        { name: "Business Analytics", level: "MyCaptain · Jan 2026", detail: "Commended by mentor Adeeba Kadri for analytical problem framing" },
        { name: "Git, SQLite & Apps Script", level: "Data & Versioning", detail: "Published openly at github.com/dev401-24; SQLite vaults & Sheets API" },
        { name: "Fulfillment Operations", level: "6 Mo @ Blinkit", detail: "High-accuracy order picking, packing & deadline discipline" }
      ]
    }
  ]
};

Object.freeze(PORTFOLIO_DATA);
