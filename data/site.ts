import { Compass, FlameKindling, HandHeart, Home, Leaf, Map, Mountain, ShieldCheck, Sparkles, Sprout, Star, UsersRound } from "lucide-react";

export type Locale = "en" | "zh";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Camps", href: "/camps" },
  { label: "Study Tour", href: "/study-tour" },
  { label: "Programs", href: "/programs" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export function localizedPath(locale: Locale, href: string) {
  if (locale === "en") return href;
  return href === "/" ? "/zh" : "/zh" + href;
}

export const programPreviews = [
  { title: "Holiday Camps", description: "School holiday programs combining adventure, creativity and personal growth.", icon: Sparkles },
  { title: "Outdoor Adventures", description: "Camping, hiking, survival skills and teamwork challenges.", icon: Mountain },
  { title: "Life Skills Program", description: "Cooking, communication, responsibility, problem solving and everyday skills.", icon: HandHeart },
  { title: "Study Tour", description: "Australian education experience, cultural exchange and personal development.", icon: Map }
];

export const whyChoose = [
  { title: "Safe Environment", description: "Clear supervision, thoughtful risk planning and calm routines that help students feel secure.", icon: ShieldCheck },
  { title: "Experienced Mentors", description: "Educators and outdoor leaders who model respect, patience and practical confidence.", icon: UsersRound },
  { title: "Small Group Learning", description: "Personal attention and stronger peer connection through carefully sized groups.", icon: Compass },
  { title: "Character Focused", description: "Every activity is designed to build habits of responsibility, courage and kindness.", icon: Star },
  { title: "Real World Skills", description: "Students practise communication, initiative, planning and everyday independence.", icon: FlameKindling },
  { title: "Nature Based Education", description: "Outdoor settings create meaningful challenge, reflection and lasting memory.", icon: Leaf }
];

export const values = ["Respect", "Responsibility", "Resilience", "Service", "Leadership", "Kindness"];

export const campCategories = [
  { title: "Holiday Camp", age: "Ages 6-14", duration: "1-5 days", overview: "A premium school holiday experience blending outdoor play, creative projects and personal growth." },
  { title: "Weekend Camp", age: "Ages 8-15", duration: "2 days", overview: "Short-format outdoor learning for confidence, teamwork and age-appropriate independence." },
  { title: "Outdoor Adventure Camp", age: "Ages 10-16", duration: "3-5 days", overview: "Camping, navigation, hiking and group challenges guided by experienced mentors." },
  { title: "Life Skills Camp", age: "Ages 9-16", duration: "1-3 days", overview: "Practical learning in cooking, communication, money awareness and responsibility." }
];

export const testimonials = [
  { quote: "Our son came home calmer, more capable and proud of what he had achieved. It felt like much more than a holiday program.", name: "Parent of Year 5 student" },
  { quote: "The mentors created such a respectful environment. Our daughter grew in confidence without ever feeling pushed too hard.", name: "Parent of Year 7 student" },
  { quote: "The program gave our child real responsibilities and practical skills. We noticed the difference at home immediately.", name: "Parent of Year 6 student" }
];

export const studyTourItems = ["Australian School Experience", "Outdoor Learning", "Cultural Experience", "English Environment", "Leadership Activities", "Homestay / Accommodation"];

export const detailedPrograms = [
  { title: "Life Skills", items: ["Cooking", "Nutrition", "Money skills", "Communication", "Teamwork"], icon: Home },
  { title: "Outdoor Skills", items: ["Camping", "Navigation", "Problem solving", "Environmental awareness"], icon: Sprout },
  { title: "Leadership", items: ["Responsibility", "Decision making", "Service projects"], icon: Star }
];

export const faqs = [
  { question: "Is this a childcare program?", answer: "No. Programs are designed as structured education experiences focused on character, practical skills, leadership and outdoor learning." },
  { question: "What ages do you support?", answer: "Programs are typically designed for primary and secondary students, with age ranges listed on each camp or program." },
  { question: "How do you manage safety?", answer: "We use trained mentors, clear ratios, risk planning, student briefings and age-appropriate activities." },
  { question: "Can schools book group programs?", answer: "Yes. Schools can enquire about custom outdoor education, leadership and study tour experiences." },
  { question: "Is Chinese content available?", answer: "The website is prepared for Simplified Chinese routes. Translation can be added in the next phase." }
];
