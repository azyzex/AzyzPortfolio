import {
  HardDrive,
  BellRing,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  ChartColumn,
  Code2,
  Database,
  DatabaseZap,
  FileText,
  Gamepad2,
  Github,
  GraduationCap,
  HeartPulse,
  Linkedin,
  Mail,
  MapPin,
  MessageSquareQuote,
  Mic2,
  MonitorSmartphone,
  Network,
  Phone,
  Printer,
  RadioTower,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type LinkItem = {
  label: string;
  href?: string;
  status?: "available" | "coming-soon" | "needs-file";
};

export type Project = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  details: string;
  role: string;
  tech: string[];
  links: LinkItem[];
  featured?: boolean;
  image?: string;
  // Optional clip, given as a path WITHOUT extension: both `<path>.webm`
  // (VP9) and `<path>.mp4` (H.264) must exist. WebM is listed first because
  // some systems (e.g. Windows "N" editions) cannot decode H.264 at all; the
  // MP4 covers older Safari. On the archive page the card shows `image` and
  // plays this muted on hover; the detail dialog plays it with controls.
  // Encoding recipe is in CLAUDE.md.
  video?: string;
  /** People Aziz built it with (from his LinkedIn project contributors). */
  contributors?: Person[];
  /** Architecture diagram (SVG under public/assets), shown as a page of the dialog's media gallery. */
  diagram?: string;
  /** Short write-ups of real problems hit while building it, and the fix. */
  lessons?: Lesson[];
  /** Shown under the links when there is no public code or live version, saying why. */
  codeNote?: string;
  icon: LucideIcon;
  assetHint: string;
};

export type Lesson = {
  title: string;
  text: string;
};

export type TimelineItem = {
  title: string;
  organization: string;
  date: string;
  location?: string;
  summary: string;
  points: string[];
  icon: LucideIcon;
};

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  file?: string;
  // Card preview for when `file` is not an image (e.g. a multi-page PDF). The
  // marquee shows this; clicking the card still opens `file`.
  image?: string;
  credentialUrl?: string;
  status: "needs-file" | "verified";
};

/** Small, unfinished or course-sized work: shown in the archive's footnotes
 * dialog rather than as a project card. */
export type Footnote = {
  /** Stable key, used to find the translation in src/i18n/content.*.ts */
  id: string;
  title: string;
  context: string;
  date: string;
  note: string;
  tech: string[];
  link?: LinkItem;
  contributors?: Person[];
  /** Optional thumbnail (an image under public/assets) shown next to the note. */
  image?: string;
};

/**
 * Someone Aziz built a project with. `image` is a small square avatar under
 * public/assets (the recommenders' avatars are reused); without one, their
 * initials are shown instead.
 */
export type Person = {
  name: string;
  /** What friends call them; the archive card shows this (default: first word of name). */
  short?: string;
  linkedin?: string;
  image?: string;
};

export const people = {
  bedis: {
    name: "Bedis Bensaid",
    linkedin: "https://www.linkedin.com/in/bedis-bensaid-8847a5261/",
    image: "assets/recommendations/bedis-bensaid/avatar.webp",
  },
  anis: {
    name: "Anis Dakhlaoui",
    linkedin: "https://www.linkedin.com/in/anis-dakhlaoui/",
    image: "assets/recommendations/anis-dakhloui/avatar.webp",
  },
  amine: {
    name: "Mohamed Amine Guitouni",
    short: "Amine",
    linkedin: "https://www.linkedin.com/in/mohamed-amine-guitouni-44a400328/",
    image: "assets/recommendations/mohamed-amine-guitouni/avatar.webp",
  },
  moussa: {
    name: "Moussa Chouaieb",
    linkedin: "https://www.linkedin.com/in/moussa-chouaieb-42a598317/",
  },
  salsabil: {
    name: "Salsabil Haj Rejeb",
    linkedin: "https://www.linkedin.com/in/salsabil-haj-rejeb-9b2a92322/",
  },
  ahmed: { name: "Ahmed S." },
} satisfies Record<string, Person>;

export type Recommendation = {
  name: string;
  role: string;
  quote?: string;
  source: string;
  date?: string;
  image?: string;
  profileUrl?: string;
};

export const profile = {
  name: "Mohamed Aziz Guenni",
  shortName: "Aziz",
  title: "Network & Infrastructure Security",
  location: "Grombalia, Nabeul, Tunisia",
  email: "mohamedazizguenni@gmail.com",
  phone: "+216 93 901 309",
  intro:
    "I design, automate and secure infrastructure, then break it on purpose to prove it holds. I also build web and mobile apps.",
  bio:
    "I am a Professional Master's student in Network Expertise (network and information systems security) at ISIMa, with a Bachelor's in Computer Engineering and a final-year project defended with high honours. I design, automate and secure infrastructure, then test it under real failure and load to prove it holds: replicated storage on Kubernetes, a network operations twin, runtime threat detection, a storage cluster I broke on purpose.",
  personalNote:
    "I don't call something done until I have measured it: a server killed mid-test, a disk pulled out, a load test running while it happens. I also build web and mobile apps: React and Next.js sites, React Native and Flutter apps, APIs and dashboards, from a live e-commerce site to a real-time multiplayer game. That's how I started, and I still do it.",
  availability:
    "Open to jobs, internships, freelance projects, remote work, collaborations, academic opportunities, and professional networking.",
  photo: "assets/profile/aziz.webp",
};

// Primary header navigation. This is the single source of truth — Header.tsx
// imports it rather than keeping its own copy.
export const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Proof", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const focusAreas = [
  "Infrastructure & high availability",
  "Network automation",
  "Security",
  "Monitoring",
  "Web apps",
  "Mobile apps",
  "AI tools",
  "Backend APIs",
  "IoT background",
];

export const services = [
  {
    title: "Infrastructure & High Availability",
    description:
      "Replicated storage, Kubernetes and Docker Swarm clusters, load balancing and failover, tested by killing nodes under load.",
    icon: HardDrive,
  },
  {
    title: "Network Automation",
    description:
      "Network configuration from a single source of truth, routing with FRR (OSPF, BGP), changes tested in CI before they reach the network.",
    icon: Network,
  },
  {
    title: "Security",
    description:
      "Image and secret scanning in CI, Kubernetes NetworkPolicies, runtime detection with Falco, hardened containers, post-quantum TLS.",
    icon: ShieldCheck,
  },
  {
    title: "Monitoring & Alerting",
    description:
      "Prometheus, Grafana and Loki with alerts that are tested to fire, plus anomaly detection on infrastructure metrics.",
    icon: ChartColumn,
  },
  {
    title: "Full-Stack Web Development",
    description:
      "Responsive web apps, dashboards, APIs, authentication, and database-backed platforms.",
    icon: Code2,
  },
  {
    title: "Mobile App Development",
    description:
      "Android, Flutter, and React Native apps with clean interfaces and secure data flows.",
    icon: Smartphone,
  },
  {
    title: "AI-Powered Applications",
    description:
      "AI chat tools, document assistants, quiz generation, prompt workflows, and TTS utilities.",
    icon: Bot,
  },
  {
    title: "Backend/API Development",
    description:
      "REST APIs, Flask and Express backends, authentication, databases, and real-time sockets.",
    icon: Database,
  },
  {
    title: "UI/UX & Responsive Design",
    description:
      "Clean, practical interfaces that work across desktop and mobile screens.",
    icon: MonitorSmartphone,
  },
  {
    title: "IoT / Embedded Prototyping",
    description:
      "RFID systems, ESP32/ESP8266 projects, LoRa sensors, and hardware-connected dashboards.",
    icon: RadioTower,
  },
];

export const skillGroups = [
  {
    title: "Systems",
    skills: ["Ubuntu Server", "Debian", "Windows Server", "IIS", "LDAP", "Samba", "VMware", "VirtualBox", "LVM", "systemd"],
  },
  {
    title: "Containers & orchestration",
    skills: ["Docker", "Docker Swarm", "Kubernetes (k3s)", "GlusterFS", "Traefik", "Nginx", "Keepalived"],
  },
  {
    title: "Networking",
    skills: ["TCP/IP", "IPv4/IPv6", "VLAN", "DNS", "DHCP", "VPN", "OSPF, BGP, BFD (FRR)", "DiffServ / DSCP QoS", "WDM", "containerlab"],
  },
  {
    title: "Security",
    skills: ["Trivy", "gitleaks", "Bandit", "Falco", "Suricata", "Kubernetes NetworkPolicies", "SSL/TLS", "SSH / SFTP", "iptables", "Linux hardening", "Nmap", "Gobuster"],
  },
  {
    title: "Automation & CI/CD",
    skills: ["Ansible", "Bash", "PowerShell", "Python", "Git", "GitHub Actions", "GitLab CI", "Argo CD (GitOps)", "Nornir", "Jinja2", "n8n"],
  },
  {
    title: "Monitoring & testing",
    skills: ["Prometheus", "Grafana", "Loki", "Alertmanager", "k6", "pytest", "Isolation Forest (scikit-learn)"],
  },
  {
    title: "Development",
    skills: ["TypeScript", "React", "Node.js", "FastAPI", "Flask", "PostgreSQL", "MySQL", "MongoDB", "SQLite", "Cloudflare Workers", "Flutter", "React Native"],
  },
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Bootstrap",
      "React Router",
      "React Query",
      "Redux",
      "Material UI",
    ],
  },
  {
    title: "Mobile",
    skills: [
      "Flutter",
      "Dart",
      "React Native",
      "Expo",
      "Android Studio",
      "Java",
      "XML",
      "Cross-platform apps",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "WebSockets",
      "Socket.IO",
      "Firebase Auth",
      "MongoDB Atlas",
      "MySQL",
      "OAuth",
      "JWT",
    ],
  },
  {
    title: "AI",
    skills: [
      "Gemini API",
      "LLM integration",
      "Prompt engineering",
      "Hugging Face testing",
      "gTTS",
      "RAG-style document handling",
      "OpenCV",
      "NumPy",
    ],
  },
  {
    title: "IoT",
    skills: [
      "ESP32",
      "ESP8266",
      "Arduino",
      "Raspberry Pi 4",
      "RFID RC522",
      "DHT11",
      "LoRa",
      "Zigbee",
      "STM32",
      "FPGA Artix7",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Jira",
      "Slack",
      "Postman",
      "Packet Tracer",
      "LabVIEW",
      "Linux Bash",
      "FileZilla Pro",
      "Inno Setup",
    ],
  },
  {
    title: "Languages",
    skills: [
      "Arabic: Fluent",
      "English: C2 Proficient",
      "French: Intermediate",
      "C",
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "Dart",
      "Bash",
    ],
  },
];

