import type { IconType } from "../components/ui/icons";
import {
  Zap,
  Wrench,
  SearchCheck,
  CircuitBoard,
  Cog,
  Fan,
  Droplets,
  CalendarClock,
  ShieldCheck,
  Users,
  BadgeCheck,
  Headphones,
  Lightbulb,
  Target,
  Factory,
  Building2,
  HardHat,
  Home,
  Warehouse,
  Container,
  Briefcase,
} from "../components/ui/icons";

export const site = {
  name: "[NAMA PERUSAHAAN]",
  logoMark: "[LOGO PERUSAHAAN]",
  tagline: "Electrical & Mechanical Engineering Services",
  description:
    "Professional electrical & mechanical engineering services — installation, maintenance, repair, inspection and technical services for industrial, commercial, infrastructure and facility management.",

  contact: {
    address: "[COMPANY ADDRESS]",
    phone: "[PHONE NUMBER]",
    email: "[EMAIL ADDRESS]",
    whatsapp: "[WHATSAPP NUMBER]",
    whatsappLink: "#",
    hours: "[WORKING HOURS]",
    mapsEmbed: "",
  },

  social: {
    linkedin: "#",
    instagram: "#",
    facebook: "#",
    whatsapp: "#",
  },
} as const;

export interface ServiceCard {
  icon: IconType;
  title: string;
  description: string;
}

export const services: ServiceCard[] = [
  {
    icon: Zap,
    title: "Electrical Installation",
    description:
      "Installation and implementation of electrical systems for industrial, commercial, and facility requirements.",
  },
  {
    icon: Wrench,
    title: "Electrical Maintenance",
    description:
      "Preventive and corrective maintenance to maintain the reliability and performance of electrical systems.",
  },
  {
    icon: SearchCheck,
    title: "Electrical Inspection & Testing",
    description:
      "Inspection, testing, troubleshooting, and evaluation of electrical systems and installations.",
  },
  {
    icon: CircuitBoard,
    title: "Electrical Panel & Control System",
    description:
      "Installation, maintenance, troubleshooting, and servicing of electrical panels and control systems.",
  },
  {
    icon: Cog,
    title: "Mechanical Services",
    description:
      "Mechanical installation, maintenance, repair, and servicing for various equipment and systems.",
  },
  {
    icon: Fan,
    title: "HVAC Services",
    description:
      "Installation, maintenance, troubleshooting, and servicing of HVAC systems.",
  },
  {
    icon: Droplets,
    title: "Pump & Equipment Maintenance",
    description:
      "Maintenance and troubleshooting for pumps, motors, rotating equipment, and mechanical equipment.",
  },
  {
    icon: CalendarClock,
    title: "Preventive Maintenance",
    description:
      "Scheduled maintenance to help prevent equipment failure and improve operational reliability.",
  },
];

export const serviceDetail = {
  electrical: [
    "Electrical installation",
    "Electrical maintenance",
    "Electrical troubleshooting",
    "Electrical panel",
    "Control system",
    "Cable installation",
    "Lighting system",
    "Power distribution",
    "Inspection & testing",
  ],
  mechanical: [
    "Mechanical installation",
    "Mechanical maintenance",
    "Equipment repair",
    "Pump maintenance",
    "Motor maintenance",
    "HVAC",
    "Piping",
    "Rotating equipment",
    "Preventive maintenance",
  ],
} as const;

export interface FeatureCard {
  icon: IconType;
  title: string;
  description: string;
}

export const whyChooseUs: FeatureCard[] = [
  {
    icon: Users,
    title: "Professional Team",
    description: "Handled by trained and experienced technical personnel.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Safety is an essential part of every engineering activity.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Work",
    description:
      "Focus on quality workmanship and reliable engineering solutions.",
  },
  {
    icon: Headphones,
    title: "Reliable Service",
    description:
      "Responsive service to support client operational requirements.",
  },
  {
    icon: Lightbulb,
    title: "Efficient Solutions",
    description:
      "Solutions designed to improve system performance and operational efficiency.",
  },
  {
    icon: Target,
    title: "Customer Focus",
    description:
      "Understanding client requirements and delivering solutions according to project needs.",
  },
];

