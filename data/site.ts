import { Compass, FlameKindling, HandHeart, Home, Leaf, Map, Mountain, ShieldCheck, Sparkles, Sprout, Star, UsersRound } from "lucide-react";

export type Locale = "en" | "zh";

export function localizedPath(locale: Locale, href: string) {
  if (locale === "en") return href;
  return href === "/" ? "/zh" : "/zh" + href;
}

export const icons = { Compass, FlameKindling, HandHeart, Home, Leaf, Map, Mountain, ShieldCheck, Sparkles, Sprout, Star, UsersRound };

const sharedIcons = [Sparkles, Mountain, HandHeart, Map];
const whyIcons = [ShieldCheck, UsersRound, Compass, Star, FlameKindling, Leaf];
const programIcons = [Home, Sprout, Star];

export const siteContent = {
  en: {
    brand: { primary: "Evergreen", secondary: "Life Learning", initials: "EL" },
    nav: [
      { label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Camps", href: "/camps" }, { label: "Study Tour", href: "/study-tour" }, { label: "Programs", href: "/programs" }, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }
    ],
    labels: { parentLogin: "Parent Login", learnMore: "Learn More", enquire: "Enquire Now", comingSoon: "Parent portal coming soon" },
    home: {
      heroEyebrow: "Premium outdoor education", heroTitle: "Building Skills for Life Beyond the Classroom", heroBody: "Outdoor adventures, leadership programs and life skills experiences helping young people grow with confidence.", primaryCta: "Explore Programs", secondaryCta: "Join a Camp",
      missionTitle: "Today's children need more than academic success.", missionBody: "We create guided experiences where young people practise independence, emotional intelligence, teamwork and responsibility in real-world settings.", focus: ["Character development", "Practical life skills", "Emotional intelligence", "Teamwork", "Leadership", "Independence"],
      programsTitle: "Purposeful experiences for capable young people", programsBody: "Each program is designed to feel adventurous, safe and meaningful, with growth outcomes built into every activity.", whyTitle: "A calm, premium environment for real growth", whyBody: "We combine the warmth of mentoring with the standards families expect from serious education programs.", journeyTitle: "From curiosity to leadership", journey: ["Explore", "Challenge", "Learn", "Grow", "Lead"], testimonialsTitle: "Growth families can see at home"
    },
    programPreviews: [
      { title: "Holiday Camps", description: "School holiday programs combining adventure, creativity and personal growth.", icon: sharedIcons[0] },
      { title: "Outdoor Adventures", description: "Camping, hiking, survival skills and teamwork challenges in nature.", icon: sharedIcons[1] },
      { title: "Life Skills Program", description: "Cooking, communication, responsibility, problem solving and everyday capability.", icon: sharedIcons[2] },
      { title: "Study Tour", description: "Australian education experience, cultural exchange and personal development.", icon: sharedIcons[3] }
    ],
    whyChoose: [
      { title: "Safe Environment", description: "Clear supervision, thoughtful risk planning and calm routines that help students feel secure.", icon: whyIcons[0] },
      { title: "Experienced Mentors", description: "Educators and outdoor leaders who model respect, patience and practical confidence.", icon: whyIcons[1] },
      { title: "Small Group Learning", description: "Personal attention and stronger peer connection through carefully sized groups.", icon: whyIcons[2] },
      { title: "Character Focused", description: "Every activity is designed to build habits of responsibility, courage and kindness.", icon: whyIcons[3] },
      { title: "Real World Skills", description: "Students practise communication, initiative, planning and everyday independence.", icon: whyIcons[4] },
      { title: "Nature Based Education", description: "Outdoor settings create meaningful challenge, reflection and lasting memory.", icon: whyIcons[5] }
    ],
    values: ["Respect", "Responsibility", "Resilience", "Service", "Leadership", "Kindness"],
    about: { eyebrow: "About us", title: "Outdoor learning with the standards of a premium education organisation", body: "We help young people become independent, responsible, resilient, confident, kind and practical problem solvers.", cards: [
      { title: "Our Story", body: "We were created for families and schools seeking meaningful learning beyond the classroom: programs where students practise courage, service and everyday capability." },
      { title: "Our Mission", body: "To shape future-ready young people through outdoor adventure, life skills, leadership and culturally rich education experiences." },
      { title: "Our Philosophy", body: "Children grow when they are trusted with responsibility, supported by wise mentors and invited into challenges that feel purposeful." }
    ], valuesTitle: "The habits we help students practise", principlesTitle: "How learning is designed", principles: ["Challenge with support", "Reflection after action", "Responsibility before reward", "Confidence through practice"] },
    campCategories: [
      { title: "Holiday Camp", age: "Ages 6-14", duration: "1-5 days", overview: "A premium school holiday experience blending outdoor play, creative projects and personal growth.", outcomes: ["Friendship", "Confidence", "Independence"] },
      { title: "Weekend Camp", age: "Ages 8-15", duration: "2 days", overview: "Short-format outdoor learning for confidence, teamwork and age-appropriate independence.", outcomes: ["Teamwork", "Resilience", "Routine"] },
      { title: "Outdoor Adventure Camp", age: "Ages 10-16", duration: "3-5 days", overview: "Camping, navigation, hiking and group challenges guided by experienced mentors.", outcomes: ["Navigation", "Leadership", "Problem solving"] },
      { title: "Life Skills Camp", age: "Ages 9-16", duration: "1-3 days", overview: "Practical learning in cooking, communication, money awareness and responsibility.", outcomes: ["Cooking", "Money skills", "Responsibility"] }
    ],
    campsPage: { eyebrow: "Camps", title: "School holiday and outdoor camps with depth", body: "Our camps are designed for adventure, character and practical growth, not passive supervision.", pathwayTitle: "A balanced camp day", pathway: ["Welcome", "Skill session", "Outdoor challenge", "Reflection", "Celebration"] },
    studyTour: { eyebrow: "Study tour", title: "Australian learning experiences for students and school groups", body: "A premium pathway for international students, local students and school groups seeking education, culture, outdoor learning and leadership development.", items: ["Australian School Experience", "Outdoor Learning", "Cultural Experience", "English Environment", "Leadership Activities", "Homestay / Accommodation"], noteTitle: "Designed for cultural confidence and personal growth", noteBody: "Students learn in an English-rich environment, experience Australian school life and build independence through guided outdoor and leadership activities." },
    detailedPrograms: [
      { title: "Life Skills", intro: "Practical skills that support independence at home, school and in the community.", items: ["Cooking", "Nutrition", "Money skills", "Communication", "Teamwork"], icon: programIcons[0] },
      { title: "Outdoor Skills", intro: "Nature-based learning that builds judgement, awareness and shared responsibility.", items: ["Camping", "Navigation", "Problem solving", "Environmental awareness"], icon: programIcons[1] },
      { title: "Leadership", intro: "Guided opportunities to make decisions, serve others and practise positive influence.", items: ["Responsibility", "Decision making", "Service projects"], icon: programIcons[2] }
    ],
    programsPage: { eyebrow: "Programs", title: "A structured curriculum for life beyond the classroom", body: "Programs can run as stand-alone experiences or combine into longer pathways for students, families and schools.", outcomesTitle: "What students practise", outcomes: ["Planning before action", "Clear communication", "Calm decision making", "Kind peer leadership", "Practical problem solving", "Reflective confidence"] },
    faqs: [
      { question: "Is this a childcare program?", answer: "No. Programs are structured education experiences focused on character, practical skills, leadership and outdoor learning." },
      { question: "What ages do you support?", answer: "Programs are typically designed for primary and secondary students, with age ranges listed on each camp or program." },
      { question: "How do you manage safety?", answer: "We use trained mentors, clear ratios, risk planning, student briefings and age-appropriate activities." },
      { question: "Can schools book group programs?", answer: "Yes. Schools can enquire about custom outdoor education, leadership and study tour experiences." },
      { question: "Is Chinese content available?", answer: "Yes. Simplified Chinese pages are prepared under the /zh route for families who prefer Chinese information." },
      { question: "Can programs be customised?", answer: "Yes. Duration, activity mix and learning outcomes can be tailored for families, schools and visiting groups." }
    ],
    faqPage: { eyebrow: "FAQ", title: "Questions families and schools often ask" },
    contact: { eyebrow: "Contact", title: "Plan a camp, program or study tour", body: "Share a few details and our team will help shape the right pathway for your child, family or school group.", formTitle: "Send an enquiry", detailsTitle: "Get in touch", fields: ["Name", "Email", "Program interest", "Message"], button: "Send Enquiry" },
    testimonials: [
      { quote: "Our son came home calmer, more capable and proud of what he had achieved. It felt like much more than a holiday program.", name: "Parent of Year 5 student" },
      { quote: "The mentors created such a respectful environment. Our daughter grew in confidence without ever feeling pushed too hard.", name: "Parent of Year 7 student" },
      { quote: "The program gave our child real responsibilities and practical skills. We noticed the difference at home immediately.", name: "Parent of Year 6 student" }
    ],
    cta: { eyebrow: "Start the journey", title: "Give your child experiences that shape their future", body: "Speak with our team about holiday camps, outdoor learning, leadership programs and study tour options.", button: "Enquire Now" },
    footer: { explore: "Explore", contact: "Contact", body: "Outdoor adventures, leadership programs and life skills experiences helping young people grow with confidence.", location: "Sydney, Australia" }
  },
  zh: {
    brand: { primary: "Evergreen", secondary: "Life Learning", initials: "EL" },
    nav: [
      { label: "首页", href: "/" }, { label: "关于我们", href: "/about" }, { label: "营地", href: "/camps" }, { label: "游学项目", href: "/study-tour" }, { label: "课程项目", href: "/programs" }, { label: "常见问题", href: "/faq" }, { label: "联系我们", href: "/contact" }
    ],
    labels: { parentLogin: "家长登录", learnMore: "了解更多", enquire: "立即咨询", comingSoon: "家长入口即将开放" },
    home: {
      heroEyebrow: "高品质户外教育", heroTitle: "培养课堂之外受益一生的能力", heroBody: "通过户外探索、领导力训练与生活技能体验，帮助孩子成长为更自信、更独立、更有责任感的人。", primaryCta: "探索课程", secondaryCta: "参加营地",
      missionTitle: "今天的孩子，需要的不只是学业成绩。", missionBody: "我们设计真实、有引导、有挑战的学习体验，让孩子在行动中练习独立、情绪能力、团队协作与责任感。", focus: ["品格培养", "实用生活技能", "情绪与同理心", "团队合作", "领导力", "独立能力"],
      programsTitle: "为孩子成长而设计的体验式项目", programsBody: "每一个项目都兼具安全、挑战与意义，让孩子在真实场景中建立能力。", whyTitle: "温暖、专业、有品质的成长环境", whyBody: "我们把导师陪伴、户外教育和家庭期待的专业标准结合起来。", journeyTitle: "从探索到领导", journey: ["探索", "挑战", "学习", "成长", "领导"], testimonialsTitle: "家长能看见的成长变化"
    },
    programPreviews: [
      { title: "假期营地", description: "融合户外活动、创意体验与个人成长的学校假期项目。", icon: sharedIcons[0] },
      { title: "户外探索", description: "露营、徒步、生存技能与团队挑战，让孩子在自然中学习。", icon: sharedIcons[1] },
      { title: "生活技能课程", description: "烹饪、沟通、责任感、解决问题和日常独立能力训练。", icon: sharedIcons[2] },
      { title: "游学项目", description: "澳洲教育体验、文化交流和个人成长相结合的学习旅程。", icon: sharedIcons[3] }
    ],
    whyChoose: [
      { title: "安全环境", description: "清晰的带队流程、风险规划与稳定节奏，让孩子安心参与。", icon: whyIcons[0] },
      { title: "经验丰富的导师", description: "导师以尊重、耐心和实践能力为孩子树立榜样。", icon: whyIcons[1] },
      { title: "小组学习", description: "更充分的关注、更高质量的互动和更真实的同伴连接。", icon: whyIcons[2] },
      { title: "注重品格", description: "每个活动都围绕责任、勇气、善意和自信来设计。", icon: whyIcons[3] },
      { title: "真实世界能力", description: "孩子会练习沟通、主动性、计划能力和生活独立性。", icon: whyIcons[4] },
      { title: "自然教育", description: "户外环境带来真实挑战、深度反思和持久记忆。", icon: whyIcons[5] }
    ],
    values: ["尊重", "责任", "韧性", "服务", "领导力", "善良"],
    about: { eyebrow: "关于我们", title: "以高品质教育标准开展户外成长学习", body: "我们帮助孩子成为独立、负责、有韧性、自信、善良并善于解决实际问题的人。", cards: [
      { title: "我们的故事", body: "我们服务于希望孩子获得课堂之外真实成长的家庭和学校，让孩子在体验中练习勇气、服务和生活能力。" },
      { title: "我们的使命", body: "通过户外探索、生活技能、领导力和跨文化学习，培养面向未来的年轻人。" },
      { title: "我们的理念", body: "当孩子被信任、被支持，并被邀请面对有意义的挑战时，他们会真正成长。" }
    ], valuesTitle: "我们帮助孩子练习的价值观", principlesTitle: "我们的学习设计方式", principles: ["有支持的挑战", "行动后的反思", "先承担责任再获得奖励", "通过练习建立自信"] },
    campCategories: [
      { title: "假期营地", age: "6-14岁", duration: "1-5天", overview: "结合户外游戏、创意项目与个人成长的高品质假期体验。", outcomes: ["友谊", "自信", "独立"] },
      { title: "周末营地", age: "8-15岁", duration: "2天", overview: "短期户外学习体验，帮助孩子建立团队感、规律感和独立意识。", outcomes: ["团队合作", "韧性", "规律"] },
      { title: "户外探险营", age: "10-16岁", duration: "3-5天", overview: "露营、导航、徒步和团队挑战，由经验丰富的导师带领。", outcomes: ["导航", "领导力", "解决问题"] },
      { title: "生活技能营", age: "9-16岁", duration: "1-3天", overview: "围绕烹饪、沟通、金钱意识和责任感的实用学习。", outcomes: ["烹饪", "金钱技能", "责任感"] }
    ],
    campsPage: { eyebrow: "营地", title: "不只是看护，而是有深度的假期与户外成长体验", body: "我们的营地围绕冒险、品格与实际能力设计，而不是普通托管。", pathwayTitle: "营地一天的结构", pathway: ["欢迎与破冰", "技能学习", "户外挑战", "复盘反思", "庆祝成长"] },
    studyTour: { eyebrow: "游学项目", title: "面向学生与学校团体的澳洲学习体验", body: "为国际学生、本地学生和学校团体设计，结合教育、文化、户外学习与领导力发展。", items: ["澳洲学校体验", "户外学习", "文化体验", "英语环境", "领导力活动", "寄宿家庭 / 住宿安排"], noteTitle: "建立文化自信与个人成长", noteBody: "学生将在英语环境中学习，体验澳洲学校生活，并通过户外与领导力活动建立独立性。" },
    detailedPrograms: [
      { title: "生活技能", intro: "帮助孩子在家庭、学校和社区中更独立的实用能力。", items: ["烹饪", "营养", "金钱技能", "沟通", "团队合作"], icon: programIcons[0] },
      { title: "户外技能", intro: "通过自然环境培养判断力、环境意识和共同责任。", items: ["露营", "导航", "解决问题", "环境意识"], icon: programIcons[1] },
      { title: "领导力", intro: "在导师支持下练习决策、服务他人和积极影响力。", items: ["责任感", "决策能力", "服务项目"], icon: programIcons[2] }
    ],
    programsPage: { eyebrow: "课程项目", title: "面向课堂之外的系统成长课程", body: "课程可以独立参加，也可以组合成长期成长路径，适合家庭、学生和学校团体。", outcomesTitle: "孩子会练习什么", outcomes: ["行动前计划", "清晰沟通", "冷静决策", "善意领导", "实际问题解决", "反思后的自信"] },
    faqs: [
      { question: "这是普通托管项目吗？", answer: "不是。项目是结构化教育体验，重点在品格、生活技能、领导力和户外学习。" },
      { question: "适合什么年龄？", answer: "项目通常面向小学和中学生，具体年龄范围会在每个营地或课程中说明。" },
      { question: "如何保证安全？", answer: "我们通过导师带队、合理师生比、风险规划、活动说明和适龄设计来管理安全。" },
      { question: "学校可以团体报名吗？", answer: "可以。学校可咨询定制户外教育、领导力或游学体验。" },
      { question: "有英文页面吗？", answer: "有。英文页面和简体中文页面已经分别准备，方便不同家庭浏览。" },
      { question: "课程可以定制吗？", answer: "可以。时长、活动组合和学习目标都可以根据家庭、学校或访问团体需求调整。" }
    ],
    faqPage: { eyebrow: "常见问题", title: "家庭和学校常问的问题" },
    contact: { eyebrow: "联系我们", title: "规划营地、课程或游学项目", body: "告诉我们你的需求，我们会协助设计适合孩子、家庭或学校团体的成长路径。", formTitle: "发送咨询", detailsTitle: "联系方式", fields: ["姓名", "邮箱", "感兴趣的项目", "留言"], button: "发送咨询" },
    testimonials: [
      { quote: "孩子回来后更沉稳，也更愿意承担责任。这不像普通假期项目，而是真正的成长体验。", name: "五年级学生家长" },
      { quote: "导师营造了非常尊重孩子的环境。我们的女儿在不被强迫的情况下变得更自信。", name: "七年级学生家长" },
      { quote: "项目让孩子练习了真实责任和实用技能，我们在家里马上看到了变化。", name: "六年级学生家长" }
    ],
    cta: { eyebrow: "开始成长旅程", title: "给孩子塑造未来的真实体验", body: "欢迎咨询假期营地、户外学习、领导力课程和游学项目。", button: "立即咨询" },
    footer: { explore: "浏览", contact: "联系", body: "通过户外探索、领导力训练和生活技能体验，帮助孩子自信成长。", location: "澳大利亚悉尼" }
  }
} as const;

export function getSiteContent(locale: Locale) {
  return siteContent[locale];
}

export const navItems = siteContent.en.nav;
export const programPreviews = siteContent.en.programPreviews;
export const whyChoose = siteContent.en.whyChoose;
export const values = siteContent.en.values;
export const campCategories = siteContent.en.campCategories;
export const testimonials = siteContent.en.testimonials;
export const studyTourItems = siteContent.en.studyTour.items;
export const detailedPrograms = siteContent.en.detailedPrograms;
export const faqs = siteContent.en.faqs;