// Tech stack shown in the Skills marquee. Lives here (not in the component) so
// portfolio.ts stays the single source of truth for site content. `icon` URLs
// come from the devicon CDN; items without an `icon` fall back to the `logo`
// text glyph. `accent` drives the per-item hover color (--accent in CSS).
export type TechItem = {
  accent: string;
  icon?: string;
  logo: string;
  name: string;
};

// Icons are copied from devicon v2.18.0 into public/assets/tech/ by
// `npm run fetch:icons`, so the site doesn't depend on a CDN at runtime.
const devicon = (name: string, variant = "original") => `assets/tech/${name}-${variant}.svg`;

export const techItems: TechItem[] = [
  { name: "Linux", logo: "Lx", icon: devicon("linux"), accent: "#15191d" },
  { name: "Kubernetes", logo: "K8s", icon: devicon("kubernetes", "plain"), accent: "#326ce5" },
  { name: "Ansible", logo: "An", icon: devicon("ansible"), accent: "#ee0000" },
  { name: "Prometheus", logo: "Pr", icon: devicon("prometheus"), accent: "#e6522c" },
  { name: "Argo CD", logo: "Argo", icon: devicon("argocd"), accent: "#ef7b4d" },
  { name: "Ubuntu", logo: "Ub", icon: devicon("ubuntu", "plain"), accent: "#e95420" },
  { name: "Debian", logo: "Deb", icon: devicon("debian"), accent: "#a80030" },
  { name: "Nginx", logo: "Nx", icon: devicon("nginx"), accent: "#009639" },
  { name: "GlusterFS", logo: "GFS", accent: "#4b9cd3" },
  { name: "Falco", logo: "Fa", accent: "#00aec7" },
  { name: "Trivy", logo: "Tv", accent: "#1904da" },
  { name: "FRRouting", logo: "FRR", accent: "#057584" },
  { name: "Loki", logo: "Lk", accent: "#f46800" },
  { name: "k6", logo: "k6", accent: "#7d64ff" },
  { name: "Docker Swarm", logo: "Sw", icon: devicon("docker"), accent: "#2496ed" },
  { name: "C", logo: "C", icon: devicon("c"), accent: "#00599c" },
  { name: "HTML5", logo: "H5", icon: devicon("html5"), accent: "#e34f26" },
  { name: "CSS3", logo: "C3", icon: devicon("css3"), accent: "#1572b6" },
  { name: "JavaScript", logo: "JS", icon: devicon("javascript"), accent: "#caa70a" },
  { name: "TypeScript", logo: "TS", icon: devicon("typescript"), accent: "#3178c6" },
  { name: "Python", logo: "Py", icon: devicon("python"), accent: "#3776ab" },
  { name: "Java", logo: "Ja", icon: devicon("java"), accent: "#f89820" },
  { name: "PHP", logo: "PHP", icon: devicon("php"), accent: "#777bb4" },
  { name: "Dart", logo: "D", icon: devicon("dart"), accent: "#0175c2" },
  { name: "Bash", logo: "Sh", icon: devicon("linux"), accent: "#15191d" },
  { name: "React", logo: "R", icon: devicon("react"), accent: "#149eca" },
  { name: "Next.js", logo: "N", icon: devicon("nextjs"), accent: "#15191d" },
  { name: "Vue.js", logo: "Vue", icon: devicon("vuejs"), accent: "#42b883" },
  { name: "React Native", logo: "RN", icon: devicon("react"), accent: "#149eca" },
  { name: "Expo", logo: "E", icon: devicon("expo"), accent: "#15191d" },
  { name: "React Router", logo: "RR", icon: devicon("reactrouter"), accent: "#ca4245" },
  { name: "React Query", logo: "RQ", accent: "#ff4154" },
  { name: "Redux", logo: "Rx", icon: devicon("redux"), accent: "#764abc" },
  { name: "Framer Motion", logo: "FM", accent: "#6f4cff" },
  { name: "Material UI", logo: "MUI", icon: devicon("materialui"), accent: "#007fff" },
  { name: "Chakra UI", logo: "Ch", accent: "#38b2ac" },
  { name: "Tailwind CSS", logo: "TW", icon: devicon("tailwindcss"), accent: "#06b6d4" },
  { name: "Bootstrap", logo: "B", icon: devicon("bootstrap"), accent: "#7952b3" },
  { name: "Vite", logo: "V", icon: devicon("vitejs"), accent: "#8b5cf6" },
  { name: "Node.js", logo: "N", icon: devicon("nodejs"), accent: "#3c873a" },
  { name: "Express.js", logo: "EX", icon: devicon("express"), accent: "#15191d" },
  { name: "FastAPI", logo: "FA", icon: devicon("fastapi"), accent: "#009688" },
  { name: "Flask", logo: "Fl", icon: devicon("flask"), accent: "#15191d" },
  { name: "Tkinter", logo: "Tk", accent: "#3776ab" },
  { name: "Socket.IO", logo: "IO", icon: devicon("socketio"), accent: "#15191d" },
  { name: "Flutter", logo: "F", icon: devicon("flutter"), accent: "#02569b" },
  { name: "Firebase", logo: "Fb", icon: devicon("firebase"), accent: "#f5820d" },
  { name: "Supabase", logo: "Sb", icon: devicon("supabase"), accent: "#3ecf8e" },
  { name: "MongoDB", logo: "M", icon: devicon("mongodb"), accent: "#47a248" },
  { name: "MySQL", logo: "SQL", icon: devicon("mysql"), accent: "#00758f" },
  { name: "PostgreSQL", logo: "PG", icon: devicon("postgresql"), accent: "#336791" },
  { name: "SQL", logo: "SQL", accent: "#057584" },
  { name: "Oracle", logo: "Ora", icon: devicon("oracle"), accent: "#f80000" },
  { name: "Pandas", logo: "Pd", icon: devicon("pandas"), accent: "#150458" },
  { name: "NumPy", logo: "NP", icon: devicon("numpy"), accent: "#4dabcf" },
  { name: "Jupyter", logo: "Jp", icon: devicon("jupyter"), accent: "#f37626" },
  { name: "Google Colab", logo: "Colab", accent: "#f9ab00" },
  { name: "Gemini API", logo: "AI", icon: devicon("googlecloud"), accent: "#8b5cf6" },
  { name: "OpenAI", logo: "AI", accent: "#15191d" },
  { name: "Ollama", logo: "Ol", accent: "#15191d" },
  { name: "Hugging Face", logo: "HF", accent: "#f4b400" },
  { name: "Google Maps API", logo: "Map", accent: "#0f9d58" },
  { name: "Web3.js", logo: "W3", accent: "#f16822" },
  { name: "Docker", logo: "Dk", icon: devicon("docker"), accent: "#2496ed" },
  { name: "Git", logo: "Git", icon: devicon("git"), accent: "#f05032" },
  { name: "GitLab", logo: "GL", icon: devicon("gitlab"), accent: "#fc6d26" },
  { name: "GitHub CLI", logo: "GH", icon: devicon("github"), accent: "#15191d" },
  { name: "CI/CD", logo: "CI", accent: "#0699a8" },
  { name: "Vercel", logo: "V", icon: devicon("vercel"), accent: "#15191d" },
  { name: "Cloudflare", logo: "CF", icon: devicon("cloudflare"), accent: "#f38020" },
  { name: "Cloud", logo: "Cloud", icon: devicon("googlecloud"), accent: "#4285f4" },
  { name: "Apache", logo: "Ap", icon: devicon("apache"), accent: "#d22128" },
  { name: "Virtualization", logo: "VM", accent: "#66737b" },
  { name: "Windows Terminal", logo: "WT", icon: devicon("windows11"), accent: "#0078d4" },
  { name: "Active Directory", logo: "AD", accent: "#0078d4" },
  { name: "VS Code", logo: "VS", icon: devicon("vscode"), accent: "#007acc" },
  { name: "npm", logo: "npm", icon: devicon("npm", "original-wordmark"), accent: "#cb3837" },
  { name: "Postman", logo: "Pm", icon: devicon("postman"), accent: "#ff6c37" },
  { name: "GitHub Actions", logo: "GA", icon: devicon("githubactions"), accent: "#2088ff" },
  { name: "Vitest", logo: "Vt", icon: devicon("vitest"), accent: "#729b1b" },
  { name: "SQLite", logo: "SQ", icon: devicon("sqlite"), accent: "#003b57" },
  { name: "Tauri", logo: "Ta", icon: devicon("tauri"), accent: "#ffc131" },
  { name: "PowerShell", logo: "PS", icon: devicon("powershell"), accent: "#5391fe" },
  { name: "Django", logo: "Dj", icon: devicon("django", "plain"), accent: "#092e20" },
  { name: "OpenCV", logo: "CV", icon: devicon("opencv"), accent: "#5c3ee8" },
  { name: "Arduino", logo: "Ar", icon: devicon("arduino"), accent: "#00878f" },
  { name: "MCP", logo: "MCP", accent: "#d97757" },
  { name: "Jira", logo: "Ji", icon: devicon("jira"), accent: "#0052cc" },
  { name: "SCRUM", logo: "Sc", accent: "#0699a8" },
  { name: "Kanban", logo: "Kb", accent: "#f3bd55" },
  { name: "ClickUp", logo: "Cu", accent: "#7b68ee" },
  { name: "Notion", logo: "No", icon: devicon("notion"), accent: "#15191d" },
  { name: "Canva", logo: "Ca", accent: "#00c4cc" },
  { name: "Figma", logo: "Fg", icon: devicon("figma"), accent: "#f24e1e" },
  { name: "Android Studio", logo: "AS", icon: devicon("androidstudio"), accent: "#3ddc84" },
  { name: "Microsoft Teams", logo: "MT", accent: "#6264a7" },
  { name: "Cisco", logo: "Ci", accent: "#1ba0d7" },
  { name: "Grafana", logo: "Gf", icon: devicon("grafana"), accent: "#f46800" },
  { name: "n8n", logo: "n8n", icon: devicon("n8n"), accent: "#ea4b71" },
  { name: "SSH", logo: "SSH", icon: devicon("ssh"), accent: "#15191d" },
  { name: "Raspberry Pi", logo: "RP", icon: devicon("raspberrypi"), accent: "#c51a4a" },
  { name: "Microcontrollers", logo: "MCU", accent: "#057584" },
  { name: "Zigbee", logo: "Zb", accent: "#eb0443" },
  { name: "LaTeX", logo: "TeX", icon: devicon("latex"), accent: "#008080" },
  { name: "SEO", logo: "SEO", accent: "#0699a8" },
  { name: "Adobe", logo: "Ad", accent: "#ff0000" },
];