export const safetyCommitments: string[] = [
  "Workplace safety",
  "Proper PPE",
  "Safe working procedures",
  "Risk awareness",
  "Equipment safety",
  "Quality control",
];

export const industries: { icon: IconType; title: string }[] = [
  { icon: Factory, title: "Manufacturing" },
  { icon: Cog, title: "Industrial Facilities" },
  { icon: Building2, title: "Commercial Buildings" },
  { icon: HardHat, title: "Construction" },
  { icon: Home, title: "Property & Facility Management" },
  { icon: Warehouse, title: "Warehousing & Logistics" },
  { icon: Container, title: "Infrastructure" },
  { icon: Briefcase, title: "Other Industrial Facilities" },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    description: "Understanding client requirements and project objectives.",
  },
  {
    number: "02",
    title: "Site Survey",
    description:
      "Conducting site inspection and identifying technical requirements.",
  },
  {
    number: "03",
    title: "Engineering & Planning",
    description:
      "Developing technical approach, work plan, and required resources.",
  },
  {
    number: "04",
    title: "Installation / Maintenance",
    description:
      "Executing the work according to agreed requirements and safety procedures.",
  },
  {
    number: "05",
    title: "Testing & Inspection",
    description: "Checking system performance and ensuring work quality.",
  },
  {
    number: "06",
    title: "Handover",
    description: "Final documentation, reporting, and project handover.",
  },
];

export interface ProjectCard {
  category: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
}

export const projects: ProjectCard[] = [
  {
    category: "Industrial Electrical Installation",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-electrical-installation.jpg",
    alt: "Industrial electrical installation",
  },
  {
    category: "Electrical Maintenance",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-electrical-maintenance.jpg",
    alt: "Electrical maintenance work",
  },
  {
    category: "Mechanical Installation",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-mechanical-installation.jpg",
    alt: "Mechanical equipment installation",
  },
  {
    category: "HVAC Project",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-hvac.jpg",
    alt: "HVAC system project",
  },
  {
    category: "Factory Maintenance",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-factory-maintenance.jpg",
    alt: "Factory maintenance",
  },
  {
    category: "Building Electrical System",
    name: "[PROJECT NAME]",
    location: "[PROJECT LOCATION]",
    description: "[PROJECT DESCRIPTION]",
    image: "img/project-building-electrical.jpg",
    alt: "Building electrical system",
  },
];

export const stats = [
  { value: 0, label: "Years Experience", prefix: "", suffix: "+", display: "[XX]+" },
  { value: 0, label: "Completed Projects", prefix: "", suffix: "+", display: "[XX]+" },
  { value: 0, label: "Clients", prefix: "", suffix: "+", display: "[XX]+" },
  { value: 0, label: "Technical Professionals", prefix: "", suffix: "+", display: "[XX]+" },
];

export const testimonials = [
  {
    quote: "[CLIENT TESTIMONIAL]",
    name: "[CLIENT NAME]",
    role: "[POSITION / COMPANY]",
  },
  {
    quote: "[CLIENT TESTIMONIAL]",
    name: "[CLIENT NAME]",
    role: "[POSITION / COMPANY]",
  },
  {
    quote: "[CLIENT TESTIMONIAL]",
    name: "[CLIENT NAME]",
    role: "[POSITION / COMPANY]",
  },
];

export const serviceFormOptions = [
  "Electrical Installation",
  "Electrical Maintenance",
  "Electrical Inspection & Testing",
  "Electrical Panel & Control System",
  "Mechanical Services",
  "HVAC Services",
  "Pump & Equipment Maintenance",
  "Preventive Maintenance",
  "Other / General Inquiry",
];
