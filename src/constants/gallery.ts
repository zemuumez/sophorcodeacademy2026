export type GalleryCategory =
  | "Graduation"
  | "Coding Classroom"
  | "Life Skills"
  | "Group Projects";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Summer Cohort Graduation",
    category: "Graduation",
    src: "https://images.unsplash.com/photo-1523050854058-7df84ed42c7b?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g2",
    title: "Demo Day Caps & Certificates",
    category: "Graduation",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g3",
    title: "Python & Web Lab Session",
    category: "Coding Classroom",
    src: "https://images.unsplash.com/photo-1516321317824-f1f7cffd5133?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g4",
    title: "Pair Programming Workshop",
    category: "Coding Classroom",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g5",
    title: "Presentation & Communication",
    category: "Life Skills",
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g6",
    title: "Teamwork & Leadership Circle",
    category: "Life Skills",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g7",
    title: "Capstone Sprint — Real Product",
    category: "Group Projects",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g8",
    title: "Hackathon Build Night",
    category: "Group Projects",
    src: "https://images.unsplash.com/photo-1556761175-5973dc0e32e7?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g9",
    title: "Robotics Team Showcase",
    category: "Group Projects",
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g10",
    title: "Alumni Celebration",
    category: "Graduation",
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g11",
    title: "AI Explorers Classroom",
    category: "Coding Classroom",
    src: "https://images.unsplash.com/photo-1517694712202-14dd953b9ef9?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "g12",
    title: "Design Thinking Workshop",
    category: "Life Skills",
    src: "https://images.unsplash.com/photo-1556760545-740b05f5bf0e?w=900&q=80&auto=format&fit=crop",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sara T.",
    role: "Parent, Bole",
    quote: "My daughter built her first website in 3 weeks. The confidence shift is real.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=facearea&facepad=2",
  },
  {
    name: "Yonas K.",
    role: "Alumni, Age 16",
    quote: "I went from playing games to building one. Sophor gave me my first GitHub.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=facearea&facepad=2",
  },
  {
    name: "Mahlet G.",
    role: "Teacher Partner",
    quote: "The blend of code and life skills is exactly what our youth need today.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=facearea&facepad=2",
  },
  {
    name: "Daniel M.",
    role: "Alumni, Age 14",
    quote: "Demo Day was the best day of my summer. I pitched my app to real mentors.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=facearea&facepad=2",
  },
];

export const IMAGES = {
  heroStudent:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&auto=format&fit=crop",
  classroom:
    "https://images.unsplash.com/photo-1516321317824-f1f7cffd5133?w=1200&q=80&auto=format&fit=crop",
  graduation:
    "https://images.unsplash.com/photo-1523050854058-7df84ed42c7b?w=1200&q=80&auto=format&fit=crop",
  lifeSkills:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80&auto=format&fit=crop",
  groupProject:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop",
  campus:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop",
};