export const projects: Project[] = [
  {
    slug: "ha-storage-platform",
    title: "HA Storage Platform",
    date: "Nov 2026 - Dec 2026",
    category: "Infrastructure · DevSecOps",
    summary:
      "A file platform that keeps 3 copies of every file and keeps serving them when a server dies, with every failure tested on each push.",
    details:
      "GlusterFS keeps every file on three nodes (replica 3, built with Ansible); a FastAPI and React app runs on Kubernetes (k3s) with PostgreSQL for metadata, behind Traefik, with NetworkPolicies, non-root read-only containers and secrets generated at deploy. Prometheus, Grafana and Loki show storage health and latency, with alerts routed through Alertmanager; a small Isolation Forest detector learns normal storage behaviour and explains which signal moved. Argo CD deploys the cluster from Git, Falco watches containers at runtime, Trivy and gitleaks gate every change, and restic backs up the volume and the database to S3-compatible storage. Measured by automated tests on a cloud runner: with a storage node stopped the file is still served in 0.06-0.12 s with the same checksum; the node-down alert fires in 36-48 s; a node slowed by 40 ms is flagged by the detector in about 45 s while the fixed 500 ms alert stays silent; 40 users for 2.5 minutes with a node killed mid-run gave 11,482 requests, 0.01 % failed, and the API scaled from 2 to 6 pods; a file deleted from all three copies is restored in 6 s; hand edits to the cluster are reverted by Argo CD in 2-4 s; a shell opened in a container is caught by Falco. The HTTPS entry point uses hybrid post-quantum key exchange (X25519MLKEM768, TLS 1.3) and falls back to classical curves for older clients; a CI test checks it on every push and a probe alerts if a config change removes it (alert in 44-61 s). Measured: the post-quantum ClientHello is 1,533 bytes instead of 299, costs about 0.13 ms of CPU per handshake and nothing visible over a 50 ms network, while a client that guesses the wrong key share pays a full extra round trip (103 ms instead of 53 ms).",
    role:
      "Designed and built it alone with free tools only, tested on GitHub Actions and GitHub Codespaces: the storage layer and its Ansible playbook, the app, the Kubernetes manifests, the observability stack with a custom GlusterFS exporter, the anomaly detector, backups and a restore drill, GitOps and runtime security, and the chaos and load tests. The tests found real bugs I fixed, such as a restarted node whose storage process silently never came back (a stale PID file), which left the volume on 2 copies while it looked healthy. Adding post-quantum TLS meant upgrading Kubernetes, and the tests then caught Falco being killed for memory and a library release that broke every API request the day it came out. It is a lab on one machine, not a multi-server production system.",
    tech: [
      "GlusterFS",
      "Ansible",
      "Kubernetes (k3s)",
      "Docker",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
      "Loki",
      "scikit-learn",
      "Argo CD",
      "Falco",
      "Trivy",
      "Post-quantum TLS (ML-KEM)",
      "GitHub Actions",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/ha-storage-platform", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/feed/update/urn:li:activity:7532449396991467521/", status: "available" },
    ],
    image: "assets/projects/ha-storage-platform/ha-storage-platform-hero.webp",
    video: "assets/projects/ha-storage-platform/ha-storage-platform-preview",
    diagram: "assets/projects/ha-storage-platform/ha-storage-platform-diagram.svg",
    lessons: [
      {
        title: "The node that looked healthy but wasn't",
        text: "After a node restart under load, its container and self-heal daemon were up but its storage process was not, so 2,000+ files could not heal and the volume was silently down to 2 copies. Cause: the process's PID file survived the restart, PIDs start again from small numbers in a new container, and the old PID matched another live process, so GlusterFS thought it was running. Fix: clear stale PID files at start and force-start a brick still offline after 25 s. I only caught it because the test waits for the heal backlog to reach zero, not just for the container to be up.",
      },
      {
        title: "A dashboard that said 3 of 3 with a node down",
        text: "When a peer disconnects, GlusterFS's status output leaves its brick out instead of marking it offline. My exporter only updated the bricks it saw, so the dead one kept its last value: online. Fix: take the brick list from the volume's configuration and mark every brick not reported online as down. A metric that is never updated is not fine, it is stale; the test now fails if the brick alert doesn't fire.",
      },
      {
        title: "Upgrading Kubernetes broke two things the same day",
        text: "Post-quantum TLS needed a newer Traefik, so I moved k3s from 1.31 to 1.36. The tests then showed Falco killed for memory one second after starting (its eBPF buffers now count against the pod: smaller buffers and a 1 Gi limit fixed it), and every API request failing with a 500 because an OpenTelemetry release published that afternoon broke FastAPI's telemetry (pinned to the previous version).",
      },
    ],
    icon: DatabaseZap,
    assetHint: "public/assets/projects/ha-storage-platform/",
  },
  {
    slug: "glusterfs-recovery",
    title: "GlusterFS Recovery Lab",
    date: "Nov 2026 - Dec 2026",
    category: "Infrastructure · Storage",
    summary:
      "A storage cluster I broke on purpose: disks pulled, a server powered off, its disk deleted. 293,650 checked reads later, not one returned wrong data.",
    details:
      "Four Debian servers and one client, all virtual machines, run a GlusterFS volume that keeps every file three times and was grown online from 1 x 3 to 2 x 3 bricks. Ansible installs everything; each brick sits on an LVM thin pool with XFS, on a virtual disk that can be unplugged while the server runs. During the expansion and the disk and power failures, a Python client kept reading and writing, checking every read with SHA-256, and the copies were then compared directly on the bricks, outside GlusterFS. Measured: a disk pulled from a running server cost an 11.5 s pause and no failed operation, and its brick moved to a spare server; a server powered off with its disk destroyed froze the client for 69.3 s, then the copy was rebuilt in 232 s with 2,465 of 2,465 files correct; lowering one timeout from 42 s to 10 s brought the same freeze down to 15.7 s; after an rm -rf and 25 corrupted files, a snapshot was restored in 10 s and all 2,000 files came back.",
    role:
      "Did it alone as a course project (Enterprise Server Administration): the lab, the Ansible roles, the load generator, the failure tests and a live dashboard. The tests also showed what the documentation does not: my own monitoring was slowing the repair down, admin commands failed silently when the cluster was busy, and after a snapshot restore the GlusterFS service could not start after a reboot. Each one is fixed and written up. It is a lab on one laptop, not a production system.",
    tech: ["GlusterFS", "Ansible", "Debian", "LVM", "XFS", "systemd", "VirtualBox", "Python", "PowerShell"],
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_for-my-enterprise-server-administration-course-activity-7539734683593510912-Vwf6", status: "available" }],
    featured: true,
    image: "assets/projects/glusterfs-recovery/glusterfs-recovery-hero.webp",
    video: "assets/projects/glusterfs-recovery/glusterfs-recovery-preview",
    diagram: "assets/projects/glusterfs-recovery/glusterfs-recovery-diagram.svg",
    lessons: [
      {
        title: "My own monitoring slowed the repair down",
        text: "Every GlusterFS admin command takes a cluster-wide lock. My recorder polled the cluster every 2 seconds, so the test's own commands collided with it and failed with \"Another transaction is in progress\". My scripts didn't check the answers and went on, leaving the cluster degraded. Fix: every critical command is retried while the lock is busy, and the test stops if it does not report success.",
      },
      {
        title: "The service that couldn't start after a reboot",
        text: "After a snapshot restore, the bricks live under /run, which is emptied at every boot, so after a reboot glusterd tried to remount the previous restore's bricks and refused to start. My check missed it at first because long paths wrapped onto two lines in the status output. Fix: a small script run by systemd before glusterd mounts every snapshot volume where glusterd expects it, deployed with Ansible and checked with another reboot.",
      },
      {
        title: "A 69-second freeze, explained",
        text: "A server that loses power sends no TCP reset, so clients wait for GlusterFS's 42 s ping timeout before moving on: the client froze for 69.3 s. With the timeout lowered to 10 s, the same power cut cost 15.7 s and 0 failed operations out of 20,987.",
      },
    ],
    icon: HardDrive,
    assetHint: "public/assets/projects/glusterfs-recovery/",
  },
  {
    slug: "fibertwin-ops",
    title: "FiberTwin-Ops",
    date: "Oct 2026 - Nov 2026",
    category: "Networking · NetDevOps",
    summary:
      "A network operations twin that spots a dying fibre before customers lose a single packet, then fixes it through a pull request a human approves.",
    details:
      "An FTTx-inspired operator network running on one laptop: real FRR routers (OSPF, BFD, BGP) in containerlab, a GPON access tree, and optical power and OSNR modelled with course formulas and applied to the real links. The whole network lives in one YAML source of truth rendered by Nornir and Jinja2; every change is a pull request that CI tests on a temporary twin, and a pull-based deployer applies merged changes without dropping a session and repairs drift. Prometheus and Grafana watch every link. When a fibre's margin trends toward the FEC cliff, an n8n playbook calls a Python analysis API that blames the shared fibre (SRLG), checks with a what-if that the rest of the ring can carry the traffic, and opens the drain pull request for a human to approve. Measured on the same fault run twice: 1,567 packets lost without it, 0 with it, the fibre drained almost three minutes before the cliff. The same pipeline handles clean cuts (BFD reroute in 0.8 s, then a work order), failing customer drops (a work order two minutes before the line went dark), attacks (Suricata and Sigma rules, the attacker blocked 65 s after the merge) and bad changes (15 of 15 caught in CI), with NetBox kept in sync and a React portal that replays every incident.",
    role:
      "Designed and built it alone, on a 7.4 GB laptop with free tools only: the source of truth and config generator, the optical models, the CI twin and the GitOps deployer, the monitoring stack, the analysis API and n8n playbooks, the security pipeline, the NetBox sync and the portal, covered by 115 unit tests and 14 live tests. Every number above was measured on the running lab.",
    tech: [
      "Python",
      "FRRouting",
      "containerlab",
      "Docker",
      "Nornir",
      "Jinja2",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "n8n",
      "FastAPI",
      "Suricata",
      "NetBox",
      "React",
    ],
    links: [
      { label: "Live", href: "https://azyzex.github.io/FiberTwin-Ops/", status: "available" },
      { label: "GitHub", href: "https://github.com/azyzex/FiberTwin-Ops", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_networking-netdevops-telecom-ugcPost-7526315493226479616-3uJM/", status: "available" },
    ],
    image: "assets/projects/fibertwin-ops/fibertwin-ops-hero.webp",
    video: "assets/projects/fibertwin-ops/fibertwin-ops-preview",
    diagram: "assets/projects/fibertwin-ops/fibertwin-ops-diagram.svg",
    icon: Network,
    assetHint: "public/assets/projects/fibertwin-ops/",
  },
  {
    slug: "tunisia-data",
    title: "Tunisia Data",
    date: "Oct 2026",
    category: "AI tooling · MCP connector",
    summary:
      "A free MCP connector that lets Claude answer with Tunisia's official statistics and open data — with the source and the year every time.",
    details:
      "Ask Claude about population, prices, jobs or health in any of the 24 governorates, and it answers with the figures published by the Institut National de la Statistique (~7,000 indicators, 78 datasets including the 2014 census and population projections) and the ~2,900 datasets on data.gov.tn. Eleven read-only tools search indicators in French or English, return time series with gaps kept as gaps, rank governorates, build governorate profiles with per-capita ratios, and preview open-data files. Regions resolve from French, English or Arabic names. Every answer carries its period and source, old data and projections are flagged, and known errors in the official metadata are corrected and labelled. It runs on Cloudflare Workers' free tier, read-only, with no account needed, and its landing page shows a live map of doctors per inhabitant by governorate.",
    role:
      "Designed and built it alone: reverse-engineered the undocumented INS XML API from its web client, crawled all 7,034 indicators to index which ones actually publish data and at which level, kept every request under the free plan's 10 ms CPU budget with a single-pass XML scanner (53 ms to 9 ms), added KV caching with a stale fallback for an unreliable upstream, and shipped it with 62 tests, an end-to-end MCP smoke test, CI and a weekly data refresh.",
    tech: ["TypeScript", "Model Context Protocol", "Cloudflare Workers", "Cloudflare KV", "Vitest", "GitHub Actions"],
    links: [
      { label: "Live", href: "https://tunisia-data-mcp.azizguenni0.workers.dev", status: "available" },
      { label: "GitHub", href: "https://github.com/azyzex/tunisia-data-mcp", status: "available" },
      { label: "LinkedIn", href: "https://lnkd.in/p/eKbiGctF", status: "available" },
    ],
    image: "assets/projects/tunisia-data/tunisia-data-hero.webp",
    video: "assets/projects/tunisia-data/tunisia-data-preview",
    icon: ChartColumn,
    assetHint: "public/assets/projects/tunisia-data/",
  },
  {
    slug: "rehearsal",
    title: "Rehearsal",
    date: "Aug 2026 - Sep 2026",
    category: "Developer tooling · VS Code extension",
    summary:
      "A VS Code extension that runs a database migration against your real data inside a transaction that is rolled back, then tells you what it would have done — as counts, not guesses.",
    details:
      "Migration tools tell you which statements will run; none of them tell you what those statements will do to the data that is in the table right now. Rehearsal does. Open a .sql file and every statement becomes a verdict with a number behind it: 40,072 rows lose a value, 12 rows have no email and will stop a NOT NULL halfway, this index build blocks writes for about a second. It works across Postgres, MySQL, MongoDB and SQLite, and the differences between them are enforced in code — MySQL commits schema changes silently, so the adapter refuses to run them and counts instead; MongoDB needs a replica set to roll anything back, so it refuses to preview without one. Around that sits a schema explorer you can edit, safer rewrites offered as quick fixes, down migrations that are actually run and checked, a rescue file of any rows a change would destroy, and a CLI that fails a pull request on a destructive migration.",
    role:
      "Designed and built it alone: the four database adapters, the statement classifier and analysis engine, the webview panels and schema explorer, the CLI and GitHub Action, and a test suite of 1,235 tests that runs against real Postgres, MySQL, MongoDB and SQLite instances rather than mocks.",
    tech: [
      "TypeScript",
      "VS Code API",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Node.js",
      "Playwright",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/Rehearsal", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_vscode-postgresql-databases-ugcPost-7510322297979944960-W8Iv", status: "available" },
    ],
    image: "assets/projects/rehearsal/rehearsal-hero.webp",
    video: "assets/projects/rehearsal/rehearsal-preview",
    icon: DatabaseZap,
    assetHint: "public/assets/projects/rehearsal/",
  },
  {
    slug: "faultix",
    title: "Faultix",
    date: "Aug 2026",
    category: "Developer tooling · VS Code extension",
    summary:
      "A local-first VS Code extension that remembers every failure in a project and what fixed it — and lets your coding agent ask.",
    details:
      "When a build, test or script fails, Faultix strips the terminal noise, redacts secrets, works out the root cause, pulls in the code around it and writes a brief you can hand straight to an agent. It also records the runs that succeed, so it can tell you that this failure has happened three times, that you fixed it last time by editing one file, and that a test passed and failed at the same commit — flaky, not broken. An agent starts every session cold, so Faultix exposes that history over the Model Context Protocol and the agent asks. Root-cause extraction is verified against 18 toolchains, from TypeScript and pytest to Rust, Go and MSBuild. Everything runs locally: no network calls, no telemetry.",
    role:
      "Designed and built it alone: the capture pipeline (sanitize, redact, classify, extract, rank, fingerprint), the run ledger and fix correlation, flaky detection, the read-only MCP server and the VS Code integration.",
    tech: ["TypeScript", "VS Code API", "Model Context Protocol", "Node.js", "GitHub Actions"],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/faultix", status: "available" },
    ],
    image: "assets/projects/faultix/faultix-hero.webp",
    video: "assets/projects/faultix/faultix-preview",
    icon: Zap,
    assetHint: "public/assets/projects/faultix/",
  },
  {
    slug: "earshot",
    contributors: [people.amine],
    title: "Earshot",
    date: "Jul 2026 - Aug 2026",
    category: "Developer tooling · cross-platform",
    summary:
      "A cross-platform alerting system that tells you when your AI coding assistant needs you — across the terminal, the browser, and your phone.",
    details:
      "Earshot solves a small problem that costs real time: you hand a long task to an AI assistant, switch away, and lose ten minutes because nothing told you it finished, stopped to ask a question, or ran out of quota. It covers three surfaces from one system — the Claude Code terminal, the browser, and your phone — sharing one configuration, one mute, one set of quiet hours, and one log. The browser extension holds four narrow permissions and one host permission, and CI fails the build if broad host access ever appears, so the boundary cannot erode quietly. The local bridge uses native messaging rather than a local server, so no port is opened and nothing is left listening.",
    role:
      "Designed and built the whole system: Claude Code lifecycle hooks, a Tauri desktop app in Rust, a Chrome extension, a Python native-messaging bridge, the sound-generation pipeline, and 9 CI jobs running 319 tests across Ubuntu, Windows, and macOS on every push. Contributor: Mohamed Amine Guitouni.",
    tech: [
      "Rust",
      "Tauri",
      "PowerShell",
      "Bash",
      "JavaScript",
      "Python",
      "Chrome Extension",
      "GitHub Actions",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/ClaudeCodeSounds", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_i-have-upgraded-claudesounds-version-071-activity-7492746352804704256-EK8C", status: "available" },
    ],
    image: "assets/projects/earshot/earshot-hero.webp",
    video: "assets/projects/earshot/earshot-preview",
    icon: BellRing,
    assetHint: "public/assets/projects/earshot/",
  },
  {
    slug: "the-roof",
    contributors: [people.bedis],
    title: "The Roof",
    date: "Jun 2026 - Aug 2026",
    category: "Real-time multiplayer game",
    summary:
      "A guess-the-image party game for a table of two to six players, in the format of The Floor — every player gets their own clock and answers out loud while the host judges.",
    details:
      "The Roof runs four synchronised screens that are deliberately unequal: the host's control screen sees the answer and every control, the board sits face-up on the table showing the image and all clocks but never the answer, each player's phone is a status screen with no buttons at all, and a read-only view can be cast to a TV. Because a player's phone is not a buzzer, a player dropping off doesn't stop the game — while the host or the board disconnecting does. Rooms are joined with a four-letter code or a QR.",
    role:
      "Built the real-time architecture end to end: the Socket.IO event contract between server and client, the four role-based screens, per-player clocks, room lifecycle, and reconnection behaviour.",
    tech: ["React", "React Router", "Socket.IO", "Express", "Node.js", "QR join"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_webdevelopment-nodejs-react-activity-7493001749671190528-qLE2", status: "available" },
    ],
    codeNote: "The code is not public; the LinkedIn post shows the game running.",
    featured: true,
    image: "assets/projects/the-roof/the-roof-hero.webp",
    video: "assets/projects/the-roof/the-roof-preview",
    icon: Gamepad2,
    assetHint: "public/assets/projects/the-roof/",
  },
  {
    slug: "printedfeeling",
    title: "Printed Feeling",
    date: "2026 - Present",
    category: "Full-stack web · live product",
    summary:
      "A live, trilingual photo-printing platform where customers order prints and MDF frames; each order flows straight into Google Drive and a pre-filled WhatsApp hand-off. Deployed on Cloudflare Workers at printedfeeling.com.",
    details:
      "Printed Feeling is a production website for a Tunisian photo-printing business. Customers share a cloud link or upload photos directly, choose sizes and quantities with live tiered pricing, and submit; every order is saved into a per-order Google Drive folder and handed off to the business over WhatsApp. It runs as a single server-rendered Cloudflare Worker with anti-abuse protection and full English / French / Arabic (RTL) support.",
    role:
      "Designed, built, and deployed the full product end-to-end: the SSR frontend, the Google Drive upload pipeline, a tiered pricing engine, trilingual i18n, security hardening, and the Cloudflare deployment with custom domains and CI.",
    tech: [
      "TanStack Start",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Tailwind CSS",
      "Google Drive API",
      "Turnstile",
      "i18n (EN/FR/AR)",
    ],
    links: [
      { label: "Live", href: "https://printedfeeling.com", status: "available" },
      { label: "Instagram", href: "https://www.instagram.com/printed_feeling1/", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_printed-feeling-is-live-printedfeelingcom-activity-7473910622917705728-d-7a", status: "available" },
    ],
    featured: true,
    image: "assets/projects/printedfeeling/printedfeeling-hero.webp",
    video: "assets/projects/printedfeeling/printedfeeling-preview",
    icon: Printer,
    assetHint: "public/assets/projects/printedfeeling/",
  },
  {
    slug: "promptprotect",
    title: "PromptProtect",
    date: "Mar 2026 - May 2026",
    category: "AI security / browser extension",
    summary:
      "A Chrome extension that stops you from pasting an API key, a private key or personal data into ChatGPT, Claude or Gemini, and offers a redacted version instead.",
    details:
      "PromptProtect watches the message box on ChatGPT, Claude and Gemini. It checks text as you paste it and again on send, and scans common text attachments: API keys (OpenAI-style, AWS, GitHub tokens), JWTs and PEM private keys, secret assignments, bearer tokens and database connection strings, emails, phone numbers, and your own regex rules. When something is flagged, a review step highlights each match and offers three fixes: a safe rewrite (the key becomes <OPENAI_API_KEY>), a mask or a full redaction, or Ignore Once & Send. Detection is 100% local, the extension only runs on an allowlist of sites, and its logs keep counts and rule names, never the sensitive text.",
    role:
      "Designed and built it alone: the detection engine and redaction helpers, composer detection for each chat site, paste and attachment scanning, the review modal, the popup with per-site profiles, allowlists, rule packs and a prompt test lab, the side panel, and the landing page.",
    tech: ["TypeScript", "Chrome Extension", "Local Detection", "AI Safety"],
    links: [
      { label: "Live", href: "https://azyzex.github.io/PromptProtect/", status: "available" },
      { label: "GitHub", href: "https://github.com/azyzex/PromptProtect", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_security-appsec-llm-share-7457141997162778624-_tu7/", status: "available" },
    ],
    image: "assets/projects/promptprotect/promptprotect-hero.webp",
    video: "assets/projects/promptprotect/promptprotect-preview",
    icon: ShieldCheck,
    assetHint: "public/assets/projects/promptprotect/",
  },
  {
    slug: "qnow",
    contributors: [people.moussa],
    title: "Qnow Queue Management System",
    date: "Feb 2025 - Jun 2025",
    category: "Full-stack / mobile / real-time",
    summary:
      "A real-time queue management platform with mobile apps, an admin dashboard, backend APIs, and hardware console integration.",
    details:
      "Qnow helps users and agencies manage waiting lines through remote booking, queue tracking, service management, authentication, maps, multilingual support, themes, and real-time synchronization. It is a private, internal product built for Digika.Tn, so the source code and live app are not publicly available.",
    role:
      "Worked across web, mobile, backend, real-time communication, authentication, and integration logic during the Digika.Tn internship and graduation project.",
    tech: [
      "React Native",
      "Expo",
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Firebase Auth",
      "Socket.IO",
      "ESP32",
    ],
    links: [
      { label: "Digika.Tn", href: "https://www.digika.tn", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_im-pleased-to-share-that-i-had-the-opportunity-activity-7428157409791098880-hgM0", status: "available" },
    ],
    image: "assets/projects/qnow/qnow-hero.webp",
    video: "assets/projects/qnow/qnow-preview",
    icon: MonitorSmartphone,
    assetHint: "public/assets/projects/qnow/",
  },
  {
    slug: "tuniai",
    title: "TunIA",
    date: "Aug 2025 - Jun 2026",
    category: "AI / full-stack web app",
    summary:
      "A Darija-first AI chat and document assistant designed to make AI feel more local and accessible for Tunisian users.",
    details:
      "TunIA supports AI chat, file and image uploads, contextual answers, quiz generation, exports, markdown and math rendering, and responsive desktop/mobile UI.",
    role:
      "Built the whole app: the React frontend, Cloudflare Pages Functions for chat, auth and conversations, self-hosted JWT auth, the Neon Postgres schema, Gemini prompting with multi-key fallback, the interactive quiz engine, and Arabic-safe exports.",
    tech: [
      "React",
      "Vite",
      "Bootstrap",
      "Cloudflare Pages Functions",
      "Neon Postgres",
      "Gemini API",
      "Node.js",
      "KaTeX",
    ],
    links: [
      { label: "Live", href: "https://tunia.pages.dev", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_newproject-ugcPost-7423397660776296448-Swzx/", status: "available" },
    ],
    featured: true,
    image: "assets/projects/tuniai/tuniai-hero.webp",
    video: "assets/projects/tuniai/tuniai-preview",
    icon: Bot,
    assetHint: "public/assets/projects/tuniai/",
  },
  {
    slug: "megatel",
    title: "Mobile Application for MegaTel",
    date: "Sep 2023 - May 2024",
    category: "Mobile / survey app",
    summary:
      "A cross-platform mobile app for call center customer satisfaction surveys, campaign management, multilingual support, and secure login.",
    details:
      "The app gave MegaTel customer service workflows a structured mobile interface for authentication, questionnaire management, campaign workflows, and survey data handling.",
    role:
      "Contributed as a mobile developer and team member, working on app development, UI implementation, authentication flow, and agile collaboration.",
    tech: ["Flutter", "Dart", "Firebase", "OAuth", "JWT", "Jira", "GitHub"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_im-happy-to-share-this-mobile-application-activity-7242179650620141569-Esvz", status: "available" },
    ],
    image: "assets/projects/megatel/megatel-hero.webp",
    video: "assets/projects/megatel/megatel-preview",
    icon: Smartphone,
    assetHint: "public/assets/projects/megatel/",
  },
  {
    slug: "ttvc",
    title: "TTVC - Text To Voice Chat",
    date: "Oct 2024 - Aug 2026",
    category: "Accessibility / desktop app",
    summary:
      "A Windows app that speaks what you type into Discord, Teams or any voice chat, through a virtual microphone — with a natural neural voice that runs entirely offline.",
    details:
      "Built for a friend whose microphone broke. Version 2 is a full rebuild: speech is generated locally by the Piper neural TTS engine (no account, no API key, no network), sent out through a bundled VB-CABLE virtual microphone, and can be mixed with your real microphone so voice apps only ever need one input. A global shortcut brings it up from inside a game, more voices in many languages download from Settings, and if the neural engine cannot start it falls back to the Windows voice and says why.",
    role:
      "Designed and built it alone: the CustomTkinter UI, the Piper and SAPI speech engines, audio routing and microphone passthrough over PortAudio, the global hotkey, unit and UI tests, and a one-click Inno Setup installer that sets up the virtual cable.",
    tech: ["Python", "CustomTkinter", "Piper TTS", "ONNX Runtime", "VB-CABLE", "PortAudio", "Inno Setup"],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/TTVC", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_accessibility-opensource-python-activity-7493075999623098370-eUUu", status: "available" },
    ],
    image: "assets/projects/ttvc/ttvc-hero.webp",
    video: "assets/projects/ttvc/ttvc-preview",
    icon: Mic2,
    assetHint: "public/assets/projects/ttvc/",
  },
  {
    slug: "secure-file-transfer",
    title: "Secure Web Interface for File Transfer",
    date: "Aug 2024",
    category: "Security / web app",
    summary:
      "A Flask-based web interface for uploading and transferring files through SFTP with SSH authentication.",
    details:
      "Built during the Sagemcom internship to improve secure file transfer workflows with validation, local server management, and frontend-backend integration.",
    role:
      "Developed the interface, validation, local server setup, Flask backend, Bootstrap frontend, and secure SFTP transfer logic.",
    tech: ["Python", "Flask", "Bootstrap", "SFTP", "SSH", "HTML", "CSS"],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/SFTP-Website", status: "available" },
      { label: "Udemy Course", href: "https://www.udemy.com/course/sftp-server-setup-and-web-based-file-transfers/", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_sftp-server-setup-and-web-based-file-transfers-activity-7339786396775116800-Anyv", status: "available" },
    ],
    image: "assets/projects/secure-file-transfer/secure-file-transfer-hero.webp",
    video: "assets/projects/secure-file-transfer/secure-file-transfer-preview",
    icon: FileText,
    assetHint: "public/assets/projects/secure-file-transfer/",
  },
  {
    slug: "rfid-smart-lock",
    title: "RFID Smart Lock System",
    date: "Nov 2024 - Dec 2024",
    category: "IoT / access control",
    summary:
      "An RFID access-control system with web-based admin management, access logs, and hardware integration.",
    details:
      "The system combines RFID card reading, microcontrollers, access feedback, logs, user management, and remote administration through a web dashboard.",
    role:
      "Designed and developed the hardware/software integration, RFID authentication logic, dashboard behavior, logs, and admin features.",
    tech: [
      "ESP32",
      "ESP8266",
      "RFID RC522",
      "React",
      "Tailwind CSS",
      "Django",
      "JavaScript",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/RFID_Smart_Lock", status: "available" },
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_rfid-smart-lock-system-presentation-activity-7274871227628896256-7y19", status: "available" },
    ],
    image: "assets/projects/rfid-smart-lock/rfid-smart-lock-hero.webp",
    video: "assets/projects/rfid-smart-lock/rfid-smart-lock-preview",
    icon: RadioTower,
    assetHint: "public/assets/projects/rfid-smart-lock/",
  },
  {
    slug: "ai-gatekeeper",
    title: "AI Gatekeeper",
    date: "Nov 2024 - Dec 2024",
    category: "AI / computer vision",
    summary:
      "An AI-assisted access-control and monitoring system using real-time face detection or recognition.",
    details:
      "AI Gatekeeper uses a Raspberry Pi and camera setup to detect or recognize faces, provide feedback, and track access events for edge AI scenarios.",
    role:
      "Developed the computer vision workflow, detection/recognition logic, feedback behavior, and access tracking.",
    tech: ["Python", "OpenCV", "NumPy", "Raspberry Pi 4", "Camera"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_rapport-activity-7276644683580116992-qv3X", status: "available" },
    ],
    image: "assets/projects/ai-gatekeeper/ai-gatekeeper-hero.webp",
    video: "assets/projects/ai-gatekeeper/ai-gatekeeper-preview",
    icon: Bot,
    assetHint: "public/assets/projects/ai-gatekeeper/",
  },
  {
    slug: "peakphysique",
    title: "PeakPhysique",
    date: "Sep 2024",
    category: "Android / health calculator",
    summary:
      "An Android health calculator app for BMI, BMR, ideal weight, and related health metrics.",
    details:
      "PeakPhysique includes input handling, validation, calculation logic, and a clean Android interface built with native Android tools.",
    role:
      "Developed the mobile app, UI screens, input handling, health calculations, and Android layout implementation.",
    tech: ["Java", "Android Studio", "XML", "Android UI"],
    links: [
      { label: "GitHub", href: "https://github.com/azyzex/Peak_physique", status: "available" },
    ],
    image: "assets/projects/peakphysique/peakphysique-hero.webp",
    video: "assets/projects/peakphysique/peakphysique-preview",
    icon: HeartPulse,
    assetHint: "public/assets/projects/peakphysique/",
  },
  {
    slug: "lora-monitoring",
    title: "IoT Temperature & Humidity Monitoring with LoRa",
    date: "Nov 2024 - Dec 2024",
    category: "IoT / environmental monitoring",
    summary:
      "A low-power IoT system for long-range temperature and humidity monitoring through LoRa communication.",
    details:
      "The project measures temperature and humidity with sensors, sends readings over long range, and targets smart agriculture, environmental monitoring, and remote industrial use cases.",
    role:
      "Built the sensor integration, measurement logic, LoRa communication workflow, and embedded monitoring behavior.",
    tech: ["Arduino", "DHT11", "LoRa", "Embedded C/C++", "Sensors"],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_lora-project-presentation-activity-7276640723691573248-AKYk", status: "available" },
    ],
    image: "assets/projects/lora-monitoring/lora-monitoring-hero.webp",
    video: "assets/projects/lora-monitoring/lora-monitoring-preview",
    icon: RadioTower,
    assetHint: "public/assets/projects/lora-monitoring/",
  },
];

