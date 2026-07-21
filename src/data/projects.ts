import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "appliance-scheduling-optimization",
    title: "Appliance Scheduling Optimization",
    tagline: "Metaheuristic scheduling for smart homes",
    description:
      "A comparison of metaheuristic algorithms — Binary Particle Swarm Optimization (BPSO), Differential Evolution and Harmonic Memory Search — to optimize appliance scheduling in residential buildings for cost, comfort and load balancing.",
    category: "AI/ML",
    featured: true,
    year: 2023,
    cover: "/images/projects/appliance.svg",
    gallery: ["/images/projects/appliance.svg"],
    repoUrl: "https://github.com/saitarun18",
    stack: ["Python", "OOP", "BPSO", "Differential Evolution", "Harmonic Search", "NumPy"],
    tags: ["Optimization", "Metaheuristics", "Energy"],
    metrics: [
      { label: "Best PAR", value: "1.090" },
      { label: "Fitness value", value: "152,366" },
      { label: "Winner", value: "BPSO" },
    ],
    problem:
      "Residential energy costs and peak loads spike when appliances run without coordination, hurting both user comfort and grid efficiency.",
    solution:
      "Modeled appliance scheduling as an optimization problem and benchmarked BPSO, Differential Evolution and Harmonic Memory Search on cost, comfort and appliance prioritization — with BPSO emerging as the best overall trade-off.",
    challenges: [
      "Designing an objective function balancing cost, comfort and appliance priority",
      "Tuning metaheuristic hyperparameters for stable convergence",
      "Reducing the Peak-to-Average Ratio (PAR) without hurting comfort",
    ],
    features: [
      "BPSO, DE and HMS implementations",
      "Electricity cost and PAR minimization",
      "Appliance-priority handling",
      "Comparative fitness evaluation",
    ],
    architecture:
      "Python OOP model → objective function (cost, comfort, PAR) → BPSO / DE / HMS optimizers → comparative evaluation and reporting.",
  },
  {
    slug: "automatic-speech-recognition",
    title: "Automatic Speech Recognition System",
    tagline: "Speaker recognition with i-vectors & x-vectors",
    description:
      "A speaker-recognition system built with the Kaldi toolkit, extracting i-vectors and x-vectors from the IMSV baseline dataset and evaluating robustness via Equal Error Rate across noise levels.",
    category: "AI/ML",
    featured: true,
    year: 2023,
    cover: "/images/projects/asr.svg",
    gallery: ["/images/projects/asr.svg"],
    repoUrl: "https://github.com/saitarun18",
    stack: ["Kaldi", "Python", "Linux", "Shell", "i-vector", "x-vector"],
    tags: ["Speech", "Machine Learning", "Signal Processing"],
    metrics: [
      { label: "x-vector EER", value: "11.38%" },
      { label: "i-vector EER", value: "14.73%" },
      { label: "Toolkit", value: "Kaldi" },
    ],
    problem:
      "Speaker-recognition accuracy degrades under noisy, real-world conditions, and different embedding techniques trade off robustness differently.",
    solution:
      "Extracted i-vectors and x-vectors from the IMSV baseline dataset with Kaldi and compared Equal Error Rates across noise levels, demonstrating the x-vector model's superior robustness.",
    challenges: [
      "Building the Kaldi pipeline on Linux",
      "Extracting and scoring i-vector / x-vector embeddings",
      "Evaluating robustness across varied noise levels",
    ],
    features: [
      "i-vector and x-vector extraction",
      "EER-based evaluation",
      "Noise-robustness comparison",
      "Kaldi recipe on the IMSV dataset",
    ],
    architecture:
      "IMSV dataset → Kaldi feature extraction → i-vector / x-vector embeddings → PLDA scoring → EER evaluation across noise levels.",
  },
  {
    slug: "react-weather-app",
    title: "React Weather App",
    tagline: "Real-time weather with saved locations",
    description:
      "A full-stack weather application built with React and the OpenWeather API, featuring JWT authentication, saved favorite locations, real-time conditions and a 7-day forecast.",
    category: "Web",
    featured: true,
    year: 2022,
    cover: "/images/projects/weather.svg",
    gallery: ["/images/projects/weather.svg"],
    repoUrl: "https://github.com/saitarun18",
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenWeather API", "JWT"],
    tags: ["Web", "React", "Full-stack"],
    metrics: [
      { label: "Forecast", value: "7-day" },
      { label: "Auth", value: "JWT" },
      { label: "Data", value: "OpenWeather" },
    ],
    problem:
      "Users want a simple, personalized way to track weather for the places they care about, with secure accounts.",
    solution:
      "Built a full-stack React app on the OpenWeather API with JWT auth, the Context API and custom hooks, letting each user save favorite locations and view real-time weather plus a 7-day forecast.",
    challenges: [
      "Implementing JWT authentication end-to-end",
      "Managing global state with Context API and custom hooks",
      "Persisting per-user favorite locations",
    ],
    features: [
      "JWT user authentication",
      "Saved favorite locations",
      "Real-time weather by location",
      "7-day forecast",
    ],
    architecture:
      "React (Context API + custom hooks) → Node/Express API → MongoDB (users, favorites) + OpenWeather API for live data.",
  },
  {
    slug: "forge-ci",
    title: "Forge CI",
    tagline: "Blazing-fast pipeline runner",
    description:
      "A distributed CI runner with content-addressed caching that cut build times by 70%.",
    category: "Systems",
    featured: false,
    year: 2024,
    cover: "/images/projects/forge.svg",
    gallery: ["/images/projects/forge.svg"],
    repoUrl: "https://github.com/your-username/forge-ci",
    stack: ["Go", "gRPC", "Redis", "Docker", "Kubernetes"],
    tags: ["DevOps", "Distributed Systems"],
    metrics: [
      { label: "Build speedup", value: "70%" },
      { label: "Cache hit rate", value: "88%" },
      { label: "Concurrent jobs", value: "500+" },
    ],
    problem: "Monorepo CI was slow and re-ran unchanged work on every push.",
    solution:
      "Built content-addressed caching and a DAG scheduler that only rebuilds affected targets.",
    challenges: ["Deterministic hashing", "Distributed cache invalidation", "Fair scheduling"],
    features: ["Remote cache", "Affected-target detection", "Live logs", "Autoscaling workers"],
    architecture: "CLI → scheduler (DAG) → worker pool (K8s) → content-addressed cache (Redis + S3).",
  },
  {
    slug: "atlas-design-system",
    title: "Atlas Design System",
    tagline: "Accessible, themeable component library",
    description:
      "An open-source React component library with 60+ accessible, themeable primitives.",
    category: "Open Source",
    featured: false,
    year: 2023,
    cover: "/images/projects/atlas.svg",
    gallery: ["/images/projects/atlas.svg"],
    demoUrl: "https://example.com/atlas",
    repoUrl: "https://github.com/your-username/atlas",
    stack: ["React", "TypeScript", "Radix UI", "Tailwind CSS", "Storybook"],
    tags: ["Open Source", "Design System", "Accessibility"],
    metrics: [
      { label: "GitHub stars", value: "3.4K" },
      { label: "Weekly downloads", value: "40K" },
      { label: "Components", value: "60+" },
    ],
    problem: "Teams kept rebuilding the same inaccessible components.",
    solution: "Shipped a WCAG-AA compliant, themeable library with strong TypeScript ergonomics.",
    challenges: ["Zero-runtime theming", "Full keyboard support", "Tree-shakeable exports"],
    features: ["60+ primitives", "Dark/light theming", "RTL support", "Comprehensive docs"],
    architecture: "Radix primitives + Tailwind tokens → compiled types → Storybook docs → npm.",
  },
  {
    slug: "quantum-portfolio",
    title: "Quantum Portfolio",
    tagline: "3D interactive developer portfolio",
    description:
      "An immersive WebGL portfolio experience with physics-based interactions and shaders.",
    category: "Web",
    featured: false,
    year: 2023,
    cover: "/images/projects/quantum.svg",
    gallery: ["/images/projects/quantum.svg"],
    demoUrl: "https://example.com/quantum",
    repoUrl: "https://github.com/your-username/quantum-portfolio",
    stack: ["Next.js", "Three.js", "React Three Fiber", "GLSL", "Framer Motion"],
    tags: ["WebGL", "3D", "Creative"],
    metrics: [
      { label: "Awwwards", value: "Honorable" },
      { label: "Lighthouse", value: "97" },
      { label: "FPS", value: "60" },
    ],
    problem: "Standard portfolios felt generic and forgettable.",
    solution: "Crafted a performant 3D scene with custom shaders and scroll-driven storytelling.",
    challenges: ["Shader performance on mobile", "Accessible fallbacks", "Scroll choreography"],
    features: ["Custom GLSL shaders", "Scroll-driven scenes", "Reduced-motion fallback"],
    architecture: "R3F scene graph + GLSL shaders → post-processing → Lenis scroll orchestration.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCategories = ["All", "Web", "Mobile", "AI/ML", "Systems", "Open Source"] as const;
