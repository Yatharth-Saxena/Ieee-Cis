import type { MemberIconKind } from "@/components/MemberRoleIcon";

export interface FocusItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  subtitle: string;
  image: string;
  year: string;
  metrics: string;
}

export interface LeaderMember {
  id: string;
  name: string;
  role: string;
  portrait: string;
  icon: MemberIconKind;
}

export interface EventRowItem {
  id: string;
  dateLabel: string;
  title: string;
  location: string;
  summary: string;
  href: string;
}

export const FOCUS_ITEMS: FocusItem[] = [
  {
    id: "clinical-ai",
    title: "Clinical AI Diagnostics",
    shortTitle: "Clinical AI Diagnostics",
    category: "Medical Imaging & Neuroinformatics",
    subtitle:
      "Explainable deep neural pipelines assisting radiologists with real-time volumetric MRI interpretation and early pathology triage.",
    image: "/assets/focus-clinical-ai.jpg",
    year: "2026 Initiative",
    metrics: "3D MRI Segmentation · Clinical Benchmarks",
  },
  {
    id: "autonomous-mobility",
    title: "Autonomous Mobility",
    shortTitle: "Autonomous Mobility",
    category: "Field Robotics & Path Planning",
    subtitle:
      "Bio-inspired evolutionary navigation enabling campus delivery rovers to adapt smoothly to dynamic pedestrian corridors.",
    image: "/assets/focus-autonomous-mobility.jpg",
    year: "Campus Deployment",
    metrics: "Multi-Sensor Fusion · Zero-Collision Routing",
  },
  {
    id: "energy-grids",
    title: "Adaptive Energy Grids",
    shortTitle: "Adaptive Energy Grids",
    category: "Fuzzy Control & Smart Microgrids",
    subtitle:
      "Distributed fuzzy-neural load balancers stabilizing solar and wind microgrids under rapid weather and demand fluctuations.",
    image: "/assets/focus-energy-grids.jpg",
    year: "Grid Resilience",
    metrics: "Solar + Wind Dispatch · Predictive Load Balancing",
  },
  {
    id: "assistive-robotics",
    title: "Assistive Robotics",
    shortTitle: "Assistive Robotics",
    category: "Dexterous Manipulation & Control",
    subtitle:
      "Compliant articulated robotic arms pairing tactile force feedback with reinforcement learning for precision assembly and human assistance.",
    image: "/assets/focus-assistive-robotics.jpg",
    year: "Robotics Lab",
    metrics: "6-DOF Compliant Control · Tactile Feedback",
  },
  {
    id: "symposium",
    title: "Research Symposium",
    shortTitle: "Research Symposium",
    category: "Academic Exchange & Peer Review",
    subtitle:
      "Annual regional colloquium uniting graduate researchers, industry labs, and IEEE CIS fellows across neural, fuzzy, and evolutionary tracks.",
    image: "/assets/focus-symposium.jpg",
    year: "Annual Colloquium",
    metrics: "120+ Researchers · Keynote Panels",
  },
  {
    id: "neural-systems",
    title: "Deep Neural Systems",
    shortTitle: "Deep Neural Systems",
    category: "Scalable Compute & Architectures",
    subtitle:
      "Energy-efficient neuro-symbolic architectures and high-throughput training clusters powering reproducible open-source benchmarks.",
    image: "/assets/focus-neural-systems.jpg",
    year: "Core Infrastructure",
    metrics: "Open Benchmarks · Sustainable Compute",
  },
];

export const CHAPTER_LEADERS: LeaderMember[] = [
  {
    id: "arnav-maitrey",
    name: "Arnav Maitrey",
    role: "Chairperson",
    portrait: "/assets/member-arnav.jpg",
    icon: "king-winged",
  },
  {
    id: "aryan-joshi",
    name: "Aryan Joshi",
    role: "Vice-Chairperson",
    portrait: "/assets/member-aryan.jpg",
    icon: "knight",
  },
  {
    id: "jatin-rathore",
    name: "Jatin Rathore",
    role: "Secretary",
    portrait: "/assets/member-jatin.jpg",
    icon: "bishop",
  },
  {
    id: "rishabh-asthana",
    name: "Rishabh Asthana",
    role: "Treasurer",
    portrait: "/assets/member-rishabh.jpg",
    icon: "coins",
  },
  {
    id: "yatharth",
    name: "Yatharth",
    role: "Web-Master",
    portrait: "/assets/member-yatharth.jpg",
    icon: "laptop-code",
  },
];

export const FLAGSHIP_EVENT = {
  dateBadge: "FEB 14–17, 2027",
  title: "IEEE SSCI Gold Coast, Australia",
  ctaLabel: "Reserve Seat",
};

export const UPCOMING_EVENTS: EventRowItem[] = [
  {
    id: "wcci-2026",
    dateLabel: "JUN 2026",
    title: "IEEE WCCI Maastricht",
    location: "MECC Maastricht, Netherlands",
    summary:
      "World Congress on Computational Intelligence bringing together IJCNN, FUZZ-IEEE, and IEEE CEC under one roof.",
    href: "#contact",
  },
  {
    id: "robotics-lab-2026",
    dateLabel: "OCT 2026",
    title: "Hands-On AI & Robotics Lab",
    location: "Engineering Design Studio · Room 402",
    summary:
      "Interactive full-day workshop on real-time drone trajectory planning, adaptive grasping, and embedded sensor fusion.",
    href: "#contact",
  },
  {
    id: "hackathon-2027",
    dateLabel: "JAN 2027",
    title: "Student Hackathon & Paper Call",
    location: "University Innovation Commons",
    summary:
      "48-hour nature-inspired optimization challenge and early-career research abstract submission deadline.",
    href: "#contact",
  },
];