// Newest first. Linked to the LinkedIn post where one could be found; the
// older ones point at the activity page.
export const footnotes: Footnote[] = [
  {
    id: "gdg-techfest",
    title: "GDG Monastir TechFest 2026 website",
    context: "Google Developer Group Monastir · team project",
    date: "Apr 2026",
    note: "The website for GDG Monastir's TechFest 2026: landing page, event programme, about and partners, as a React single-page app backed by Firebase. I worked on page structure, styling, routing and the Firebase wiring. Built for the club, so there is no public repository.",
    tech: ["React", "TypeScript", "Vite", "Firebase"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_gdg-website-of-techfest-2026-ugcPost-7494722371380244480-JV_Q", status: "available" },
    image: "assets/projects/gdg-techfest/gdg-techfest-hero.webp",
  },
  {
    id: "wdm-qos",
    contributors: [people.salsabil],
    title: "Priority rules for a full optical network",
    context: "Optical Networks and QoS course · with Salsabil Haj Rejeb",
    date: "Dec 2026",
    note: "A Python simulation of NSFNET (14 cities, 16 wavelengths per fiber) that compares three ways of deciding who is refused when the network is full. At 120 Erlangs with no rules, every class lost about 19.5% of its requests. Pre-emption brought high priority to 0% while low priority lost 40.1%; wavelength converters in three nodes brought it to 8.6% without cutting anyone. The simulator was first checked against the Erlang B formula.",
    tech: ["Python", "NetworkX", "WDM / RWA", "QoS", "Erlang B"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_for-our-optical-networks-and-qos-course-activity-7539757804232835074-poh2", status: "available" },
  },
  {
    id: "swarm-failover",
    title: "Pulling the plug on a Swarm cluster",
    context: "Personal lab",
    date: "Nov 2026",
    note: "A 3-node Docker Swarm behind two Nginx load balancers sharing a Keepalived floating IP, built with Ansible. I cut the power to the main node under 100 req/s of k6 load: the first run lost 31.6% of requests while the cluster still reported 6/6 healthy replicas. After two fixes, service came back in 5.8 s with 99.6% of requests served.",
    tech: ["Docker Swarm", "Nginx", "Keepalived", "Ansible", "k6"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7529895008859193344/", status: "available" },
  },
  {
    id: "robot-wear",
    contributors: [people.salsabil],
    title: "Catching robot wear before it breaks",
    context: "Advanced AI Concepts course · with Salsabil Haj Rejeb",
    date: "Nov 2026",
    note: "Real UR3 robot-arm data combined with NASA bearing run-to-failure curves into 12 simulated robots, each going from new to broken. The best model warned about 110 cycles before a repair was needed on robots it had never seen.",
    tech: ["Python", "Machine learning", "Predictive maintenance"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7532453762251173888/", status: "available" },
  },
  {
    id: "sanad",
    contributors: [people.anis, people.bedis, people.ahmed],
    title: "SANAD",
    context: "Hack4Justice · 24-hour hackathon · 2nd place",
    date: "2026",
    note: "A prototype that keeps a small business's side of a deal in order from the day it's signed, so if a client stops paying, the evidence file is already complete. Built in 24 hours with Anis Dakhlaoui, Bedis Bensaid and Ahmed S.",
    tech: ["Hackathon prototype", "Legal tech"],
    link: { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-aziz-guenni/recent-activity/all/", status: "available" },
  },
  {
    id: "pitchup",
    title: "PitchUp",
    context: "Web platform · never launched",
    date: "Jul 2025",
    note: "A French-language site for a public-speaking and pitch-coaching programme: programme, coaching, partners and news sections, per-event pages on dynamic routes, and a contact form that sends real email through an Express and Nodemailer API route. The programme never launched, so there is no live version.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "Nodemailer"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_a-project-that-never-made-it-to-launch-pitchup-share-7494718735862304768-MrZe", status: "available" },
    image: "assets/projects/pitchup/pitchup-hero.webp",
  },
  {
    id: "swarm-orchestration",
    title: "Docker Swarm orchestration",
    context: "Master's mini-project",
    date: "2025 - 2026",
    note: "A Swarm cluster with an overlay network running a multi-service app scaled to 5 replicas, with configuration moved into Docker Secrets.",
    tech: ["Docker Swarm", "Overlay networks", "Docker Secrets"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_docker-swarm-activity-7495116020114735104-hTiq", status: "available" },
  },
  {
    id: "pentesting",
    title: "Basic pentesting",
    context: "Master's mini-project · TryHackMe CTF",
    date: "2025 - 2026",
    note: "Recon and enumeration from the attacker's side: Nmap scans, shared files and Gobuster for hidden paths, until the clues added up to valid credentials.",
    tech: ["Nmap", "Gobuster", "Enumeration"],
    link: { label: "Report on LinkedIn", href: "https://www.linkedin.com/in/mohamed-aziz-guenni/recent-activity/documents/", status: "available" },
  },
  {
    id: "diffserv-qos",
    title: "DiffServ QoS under congestion",
    context: "Master's mini-project",
    date: "2025 - 2026",
    note: "A small virtual network where voice and video were marked with DSCP and prioritised over bulk data, then measured under deliberate congestion.",
    tech: ["DiffServ", "DSCP", "iperf3", "tc", "tcpdump"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_implementation-and-evaluation-of-diffserv-activity-7495114856459833344-BUrL", status: "available" },
  },
  {
    id: "ldap-file-server",
    contributors: [people.salsabil],
    title: "Centralised file server with LDAP",
    context: "Master's mini-project · with Salsabil Haj Rejeb",
    date: "2025 - 2026",
    note: "LDAP, Samba and DNS working together for central user management and shared files, plus HTTPS web access, automated backups and monitoring.",
    tech: ["LDAP", "Samba", "DNS", "HTTPS"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_implementation-of-a-centralized-and-secure-activity-7495114278002368513-oai5", status: "available" },
  },
  {
    id: "iis-https",
    title: "Securing an IIS web server",
    context: "Master's mini-project",
    date: "2025 - 2026",
    note: "A demo site deployed on Windows Server with IIS, then moved to HTTPS with a self-signed certificate. Simple, but it made the case for real certificate authorities very clearly.",
    tech: ["Windows Server", "IIS", "TLS"],
    link: { label: "LinkedIn post", href: "https://www.linkedin.com/posts/mohamed-aziz-guenni_secure-deployment-of-an-iis-web-server-activity-7495113305993322497-Mi5k", status: "available" },
  },
];


export const experience: TimelineItem[] = [
  {
    title: "Internship Trainee",
    organization: "Digika.Tn",
    date: "Jan 2025 - Jun 2025",
    location: "Hybrid",
    summary:
      "Worked on Qnow, a real-time queue management system involving web, mobile, backend, database, authentication, real-time communication, and hardware integration.",
    points: [
      "Built and contributed across mobile apps, web dashboard, backend services, database, and hardware console.",
      "Worked with authentication, REST APIs, Socket.IO, MongoDB Atlas, Firebase Auth, and Google Maps API.",
      "Collaborated with Agile/Scrum tooling including Jira, GitHub, and Slack.",
    ],
    icon: BriefcaseBusiness,
  },
  {
    title: "Digital Media Coordinator",
    organization: "Elite Council Entourage",
    date: "Sep 2023 - Dec 2024",
    location: "Mahdia, Tunisia",
    summary:
      "Coordinated digital media and online presence for a student/community organization.",
    points: [
      "Supported visual and digital communication.",
      "Helped promote online courses and organization activities.",
      "Built teamwork, communication, content, and digital organization experience.",
    ],
    icon: MessageSquareQuote,
  },
  {
    title: "Internship Trainee",
    organization: "Sagemcom",
    date: "Aug 2024",
    location: "Ben Arous, Tunisia",
    summary:
      "Developed a secure web interface for file transfers using Flask, Bootstrap, SFTP, and SSH authentication.",
    points: [
      "Implemented file upload, validation, and secure SFTP transfer workflows.",
      "Managed local server configuration and frontend-backend integration.",
      "Improved security compared with standard FTP transfer flows.",
    ],
    icon: BriefcaseBusiness,
  },
];

export const education: TimelineItem[] = [
  {
    title: "Professional Master's in Network Expertise – Network & Information Systems Security",
    organization: "Higher Institute of Computer Science of Mahdia (ISIMa)",
    date: "Sep 2025 - Present",
    summary:
      "Networks, network and information systems security, server administration and cloud infrastructure.",
    points: [],
    icon: GraduationCap,
  },
  {
    title: "Bachelor's Degree in Computer Engineering",
    organization: "Higher Institute of Computer Science of Mahdia",
    date: "Sep 2022 - Jun 2025",
    summary:
      "Specialized in Embedded Systems and Internet of Things, with a final-year project defended with high honours (17/20).",
    points: [
      "Activities included Digital Media Coordinator of ISIMa's Elite Council Entourage Club.",
      "Built practical projects across mobile, web, AI, IoT, and embedded systems.",
    ],
    icon: GraduationCap,
  },
  {
    title: "Baccalaureate in Computer Science",
    organization: "Grombalia High School",
    date: "Sep 2021 - Jun 2022",
    summary:
      "Baccalaureate in Computer Science, with honours (mention Assez Bien).",
    points: [],
    icon: BookOpen,
  },
];

export const certificates: Certificate[] = [
  {
    title: "Adaptive Leadership",
    issuer: "Acumen Academy",
    date: "Aug 2026",
    file: "assets/certificates/acumen-adaptive-leadership.webp",
    status: "verified",
  },
  {
    title: "AEO Fundamentals",
    issuer: "HubSpot Academy",
    date: "Aug 2026 - valid to Sep 2028",
    file: "assets/certificates/aeo-certificate.webp",
    status: "verified",
  },
  {
    title: "On-Page SEO and AI Search Essentials",
    issuer: "Semrush Academy",
    date: "Aug 2026",
    file: "assets/certificates/seo-certificate.webp",
    status: "verified",
  },
  {
    // One card for all 20 Anthropic Academy courses (Claude Code, MCP, the
    // API, agent skills, AI Fluency…); the PDF holds every certificate.
    title: "20 Anthropic Academy courses",
    issuer: "Anthropic",
    date: "Jul 2026",
    file: "assets/certificates/anthropic-academy-certificates.pdf",
    image: "assets/certificates/anthropic-academy-certificates.webp",
    status: "verified",
  },
  {
    title: "EF SET English Certificate",
    issuer: "EF SET",
    date: "Jun 2024 - 73/100, C2 Proficient",
    file: "assets/certificates/ef-set-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Programming Online Diploma",
    issuer: "Alison",
    date: "Certificate",
    file: "assets/certificates/alison-python-programming-online-diploma-certificate.webp",
    status: "verified",
  },
  {
    title: "Overview of AI",
    issuer: "Huawei ICT Academy",
    date: "Jun 2025",
    file: "assets/certificates/huawei-ict-certificate-of-completion-overview-of-ai.webp",
    status: "verified",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    date: "Feb 2025",
    file: "assets/certificates/cisco-introduction-to-modern-ai.webp",
    status: "verified",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "Jan 2025",
    file: "assets/certificates/i2c-cisco-introduction-to-cybersecurity-certificate.webp",
    status: "verified",
  },
  {
    title: "Generative AI Fundamentals",
    issuer: "Databricks",
    date: "Feb 2025 - valid to Feb 2027",
    file: "assets/certificates/databricks-generative-ai-certificate.webp",
    status: "verified",
  },
  {
    title: "Digital Skills: Artificial Intelligence",
    issuer: "FutureLearn",
    date: "Jan 2025",
    file: "assets/certificates/futurelearn-digital-skills-artificial-intelligence-certificate.webp",
    status: "verified",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "Sep 2024",
    file: "assets/certificates/google-cloud-introduction-to-generative-ai.webp",
    status: "verified",
  },
  {
    title: "Introduction to Machine Learning for Earth Observation",
    issuer: "EO College",
    date: "Feb 2025",
    file: "assets/certificates/eo-college-machine-learning-for-earth-observation-certificate.webp",
    status: "verified",
  },
  {
    title: "Information Security",
    issuer: "OpenLearn",
    date: "Jan 2025",
    file: "assets/certificates/openlearn-information-security-certificate.webp",
    status: "verified",
  },
  {
    title: "Accelerating Deep Learning with GPUs",
    issuer: "IBM",
    date: "Jan 2025",
    file: "assets/certificates/ibm-accelerating-deep-learning-with-gpus-certificate.webp",
    status: "verified",
  },
  {
    title: "Career Essentials in GitHub Professional Certificate",
    issuer: "LinkedIn Learning",
    date: "Feb 2025",
    file: "assets/certificates/linkedin-learning-career-essentials-in-github-certificate.webp",
    status: "verified",
  },
  {
    title: "Figma",
    issuer: "LottieFiles",
    date: "Apr 2025",
    file: "assets/certificates/lottiefiles-figma-certificate.webp",
    status: "verified",
  },
  {
    title: "Backend Engineering with Node.js",
    issuer: "Manara",
    date: "Jun 2025",
    file: "assets/certificates/manara-backend-engineering-with-nodejs.webp",
    status: "verified",
  },
  {
    title: "Flutter Test Participation",
    issuer: "SkillValue by Pentalog",
    date: "Certificate",
    file: "assets/certificates/pentalog-flutter-test-participation-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Test Participation",
    issuer: "SkillValue by Pentalog",
    date: "Certificate",
    file: "assets/certificates/pentalog-python-test-participation-certificate.webp",
    status: "verified",
  },
  {
    title: "Big Data Hadoop Course",
    issuer: "Udemy",
    date: "Nov 2024",
    file: "assets/certificates/udemy-big-data-hadoop-course.webp",
    status: "verified",
  },
  {
    title: "Internet of Things Online Course",
    issuer: "Udemy",
    date: "Oct 2024",
    file: "assets/certificates/udemy-internet-of-things-online-course-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Developer Essentials Immersive Bootcamp for 2024",
    issuer: "Udemy",
    date: "Jun 2024",
    file: "assets/certificates/udemy-python-developer-essentials-bootcamp-2024-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Face Recognition",
    issuer: "Udemy",
    date: "Jun 2024",
    file: "assets/certificates/udemy-python-face-recognition-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Performance Optimisation",
    issuer: "Udemy",
    date: "Jun 2024",
    file: "assets/certificates/udemy-python-performance-optimisation-certificate.webp",
    status: "verified",
  },
  {
    title: "Python Programming Masterclass",
    issuer: "Udemy",
    date: "Jul 2024",
    file: "assets/certificates/udemy-python-programming-masterclass-certificate.webp",
    status: "verified",
  },
  {
    title: "Unsupervised Learning: Clustering",
    issuer: "upGrad",
    date: "Mar 2025",
    file: "assets/certificates/upgrad-unsupervised-learning-clustering.webp",
    status: "verified",
  },
  {
    title: "Certificate of Appreciation (Content Creator)",
    issuer: "Elite Council Entourage",
    date: "2023 - 2024",
    file: "assets/certificates/elite-certificate-of-appreciation.webp",
    status: "verified",
  },
  {
    title: "Agile Methodology",
    issuer: "Edraak",
    date: "Feb 2025",
    file: "assets/certificates/edraak.webp",
    status: "verified",
  },
];

export const linkedInRecommendationsUrl =
  "https://www.linkedin.com/in/mohamed-aziz-guenni/details/recommendations/?detailScreenTabIndex=0";

export const recommendations: Recommendation[] = [
  // Ordered so similar openings ("I had the pleasure...") are never side by
  // side, including where the loop wraps around.
  {
    name: "Bedis Bensaid",
    role: "Data Scientist | Machine Learning appliqué à la cybersécurité | Analyste SOC (N1) · Ingénierie de détection · Python · MLSecOps | Étudiant en Master Data Science",
    quote:
      "I had the pleasure of collaborating with Aziz on several projects, where I had the opportunity to appreciate his strong technical skills, dedication, and problem-solving mindset. Aziz consistently demonstrates a great ability to analyze challenges, learn quickly, and find effective solutions. He brings creativity, professionalism, and a positive attitude to every collaboration. Beyond his technical abilities, Aziz is a reliable and proactive teammate who communicates clearly and contributes valuable ideas during discussions and project development. His commitment and willingness to improve make him a great professional to work with. I highly recommend Aziz to anyone looking for a skilled, motivated, and dependable collaborator. I look forward to seeing his future achievements and hopefully working together again.",
    source: "LinkedIn",
    date: "Jun 26, 2026",
    image: "assets/recommendations/bedis-bensaid/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
  {
    name: "Mohamed Ali Hamroun",
    role: "Software Engineer | Computer Science",
    quote:
      "I've known Mohamed Aziz Guenni since our college days, and what always stood out is his strong technical skills and dedication to his work. He's the kind of person who approaches problems with persistence and creativity, always making sure to deliver solid results. His professionalism and commitment are qualities I truly admire.",
    source: "LinkedIn",
    date: "Aug 30, 2025",
    image: "assets/recommendations/mohamed-ali-hamroun/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
  {
    name: "Anis Dakhlaoui",
    role: "Full Stack Engineer | AI Enthusiast | IT Consultant | Multilingual (EN/FR/AR)",
    quote:
      "I had the pleasure of working with Aziz at Nes Academy. He is a driven and dedicated professional who consistently brings positive energy and strong creativity to the team. His ability to generate innovative ideas makes him a valuable asset in any environment. I highly recommend him for any opportunity.",
    source: "LinkedIn",
    date: "Apr 21, 2026",
    image: "assets/recommendations/anis-dakhloui/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
  {
    name: "Mohamed Aziz Hadj Hassen",
    role: "Computer science student",
    quote:
      "I had the chance to study and work closely with Aziz during our time in college. We often collaborated on projects and spent hours brainstorming ideas together, and I was always impressed by their drive, creativity, and problem-solving skills. They have a real talent for breaking down complex problems and finding practical solutions, while also encouraging teamwork and open discussion. Working with them pushed me to think differently and aim higher. I have no doubt that they'll bring the same focus, innovation, and collaborative mindset to any role they take on.",
    source: "LinkedIn",
    date: "Oct 1, 2025",
    image: "assets/recommendations/mohamed-aziz-hadj-hassen/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
  {
    name: "Youssef BOUZID",
    role: "Cloud & Security Engineering Student at TEK-UP | Graduate ICT technician | Skilled in System and Network",
    quote:
      "I've had the pleasure of knowing Mohamed Aziz Guenni since our college days, and what has always stood out to me is his strong technical expertise combined with genuine dedication to his work. He consistently approaches challenges with persistence and creativity, ensuring not only that solutions are found but that they are reliable and well-executed. His professionalism, commitment, and problem-solving mindset make him someone I deeply admire and highly recommend.",
    source: "LinkedIn",
    date: "Sep 13, 2025",
    image: "assets/recommendations/youssef-bouzid/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
  {
    name: "Mohamed Amine Guitouni",
    role: "Student at Higher Institute of Computer Science Mahdia",
    quote:
      "An exceptional project partner passionate, reliable, and highly skilled at problem-solving. They stay composed under pressure, handle stress with professionalism, and consistently bring creative solutions to the table. Truly a pleasure to work with and an asset to any team.",
    source: "LinkedIn",
    date: "Aug 29, 2025",
    image: "assets/recommendations/mohamed-amine-guitouni/avatar.webp",
    profileUrl: linkedInRecommendationsUrl,
  },
];

export const socialLinks: (LinkItem & { icon: LucideIcon })[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamed-aziz-guenni/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/azyzex",
    icon: Github,
  },
  {
    label: "Hugging Face",
    href: "https://huggingface.co/azyzrex/datasets",
    icon: Bot,
  },
  {
    label: "Location",
    href: "https://www.google.com/maps/search/?api=1&query=Grombalia%2C%20Nabeul%2C%20Tunisia",
    icon: MapPin,
  },
];

// The CV PDF holds both the English and the French version, one after the
// other, so there is a single download.
export const cv: LinkItem = {
  label: "CV (English & French)",
  href: "assets/cv/cv guenni mohamed aziz.pdf",
  status: "available",
};

// The online course promoted at the bottom of the home page.
export const course = {
  title: "SFTP Server Setup and Web-Based File Transfers",
  platform: "Udemy",
  href: "https://www.udemy.com/course/sftp-server-setup-and-web-based-file-transfers/",
  image: "assets/course/sftp-course.webp",
  summary:
    "The course that grew out of my Sagemcom internship project: setting up an SFTP server, authenticating with SSH, and putting a Flask web interface in front of it so files can be uploaded and transferred securely from a browser.",
  topics: ["SFTP server setup", "SSH authentication", "Flask upload interface", "Secure file transfer"],
};
