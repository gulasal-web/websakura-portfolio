"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Globe,
  Bot,
  Sparkles,
  Brain,
  Phone,
  Send,
  Instagram,
  ExternalLink,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Briefcase,
  Clock,
  MapPin,
  Award,
  Folder,
  Layers,
} from "lucide-react"
import Image from "next/image"
import { projects } from "@/data/projects"

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[120px]"
        animate={{ x: [0, 150, 0], y: [0, 80, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "5%", left: "5%" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-pink-600/15 blur-[100px]"
        animate={{ x: [0, -120, 0], y: [0, 150, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "40%", right: "10%" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[80px]"
        animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "10%", left: "20%" }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full bg-violet-500/10 blur-[80px]"
        animate={{ x: [0, -80, 0], y: [0, 120, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "60%", left: "60%" }}
      />
    </div>
  )
}

function GlassCard({
  children,
  className = "",
  hover3D = false,
}: {
  children: React.ReactNode
  className?: string
  hover3D?: boolean
}) {
  const baseClasses = "backdrop-blur-3xl bg-white/5 border border-white/10 rounded-3xl shadow-[0_0_50px_-12px_rgba(168,85,247,0.4)]"
  
  if (hover3D) {
    return (
      <motion.div
        className={`${baseClasses} ${className}`}
        whileHover={{ 
          scale: 1.02, 
          rotateX: 2, 
          rotateY: -2,
          boxShadow: "0 0 80px -12px rgba(168,85,247,0.6)"
        }}
        transition={{ duration: 0.3 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    )
  }
  
  return (
    <div className={`${baseClasses} ${className}`}>
      {children}
    </div>
  )
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#bosh-sahifa", label: "Bosh sahifa" },
    { href: "#men-haqimda", label: "Men haqimda" },
    { href: "#loyihalar", label: "Loyihalar" },
    { href: "#faq", label: "FAQ" },
    { href: "#boglanish", label: "Bog'lanish" },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-4 md:mx-8 rounded-2xl transition-all duration-500 ${scrolled ? "backdrop-blur-3xl bg-white/5 border border-white/10 shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)]" : ""}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                WebSakura
              </span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mx-4 mt-2 rounded-2xl backdrop-blur-3xl bg-white/5 border border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function CounterAnimation({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (hasAnimated) return
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true)
          let start = 0
          const duration = 2000
          const increment = target / (duration / 16)
          
          const timer = setInterval(() => {
            start += increment
            if (start >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    
    const element = document.getElementById(`counter-${target}`)
    if (element) observer.observe(element)
    
    return () => observer.disconnect()
  }, [target, hasAnimated])

  return (
    <span id={`counter-${target}`}>
      {count}{suffix}
    </span>
  )
}

function HeroSection() {
  const floatingSkills = [
    { name: "React", delay: 0, position: { top: "5%", left: "15%" } },
    { name: "AI/ML", delay: 0.5, position: { top: "15%", right: "10%" } },
    { name: "Next.js", delay: 1, position: { bottom: "20%", right: "15%" } },
    { name: "Tailwind", delay: 1.5, position: { bottom: "10%", left: "20%" } },
  ]

  return (
    <section id="bosh-sahifa" className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1 className="text-[15vw] md:text-[12vw] font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-purple-500/10 to-transparent leading-none">
          GULASAL
        </h1>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto w-48 h-48 md:w-64 md:h-64 mb-8"
        >
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-purple-500/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -inset-4 rounded-full border border-pink-500/20"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -inset-8 rounded-full border border-cyan-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-2xl" />
          <div className="relative w-full h-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 p-1 shadow-[0_0_60px_rgba(168,85,247,0.5)]">
            <div className="w-full h-full rounded-full bg-[#020617] flex items-center justify-center overflow-hidden">
              <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                GA
              </span>
            </div>
          </div>

          {floatingSkills.map((skill) => (
            <motion.span
              key={skill.name}
              className="absolute px-4 py-2 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 text-sm text-white font-medium shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              style={skill.position}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
              transition={{
                opacity: { delay: skill.delay, duration: 0.5 },
                scale: { delay: skill.delay, duration: 0.5 },
                y: { delay: skill.delay + 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              {skill.name}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 text-sm font-medium mb-6">
            2008-yilda tug&apos;ilgan innovatsion dasturchi
          </span>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Abdulaxatova Gulasal
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-white/60 mb-8">
            Full-stack Developer & Creative Designer
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="#loyihalar"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(168,85,247,0.6)]"
            >
              <span className="relative z-10">Loyihalarni ko&apos;rish</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="https://t.me/abduvakhobvna_25"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-purple-500/50 rounded-2xl font-semibold text-purple-300 hover:bg-purple-500/10 hover:border-purple-400 transition-all duration-300"
            >
              <Send className="w-5 h-5" />
              Telegram
            </a>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="https://instagram.com/gulasal_digital"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300"
            >
              <Instagram className="w-6 h-6 text-white/70" />
            </a>
            <a
              href="https://t.me/abduvakhobvna_25"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300"
            >
              <Send className="w-6 h-6 text-white/70" />
            </a>
            <a
              href="https://t.me/websakura_code"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300"
            >
              <Layers className="w-6 h-6 text-white/70" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BentoSection() {
  const techStack = [
    { icon: "⚛️", name: "React" },
    { icon: "📱", name: "Next.js" },
    { icon: "🎨", name: "Tailwind" },
    { icon: "🤖", name: "AI/ML" },
    { icon: "⚡", name: "TypeScript" },
    { icon: "🗄️", name: "Node.js" },
  ]

  return (
    <section id="men-haqimda" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Men haqimda
          </span>
        </motion.h2>
        <motion.p
          className="text-white/60 text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Raqamli dunyoda yangi imkoniyatlar yaratuvchi
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          <motion.div
            className="md:col-span-2 lg:row-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-semibold text-white mb-4">
                Salom, men Gulasal!
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                2008-yilda tug&apos;ilgan, yoshligimdan beri texnologiyaga qiziqaman. 
                1 yildan ortiq davomiy o&apos;rganish va amaliyot natijasida professional darajaga yetdim.
              </p>
              <p className="text-white/70 leading-relaxed">
                Men zamonaviy veb-saytlar, Telegram botlari va stikerlar yaratish, 
                hamda AI yechimlarini integratsiya qilish bo&apos;yicha mutaxassisman.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 h-full flex flex-col items-center justify-center text-center hover:border-purple-500/30 transition-all duration-300">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-3">
                <Clock className="w-7 h-7 text-purple-400" />
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                <CounterAnimation target={1} suffix="+" />
              </p>
              <p className="text-white/60 text-sm mt-1">Yillik tajriba</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 h-full flex flex-col items-center justify-center text-center hover:border-purple-500/30 transition-all duration-300">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-3">
                <Briefcase className="w-7 h-7 text-purple-400" />
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                <CounterAnimation target={10} suffix="+" />
              </p>
              <p className="text-white/60 text-sm mt-1">Loyihalar</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 h-full flex flex-col items-center justify-center text-center hover:border-purple-500/30 transition-all duration-300">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-3">
                <Award className="w-7 h-7 text-purple-400" />
              </div>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                <CounterAnimation target={5} suffix="+" />
              </p>
              <p className="text-white/60 text-sm mt-1">Sertifikatlar</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 h-full flex flex-col items-center justify-center text-center hover:border-purple-500/30 transition-all duration-300">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-3">
                <MapPin className="w-7 h-7 text-purple-400" />
              </div>
              <p className="text-lg font-bold text-white leading-snug">Denov tumani</p>
              <p className="text-white/60 text-xs mt-2 leading-relaxed">
                Surxondaryo viloyati, Gulzor ko&apos;chasi, Lolazor mahallasi
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            className="md:col-span-2 lg:col-span-4 md:row-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 md:p-8 h-full min-h-[280px] w-full">
              <h4 className="text-white font-semibold mb-5">Texnologiyalar</h4>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 w-full">
                {techStack.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    className="flex flex-col items-center justify-center min-w-0 w-full p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-2xl md:text-3xl mb-2">{tech.icon}</span>
                    <span className="text-white/70 text-xs sm:text-sm text-center">{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PortfolioSection() {
  return (
    <section className="py-20 px-4" id="loyihalar">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Loyihalar
          </span>
        </motion.h2>
        <motion.p
          className="text-white/60 text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Veb-saytlar va yaqinda yaratilgan stikerlar
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6" style={{ perspective: "1000px" }}>
          {projects.map((project, idx) => {
            const Icon = project.icon
            const isStickers = Boolean(project.images?.length)

            return (
            <motion.div
              key={project.id}
              className={isStickers ? "md:col-span-2" : undefined}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard hover3D={!isStickers} className="p-8 h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-white/50 hover:text-purple-400" />
                    </a>
                  )}
                </div>
                
                <span className="text-xs font-medium text-pink-400 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-2xl font-semibold text-white mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {isStickers && project.images && (
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    {project.images.map((image) => (
                      <div
                        key={image.src}
                        className="relative aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-contain p-2"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs rounded-full bg-white/5 text-white/70 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <a
                  href={project.link ?? "https://t.me/abduvakhobvna_25"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl text-purple-300 text-sm font-medium hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300"
                >
                  {isStickers ? "Buyurtma berish" : "Batafsil"}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GlassCard>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Loyiha qancha vaqtda tayyor bo'ladi?",
      answer: "Oddiy veb-saytlar 3-5 kun ichida, murakkab loyihalar 1-2 hafta ichida tayyor bo'ladi. Stiker paketlari odatda 2-3 kun ichida yaratiladi.",
    },
    {
      question: "To'lov qanday amalga oshiriladi?",
      answer: "To'lov Click, Payme yoki naqd pul orqali amalga oshiriladi. Katta loyihalarda 50% oldindan to'lov talab qilinadi.",
    },
    {
      question: "Loyihaga o'zgartirishlar kiritish mumkinmi?",
      answer: "Ha, loyiha davomida 2 ta bepul tahrir imkoniyati mavjud. Qo'shimcha o'zgartirishlar alohida kelishiladi.",
    },
    {
      question: "Texnik yordam beriladi mi?",
      answer: "Ha, loyiha topshirilgandan so'ng 1 oy davomida bepul texnik yordam ko'rsatiladi.",
    },
  ]

  return (
    <section className="py-20 px-4" id="faq">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Ko&apos;p so&apos;raladigan savollar
          </span>
        </motion.h2>
        <motion.p
          className="text-white/60 text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Savollaringizga javoblar
        </motion.p>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className={`overflow-hidden transition-all duration-500 ${openIndex === idx ? "shadow-[0_0_60px_-12px_rgba(168,85,247,0.5)]" : ""}`}>
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <span className="text-white font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-purple-400 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="h-px bg-gradient-to-r from-purple-500/50 to-pink-500/50 mb-4" />
                        <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="py-20 px-4" id="boglanish">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Bog&apos;lanish
          </span>
        </motion.h2>
        <motion.p
          className="text-white/60 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Yangi loyiha boshlashga tayyormisiz?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <GlassCard className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <a
                href="tel:+998884652508"
                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
              >
                <Phone className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-white/50 text-sm mb-1">Telefon</span>
                <span className="text-white font-medium text-sm">+998 88 465 25 08</span>
              </a>
              
              <a
                href="https://t.me/abduvakhobvna_25"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
              >
                <Send className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-white/50 text-sm mb-1">Telegram</span>
                <span className="text-white font-medium text-sm">@abduvakhobvna_25</span>
              </a>
              
              <a
                href="https://instagram.com/gulasal_digital"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
              >
                <Instagram className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-white/50 text-sm mb-1">Instagram</span>
                <span className="text-white font-medium text-sm">@gulasal_digital</span>
              </a>
              
              <a
                href="https://t.me/websakura_code"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
              >
                <Layers className="w-8 h-8 text-purple-400 mb-3" />
                <span className="text-white/50 text-sm mb-1">Telegram Kanal</span>
                <span className="text-white font-medium text-sm">@websakura_code</span>
              </a>
            </div>

            <a
              href="https://t.me/abduvakhobvna_25"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-semibold text-white text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_80px_rgba(168,85,247,0.6)]"
            >
              <span className="relative z-10">Loyiha boshlash</span>
              <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              WebSakura
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/gulasal_digital"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
            >
              <Instagram className="w-5 h-5 text-white/70" />
            </a>
            <a
              href="https://t.me/abduvakhobvna_25"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
            >
              <Send className="w-5 h-5 text-white/70" />
            </a>
            <a
              href="https://t.me/websakura_code"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
            >
              <Layers className="w-5 h-5 text-white/70" />
            </a>
            <a
              href="tel:+998884652508"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all duration-300"
            >
              <Phone className="w-5 h-5 text-white/70" />
            </a>
          </div>

          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Gulasal. Made with love
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white overflow-hidden">
      <FloatingOrbs />
      <Navbar />
      <HeroSection />
      <BentoSection />
      <PortfolioSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
