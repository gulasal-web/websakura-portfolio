import { Globe, Sparkles } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  id: number
  title: string
  description: string
  category: string
  icon: LucideIcon
  tags: string[]
  link?: string
  images?: ProjectImage[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Gul do'koni veb-sayti & Branding",
    description: "Zamonaviy dizayn va to'liq brending xizmatlari bilan yaratilgan chiroyli gul do'koni veb-sayti.",
    category: "Veb-sayt",
    icon: Globe,
    tags: ["React", "Tailwind", "Branding"],
    link: "https://denov-flowers.lovable.app/",
  },
  {
    id: 2,
    title: "Sartaroshxona sayti",
    description: "Professional sartaroshxona uchun zamonaviy va responsive veb-sayt loyihasi.",
    category: "Veb-sayt",
    icon: Globe,
    tags: ["Next.js", "UI/UX", "Responsive"],
    link: "https://bro-salon.vercel.app",
  },
  {
    id: 3,
    title: "Yaqinda qilingan stikerlar",
    description: "Telegram va bizneslar uchun maxsus dizayn qilingan stiker to'plamlari.",
    category: "Stiker",
    icon: Sparkles,
    tags: ["Telegram", "Branding", "Dizayn"],
    images: [
      { src: "/stickers/denau-flowers.png", alt: "Denau Flowers stikeri" },
      { src: "/stickers/gulasal-developer.png", alt: "Gulasal dasturchi stikeri" },
    ],
  },
]
