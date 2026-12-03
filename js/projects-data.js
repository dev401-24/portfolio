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
    tagline: "B.Tech CSE (AI & ML) Student · Aspiring Business Analyst · IoT & Systems Builder",
    location: "Sandip University, Nashik, Maharashtra, India",
    email: "durgesh401td@gmail.com",
    github: "https://github.com/durgesh401td-rgb",
    linkedin: "https://www.linkedin.com/in/durgesh-sonar-441231389/",
    status: "Open to internships and meaningful collaborations"
  },

  // 7 Verified Projects with Editorial Artwork Keys & 11-Part Case Study Breakdown
  projects: [
    {
      id: "aura-assistant",
      number: "01",
      title: "AI Voice Assistant — \"Aura\"",
      category: "ai",
      categoryLabel: "AI & AGENT SYSTEMS",
      status: "COMPLETED",
      badge: "01 · AI AGENT",
      year: "2026",
      visualKind: "aura",
      shortSummary: "Autonomous voice-enabled desktop AI assistant for Windows, powered by Google's Gemini multimodal models and an agentic ReAct loop for reasoning and multi-step execution.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
      technologies: ["Python", "Google Gemini API", "ReAct Agent", "Voice AI", "Win32"],
      caseStudy: {
        overview: "Aura is an autonomous, voice-driven desktop intelligence built for Windows. Unlike simple keyword-matching bots, Aura uses Google's Gemini multimodal model inside an agentic ReAct (Reasoning + Acting) loop to decompose intent, inspect desktop context, and run multi-step workflows hands-free.",
        problem: "Traditional voice assistants rely on brittle rule-based command syntax and break whenever requests need multi-step reasoning, dynamic desktop context, or recovery from tool errors.",
        goal: "Build an autonomous AI agent that interprets natural conversational intent, plans tool actions across Windows (files, browser lookups, OS tasks), and delivers clear spoken feedback.",
        role: "Sole AI & Software Engineer — designed the ReAct decision loop, integrated Google Gemini API, engineered SpeechRecognition streaming, and built OS tool hooks.",
        process: "Requirement analysis → Multimodal prompt architecture → Continuous voice capture → ReAct reasoning dispatcher → Win32 automation handlers → Spoken TTS feedback.",
        architecture: "Audio Input (SpeechRecognition) → Transcription → ReAct Engine (Google Gemini) → Tool Execution Dispatcher (OS, Files, Browser) → Speech Synthesis (pyttsx3 / TTS).",
        challenges: "Managing latency across multi-turn ReAct steps and preventing malformed tool calls. Solved via strict structured output schemas and bounded tool-retry guards.",
        outcome: "Delivered a responsive hands-free assistant capable of chaining tasks such as locating documents, summarizing key points, and reading results aloud.",
        lessons: "Agentic ReAct loops depend on strict tool schemas, bounded iteration guards, and graceful fallbacks to avoid infinite reasoning cycles."
      }
    },
    {
      id: "plant-monitoring",
      number: "02",
      title: "Smart Plant Monitoring System using IoT",
      category: "iot",
      categoryLabel: "IOT TELEMETRY",
      status: "COMPLETED",
      badge: "02 · IOT TELEMETRY",
      year: "2025",
      visualKind: "plant",
      shortSummary: "Connected ESP8266 telemetry node observing soil moisture, ambient temperature, and humidity in real time to support smarter irrigation and plant care.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
      number: "03",
      title: "IoT Smart Lighting & Distance Alert System",
      category: "iot",
      categoryLabel: "EMBEDDED COMPUTING",
      status: "COMPLETED",
      badge: "03 · EMBEDDED",
      year: "2025",
      visualKind: "light",
      shortSummary: "Intelligent physical-computing unit pairing ultrasonic proximity sensing (HC-SR04) and LDR ambient light detection on ESP8266 for adaptive illumination and hazard alerts.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
      number: "04",
      title: "SmartTrack — Expense & Investment Tracker",
      category: "web",
      categoryLabel: "FINANCE & CLOUD",
      status: "COMPLETED",
      badge: "04 · WEB & ANALYTICS",
      year: "2025",
      visualKind: "track",
      shortSummary: "Responsive personal finance portal with interactive compound-growth forecasting calculators and serverless real-time persistence powered by Google Apps Script and Sheets.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
      number: "05",
      title: "AI Resume Builder",
      category: "web",
      categoryLabel: "TYPOGRAPHY & ENGINE",
      status: "COMPLETED",
      badge: "05 · DOCUMENT ENGINE",
      year: "2025",
      visualKind: "type",
      shortSummary: "Client-side web application converting structured student and career details into clean, ATS-compliant resumes with real-time live preview and vector PDF print styling.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
      number: "06",
      title: "Distance Measurement System",
      category: "iot",
      categoryLabel: "WIRELESS SENSING",
      status: "COMPLETED",
      badge: "06 · INSTRUMENT",
      year: "2024",
      visualKind: "distance",
      shortSummary: "Ultrasonic rangefinder built on Arduino and ESP8266 — capturing microsecond echo pulse timing for local LCD readout and wireless Wi-Fi telemetry bridging.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
      number: "07",
      title: "Gesture-Controlled 3D Car Racing Game",
      category: "web",
      categoryLabel: "WEBGL & VISION",
      status: "COMPLETED",
      badge: "07 · 3D & VISION",
      year: "2024",
      visualKind: "racing",
      shortSummary: "Infinite 3D WebGL arcade racer featuring Solar Highway visuals, Knockout Elimination mode, explosion particles, and real-time webcam hand steering via MediaPipe.",
      github: "https://github.com/durgesh401td-rgb",
      liveDemo: "https://github.com/durgesh401td-rgb",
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
    { id: "python", name: "Python", type: "Programming", level: "Core Language", detail: "AI assistants (Aura), ReAct loops, automation scripting & data workflows", x: 22, y: 26, size: "l" },
    { id: "js", name: "JavaScript", type: "Programming", level: "ES6+ Interactive Web", detail: "Three.js 3D scenes, DOM engines, async APIs & serverless integrations", x: 45, y: 17, size: "m" },
    { id: "cpp", name: "C / C++", type: "Programming", level: "Systems & Embedded", detail: "Microcontroller firmware, ultrasonic pulse timing & foundational algorithms", x: 69, y: 26, size: "s" },
    { id: "gemini", name: "Google Gemini API", type: "AI & Vision", level: "Multimodal & Agents", detail: "Multimodal reasoning, tool-use schemas & ReAct desktop automation", x: 76, y: 50, size: "l" },
    { id: "mediapipe", name: "MediaPipe", type: "AI & Vision", level: "Computer Vision", detail: "Real-time webcam hand-tracking for gesture-controlled 3D gameplay", x: 86, y: 36, size: "s" },
    { id: "analytics", name: "Business Analytics", type: "Analytics & Ops", level: "MyCaptain Certified", detail: "Market research, data-driven framing & Adeeba Kadri Letter of Appreciation", x: 56, y: 69, size: "m" },
    { id: "threejs", name: "Three.js / WebGL", type: "Web & 3D", level: "Real-time 3D", detail: "3D highway scenes, lighting, particle explosions & orbital canvases", x: 26, y: 70, size: "m" },
    { id: "htmlcss", name: "HTML5 / CSS3", type: "Web & 3D", level: "Modern Layout & Print", detail: "Semantic landmarks, CSS Grid, responsive architecture & A4 print engines", x: 39, y: 48, size: "s" },
    { id: "esp8266", name: "ESP8266 / Arduino", type: "IoT & Hardware", level: "Wireless Telemetry", detail: "NodeMCU Wi-Fi, HC-SR04 ultrasonic, LDR ambient & soil moisture automation", x: 14, y: 49, size: "m" },
    { id: "appsscript", name: "Apps Script", type: "Tools & Cloud", level: "Serverless Sync", detail: "Google Sheets REST endpoints powering SmartTrack persistence", x: 42, y: 83, size: "s" },
    { id: "git", name: "Git & VS Code", type: "Tools & Cloud", level: "Dev Toolchains", detail: "GitHub open-source publishing, MSYS2 toolchains & version workflows", x: 82, y: 77, size: "s" }
  ],

  // Full Matrix Categories (for Matrix Toggle in 02 / CAPABILITIES)
  skillsMatrix: [
    {
      category: "Programming",
      items: [
        { name: "Python", level: "Core Language", detail: "AI agent loops, automation scripts, speech interfaces" },
        { name: "C & C++", level: "Embedded & Core", detail: "Arduino/ESP8266 firmware, timing logic, MSYS2 builds" },
        { name: "JavaScript (ES6+)", level: "Interactive Web", detail: "Async Fetch, reactive DOM state, WebGL game loops" }
      ]
    },
    {
      category: "AI & Computer Vision",
      items: [
        { name: "Google Gemini API", level: "Multimodal AI", detail: "Agentic ReAct reasoning and structured tool execution" },
        { name: "MediaPipe", level: "Real-Time Vision", detail: "Webcam hand landmark detection and steering vectors" },
        { name: "Prompt & Schema Design", level: "Agent Reliability", detail: "Bounded tool loops and multimodal task decomposition" }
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
      category: "Tools & Cloud",
      items: [
        { name: "Git & GitHub", level: "Open Source Workflow", detail: "7+ repositories published cleanly at github.com/durgesh401td-rgb" },
        { name: "Google Apps Script", level: "Serverless Backend", detail: "Google Sheets synchronization for financial tracking" },
        { name: "VS Code & MSYS2", level: "Local Toolchain", detail: "Cross-language debugging and C/C++ build pipelines" }
      ]
    },
    {
      category: "Business & Operations",
      items: [
        { name: "Business Analytics", level: "MyCaptain Certified", detail: "Commended by mentor Adeeba Kadri for analytical framing" },
        { name: "Fulfillment Operations", level: "6 Mo @ Blinkit", detail: "High-accuracy order picking, packing & deadline discipline" },
        { name: "Technical Coordination", level: "Sandip University", detail: "Peer IoT/C++ project leadership and collaboration" }
      ]
    }
  ]
};

Object.freeze(PORTFOLIO_DATA);
