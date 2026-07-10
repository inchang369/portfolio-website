'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowRight,
  Sun,
  Moon,
  Terminal as TerminalIcon,
  Cpu,
  Database,
  Award,
  MapPin,
  GraduationCap,
  Code,
  Server,
  Send,
  ArrowUpRight,
  Activity,
  Zap,
  Check,
  Phone,
  Layers,
  FileCode2,
  Briefcase
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TiltCard } from '@/components/tilt-card'
import { ThreeCanvas } from '@/components/three-canvas'
import { sendContactMessage } from './actions'

function SakuraBackground() {
  const [petals, setPetals] = useState<Array<{ id: number; left: string; delay: string; duration: string; swayDelay: string }>>([])

  useEffect(() => {
    const newPetals = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${10 + Math.random() * 15}s`,
      swayDelay: `${Math.random() * 5}s`
    }))
    setPetals(newPetals)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="sakura-petal"
          style={{
            left: petal.left,
            animationName: 'fall, sway',
            animationDuration: `${petal.duration}, 6s`,
            animationTimingFunction: 'linear, ease-in-out',
            animationIterationCount: 'infinite, infinite',
            animationDelay: `${petal.delay}, ${petal.swayDelay}`
          }}
        />
      ))}
    </div>
  )
}

export default function Portfolio() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [activeExpTab, setActiveExpTab] = useState(0)

  // Terminal State
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'System initialized: Phork Soksan Portfolio CLI v1.0.0',
    'Type "help" to list available commands.',
    ''
  ])
  const terminalEndRef = useRef<HTMLDivElement>(null)

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Prevent hydration mismatches by mounting client-side
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [terminalLogs])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  // Handle Terminal CLI Commands
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const input = terminalInput.trim()
    const cmd = input.toLowerCase()
    if (!cmd) return

    let response: string[] = []
    switch (cmd) {
      case 'help':
        response = [
          'Available commands:',
          '  about       - Short summary of who I am',
          '  skills      - Key languages and backend frameworks',
          '  experience  - Interactive overview of work history',
          '  contact     - Details for reaching out to me',
          '  clear       - Clear the CLI log screen'
        ]
        break
      case 'about':
        response = [
          'Phork Soksan - Backend Developer Intern',
          'A tech-focused backend developer passionate about designing high-performance RESTful APIs, optimizing database schemas, and engineering scalable architectures.',
          'Currently based in Phnom Penh, collaborating at Smartserve System.'
        ]
        break
      case 'skills':
        response = [
          'Languages: JavaScript, TypeScript, Python, PHP, C#',
          'Backend Frameworks: NestJS, ASP.NET Core, Laravel, Node.js',
          'Databases: PostgreSQL, SQL Server, MongoDB',
          'Tools: Git, Postman, Docker, Linux'
        ]
        break
      case 'experience':
        response = [
          '1. Backend Developer @ Smartserve System (Sep 2025 - Present)',
          '   Stack: NestJS, PostgreSQL, REST API',
          '2. Full Stack Developer @ C.P. Cambodia Co.,Ltd (May 2025 - Aug 2025)',
          '   Stack: ASP.NET Core MVC, SQL Server',
          '3. Front-End Developer @ AI Study Buddy Project (Jan 2025 - Mar 2025)',
          '   Stack: NuxtJS, Vuetify'
        ]
        break
      case 'contact':
        response = [
          'Email: soksanphork@gmail.com',
          'Phone: +855 70 458 409',
          'GitHub: github.com/Soksan369',
          'LinkedIn: linkedin.com'
        ]
        break
      case 'clear':
        setTerminalLogs([])
        setTerminalInput('')
        return
      default:
        response = [`Command not found: "${input}". Type "help" to see available commands.`]
    }

    setTerminalLogs((prev) => [...prev, `soksan@backend-cli:~$ ${input}`, ...response, ''])
    setTerminalInput('')
  }

  // Handle Contact Form Submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill out all fields.')
      return
    }
    setIsSubmitting(true)
    
    try {
      const response = await sendContactMessage(contactForm.name, contactForm.email, contactForm.message)
      if (response.success) {
        toast.success(`Message sent successfully! Thanks for reaching out, ${contactForm.name}.`)
        setContactForm({ name: '', email: '', message: '' })
      } else {
        toast.error(response.message || 'Failed to send message.')
      }
    } catch (error) {
      toast.error('An unexpected error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const experiences = [
    {
      title: 'Backend Developer Intern',
      company: 'Smartserve System',
      period: 'Sep 2025 – Present',
      technologies: ['NestJS', 'PostgreSQL', 'REST API', 'TypeScript'],
      details: [
        'Developed and maintained backend services for a Smartserve system using NestJS.',
        'Implemented secure RESTful APIs for user authentication and data management.',
        'Improved system performance and scalability through optimized database queries and index design.'
      ]
    },
    {
      title: 'Full Stack Developer Intern',
      company: 'QSC Management System - C.P. Cambodia Co.,Ltd',
      period: 'May 2025 – Aug 2025',
      technologies: ['ASP.NET Core MVC', 'SQL Server', 'C#'],
      details: [
        'Designed and developed a Quality Control Management System for internal corporate usage.',
        'Built and integrated modules for quality tracking, reporting pipelines, and interactive data visualization.',
        'Collaborated with a cross-functional team to ensure software quality and user accessibility.'
      ]
    },
    {
      title: 'Front-End Developer',
      company: 'AI-Powered Study Buddy Project',
      period: 'Jan 2025 – Mar 2025',
      technologies: ['NuxtJS', 'Vuetify', 'Vue 3'],
      details: [
        'Built a responsive front-end interface for an AI-powered study platform.',
        'Integrated quiz, flashcard generators, and summary workflows.',
        'Focused on delivering smooth transitions and a modern responsive user experience.'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Falling Sakura Petals */}
      <SakuraBackground />

      {/* Dynamic Background Blurs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/15 rounded-full blur-[100px] pointer-events-none animate-blob" />
      <div className="absolute top-[40%] -left-40 w-96 h-96 bg-rose-400/10 rounded-full blur-[120px] pointer-events-none animate-blob-reverse" />
      <div className="absolute -bottom-40 right-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none animate-blob" />

      {/* Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] max-w-4xl bg-background/60 backdrop-blur-md border border-border/80 rounded-full py-3 px-4 md:px-6 flex justify-between items-center z-50 shadow-md">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
          <span className="font-mono font-bold tracking-tight text-lg text-primary">soksan.dev</span>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-primary transition-colors">About</button>
          <button onClick={() => scrollToSection('experience')} className="text-sm font-medium hover:text-primary transition-colors">Experience</button>
          <button onClick={() => scrollToSection('projects')} className="text-sm font-medium hover:text-primary transition-colors">Projects</button>
          <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-primary transition-colors">Contact</button>
        </div>
        <div className="flex items-center gap-3">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full bg-secondary hover:bg-muted text-foreground transition-all duration-300 border border-border"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-primary" />}
            </button>
          )}
          <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:opacity-90" onClick={() => scrollToSection('contact')}>
            Hire Me
          </Button>
        </div>
      </nav>

      {/* Main Bento Grid Content */}
      <main className="max-w-6xl mx-auto pt-28 pb-20 px-4 md:px-8 space-y-8">
        
        {/* HERO SECTION BENTO COMPONENT */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hero Welcome Card */}
          <TiltCard className="md:col-span-2 p-8 md:p-10 flex flex-col justify-between">
            <div className="space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for internships & roles
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-none">
                  Phork Soksan
                </h1>
                <h2 className="text-xl md:text-2xl text-primary font-medium tracking-tight">
                  Backend Developer Intern
                </h2>
              </div>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
                I design, build, and optimize high-performance backend systems. Specializing in **RESTful APIs**, database design, and robust server logic using **NestJS**, **ASP.NET Core**, and **Laravel**.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-8 z-10">
              <Button onClick={() => scrollToSection('contact')} className="rounded-full bg-primary text-primary-foreground hover:opacity-95 shadow-md">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-full hover:bg-secondary" onClick={() => window.open('https://github.com/Soksan369', '_blank')}>
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
              <div className="flex items-center gap-3 ml-auto">
                <Link href="https://github.com/Soksan369" target="_blank" className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border">
                  <Github className="h-4 w-4" />
                </Link>
                <Link href="mailto:soksanphork@gmail.com" className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border">
                  <Mail className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </TiltCard>

          {/* Profile Photo / Info Card */}
          <TiltCard className="p-6 flex flex-col justify-between items-center text-center">
            <div className="w-full relative h-60 rounded-2xl border border-border overflow-hidden mb-6 shadow-inner">
              <Image
                src="/profile-picture-v2.png"
                alt="Phork Soksan Profile"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
            <div className="w-full space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <GraduationCap className="h-4 w-4 text-primary shrink-0" />
                <span>Cambodia Academy of Digital Technology (CADT)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Phnom Penh, Cambodia</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="truncate">soksanphork@gmail.com</span>
              </div>
            </div>
          </TiltCard>
        </section>

        {/* INTERACTIVE CLI TERMINAL & TECHNICAL STACK */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Terminal CLI Card */}
          <TiltCard className="md:col-span-2 p-6 font-mono text-sm flex flex-col justify-between min-h-[350px] shadow-lg">
            {/* Terminal Header */}
            <div className="flex justify-between items-center border-b border-border/80 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <TerminalIcon className="h-3.5 w-3.5" />
                soksan@backend-cli: ~
              </span>
              <div className="w-12" />
            </div>

            {/* Terminal Scroll Console */}
            <div className="flex-1 overflow-y-auto max-h-[220px] space-y-2 pr-2 text-primary">
              {terminalLogs.map((log, index) => (
                <div key={index} className="whitespace-pre-wrap break-all md:break-words leading-relaxed text-xs">
                  {log.startsWith('soksan@backend-cli') ? (
                    <span>
                      <span className="text-primary-foreground font-semibold">soksan@backend-cli</span>
                      <span className="text-muted-foreground">:~$</span> {log.slice(log.indexOf('$') + 1)}
                    </span>
                  ) : log.startsWith('>') ? (
                    <span className="text-cyan-400 font-semibold">{log}</span>
                  ) : (
                    <span className="text-foreground/90">{log}</span>
                  )}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2 border-t border-border/80 pt-4 mt-4">
              <span className="text-primary-foreground font-semibold shrink-0">soksan@backend-cli</span>
              <span className="text-muted-foreground shrink-0">:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type 'help', 'skills', or 'experience'..."
                className="flex-1 bg-transparent border-0 outline-none text-foreground caret-primary focus:ring-0 p-0 text-xs text-primary"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </TiltCard>

          {/* Technical Skills Card */}
          <TiltCard className="p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tight">Technical Stack</h3>
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div className="space-y-4">
                {/* Stack Group 1 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5 text-primary" />
                    Backend Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['NestJS', 'ASP.NET Core', 'Laravel', 'Node.js'].map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/25 transition-all">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stack Group 2 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Database className="h-3.5 w-3.5 text-primary" />
                    Databases
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['PostgreSQL', 'SQL Server', 'MongoDB'].map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/25 transition-all">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stack Group 3 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Code className="h-3.5 w-3.5 text-primary" />
                    Frontend & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['NuxtJS', 'React', 'Vue 3', 'Tailwind', 'Git'].map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/25 transition-all">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border/80 mt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                Problem Solver
              </span>
              <span className="flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Clean Code
              </span>
            </div>
          </TiltCard>
        </section>

        {/* WORK EXPERIENCE INTERACTIVE SWITCHER */}
        <section id="experience" className="glass-card rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-border/80 pb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Work Experience</h2>
              <p className="text-sm text-muted-foreground">Detailed summary of my developer path</p>
            </div>
            <Briefcase className="h-6 w-6 text-primary hidden md:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Tabs List */}
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none border-b md:border-b-0 md:border-r border-border/80 pr-0 md:pr-4 shrink-0">
              {experiences.map((exp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExpTab(idx)}
                  className={`px-4 py-3 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap text-left transition-all flex items-center gap-2 w-full ${
                    activeExpTab === idx
                      ? 'bg-primary/10 text-primary border-l-2 border-primary md:translate-x-1'
                      : 'hover:bg-secondary/50 text-muted-foreground'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${activeExpTab === idx ? 'bg-primary animate-pulse' : 'bg-transparent'}`} />
                  {exp.company.split(' - ')[0]}
                </button>
              ))}
            </div>

            {/* Active Experience Panel */}
            <div className="md:col-span-3 space-y-6 min-h-[220px] transition-all duration-300">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">
                    {experiences[activeExpTab].title}
                  </h3>
                  <p className="text-base text-primary font-medium">{experiences[activeExpTab].company}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-secondary border border-border text-xs text-muted-foreground whitespace-nowrap self-start">
                  {experiences[activeExpTab].period}
                </span>
              </div>

              <ul className="space-y-3">
                {experiences[activeExpTab].details.map((detail, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex gap-3 leading-relaxed">
                    <span className="text-primary mt-1 text-base">›</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4">
                {experiences[activeExpTab].technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STATS & METRICS COMPONENT */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Metric Card 1 */}
          <TiltCard className="p-6 flex items-center gap-4 hover:border-primary/30">
            <div className="p-4 rounded-2xl bg-primary/10 text-primary">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold font-mono">99.9%</div>
              <div className="text-xs text-muted-foreground">API Latency Target & Uptime</div>
            </div>
          </TiltCard>

          {/* Metric Card 2 */}
          <TiltCard className="p-6 flex items-center gap-4 hover:border-primary/30">
            <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400">
              <FileCode2 className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold font-mono">4+</div>
              <div className="text-xs text-muted-foreground">Core Backend Projects</div>
            </div>
          </TiltCard>

          {/* 3D WebGL Canvas Card */}
          <TiltCard className="p-6 flex flex-col justify-between hover:border-primary/30 overflow-hidden md:col-span-1 min-h-[280px]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h4 className="text-sm font-bold tracking-tight">System Graph</h4>
                <p className="text-xs text-muted-foreground">Interactive 3D node lattice</p>
              </div>
              <Activity className="h-4 w-4 text-primary animate-pulse" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <ThreeCanvas />
            </div>
          </TiltCard>
        </section>

        {/* FEATURED PROJECTS BENTO SECTION */}
        <section id="projects" className="space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-sm text-muted-foreground">Backend infrastructure & Fullstack systems</p>
            </div>
            <Award className="h-6 w-6 text-primary" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Smartserve System Backend',
                description: 'A comprehensive backend system for smart service coordination. Built using NestJS and PostgreSQL, implementing user authentication, secure REST APIs, and query index performance tunes.',
                technologies: ['NestJS', 'PostgreSQL', 'TypeScript', 'REST API'],
                link: 'https://github.com/Soksan369',
                icon: Server
              },
              {
                title: 'QSC Quality Management System',
                description: 'Quality Control Management System developed for internal company data analytics. Engineered with ASP.NET Core MVC and SQL Server for structured reporting and visualization dashboards.',
                technologies: ['ASP.NET Core', 'SQL Server', 'C#', 'MVC'],
                link: 'https://github.com/Soksan369',
                icon: Database
              },
              {
                title: 'AI-Powered Study Platform',
                description: 'Responsive study portal integrated with microservices for quiz rendering, flashcard generation, and summaries using generative AI APIs. Styled using NuxtJS and Vuetify.',
                technologies: ['NuxtJS', 'Vuetify', 'Vue 3', 'Tailwind'],
                link: 'https://github.com/Soksan369',
                icon: Cpu
              },
              {
                title: 'RESTful API Services Engine',
                description: 'Modular API server architecture built to handle user validation, file upload operations, and JWT authorizations using Node.js, Express, and MongoDB.',
                technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'],
                link: 'https://github.com/Soksan369',
                icon: Code
              }
            ].map((project, idx) => {
              const ProjectIcon = project.icon
              return (
                <TiltCard
                  key={idx}
                  className="p-6 md:p-8 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="p-3 rounded-2xl bg-secondary border border-border text-primary">
                        <ProjectIcon className="h-5 w-5" />
                      </div>
                      <Link href={project.link} target="_blank" className="p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowUpRight className="h-5 w-5" />
                      </Link>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border/80 mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs rounded-md bg-secondary text-muted-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </section>

        {/* CONTACT & CORRESPONDENCE COMPONENT */}
        <section id="contact" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Quick Info Contact Card */}
          <TiltCard className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight">Let's Collaborate</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                I'm always interested in discussing development opportunities, backend architecture challenges, or tech internships. Feel free to shoot a line!
              </p>
              
              <div className="space-y-4">
                <a href="mailto:soksanphork@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <div className="p-2 rounded-lg bg-secondary border border-border text-primary">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span>soksanphork@gmail.com</span>
                </a>
                <a href="tel:+85570458409" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <div className="p-2 rounded-lg bg-secondary border border-border text-primary">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span>+855 70 458 409</span>
                </a>
              </div>
            </div>

            <div className="pt-8">
              <div className="flex gap-4">
                <Link href="https://github.com/Soksan369" target="_blank" className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground border border-border transition-all">
                  <Github className="h-4 w-4" />
                </Link>
                <Link href="https://linkedin.com" target="_blank" className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground border border-border transition-all">
                  <Linkedin className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </TiltCard>

          {/* Dynamic Contact Form Card */}
          <TiltCard className="md:col-span-2 p-6 md:p-8">
            <h3 className="text-xl font-bold tracking-tight mb-6">Send me a Message</h3>
            
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-muted-foreground">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground text-sm outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-muted-foreground">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground text-sm outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-muted-foreground">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Hey, I'd like to collaborate on..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground text-sm outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-primary text-primary-foreground hover:opacity-95 shadow-md">
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </TiltCard>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/80 py-8 px-4 md:px-8 bg-background/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Phork Soksan. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="https://github.com/Soksan369" target="_blank" className="hover:text-primary transition-colors">GitHub</Link>
            <Link href="https://linkedin.com" className="hover:text-primary transition-colors">LinkedIn</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
