'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Github, Linkedin, Mail, ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Portfolio() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Soksan</div>
          <div className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-balance">
                Phork Soksan
              </h1>
              <h2 className="text-2xl md:text-3xl text-primary font-light">
                Backend Developer Intern
              </h2>
              <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                I'm a passionate backend developer with experience in building modern web
                applications using ASP.NET Core, NestJS, and Laravel.
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-primary-foreground hover:opacity-90"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open('https://github.com/Soksan369', '_blank')}
              >
                GitHub
              </Button>
            </div>

            <div className="flex gap-6 pt-4">
              <Link
                href="https://github.com/Soksan369"
                target="_blank"
                className="p-3 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="p-3 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:soksanphork@gmail.com"
                className="p-3 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="relative h-96 rounded-2xl border border-border overflow-hidden group">
            <Image
              src="/profile-picture.jpg"
              alt="Phork Soksan - Backend Developer"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-2">About</h2>
            <div className="h-1 w-24 bg-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a Backend Developer Intern at Cambodia Academy of Digital Technology,
                passionate about solving problems and creating efficient solutions that improve user experience.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With hands-on experience in building RESTful APIs, optimizing database queries,
                and designing scalable systems, I enjoy the challenge of turning complex requirements
                into clean, maintainable code.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, I enjoy learning new technologies, solving algorithmic problems,
                and collaborating with cross-functional teams to deliver high-quality software.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors">
                <h3 className="text-xl font-semibold mb-4 text-primary">Languages</h3>
                <div className="flex flex-wrap gap-3">
                  {['JavaScript', 'Python', 'PHP', 'C#'].map((lang) => (
                    <span
                      key={lang}
                      className="px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/20"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors">
                <h3 className="text-xl font-semibold mb-4 text-primary">Soft Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {['Problem Solving', 'Teamwork', 'Communication'].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-2">Experience</h2>
            <div className="h-1 w-24 bg-primary rounded-full"></div>
          </div>

          <div className="space-y-8">
            {[
              {
                title: 'Backend Developer',
                company: 'Smartserve System',
                period: 'Sep 2025 – Present',
                technologies: ['NestJS', 'PostgreSQL', 'REST API'],
                description: [
                  'Developed and maintained backend services for a Smartserve system using NestJS.',
                  'Implemented secure RESTful APIs for user and data management.',
                  'Improved system performance and scalability through optimized database queries.',
                ],
              },
              {
                title: 'Full Stack Developer',
                company: 'QSC Management System - C.P. Cambodia Co.,Ltd',
                period: 'May 2025 – Aug 2025',
                technologies: ['ASP.NET Core MVC', 'SQL Server'],
                description: [
                  'Designed and developed a Quality Control Management System for internal company use.',
                  'Built and integrated modules for quality tracking, reporting, and data visualization.',
                  'Collaborated with a cross-functional team to ensure high software quality and usability.',
                ],
              },
              {
                title: 'Front-End Developer',
                company: 'AI-Powered Study Buddy Project',
                period: 'Jan 2025 – Mar 2025',
                technologies: ['NuxtJS', 'Vuetify'],
                description: [
                  'Built a responsive front-end interface for an AI-powered study platform.',
                  'Integrated quiz, flashcard, and summary generation features.',
                  'Focused on delivering a smooth and engaging user experience.',
                ],
              },
            ].map((job, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-colors hover:shadow-lg"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-primary mb-1">{job.title}</h3>
                    <p className="text-lg text-muted-foreground">{job.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap">{job.period}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {job.description.map((desc, i) => (
                    <li key={i} className="text-muted-foreground flex gap-3">
                      <span className="text-primary mt-1">›</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-2">Featured Projects</h2>
            <div className="h-1 w-24 bg-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Smartserve System',
                description:
                  'A comprehensive backend system for managing smart services with secure APIs and optimized database queries.',
                technologies: ['NestJS', 'PostgreSQL', 'REST API', 'TypeScript'],
                link: 'https://github.com/Soksan369',
              },
              {
                title: 'QSC Management System',
                description:
                  'Quality Control Management System with features for tracking, reporting, and data visualization.',
                technologies: ['ASP.NET Core', 'SQL Server', 'MVC'],
                link: 'https://github.com/Soksan369',
              },
              {
                title: 'AI-Powered Study Platform',
                description:
                  'Modern study platform with quiz, flashcard, and AI-powered summary generation features.',
                technologies: ['NuxtJS', 'Vuetify', 'Vue 3'],
                link: 'https://github.com/Soksan369',
              },
              {
                title: 'RESTful API Services',
                description:
                  'Secure and scalable REST APIs for user management and data operations with proper authentication.',
                technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'],
                link: 'https://github.com/Soksan369',
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.link}
                  target="_blank"
                  className="mt-6 inline-flex items-center text-primary hover:gap-2 transition-all"
                >
                  View on GitHub <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-2">Technical Skills</h2>
            <div className="h-1 w-24 bg-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: 'Backend Frameworks',
                skills: ['NestJS', 'ASP.NET Core', 'Laravel', 'Node.js'],
              },
              {
                category: 'Databases',
                skills: ['PostgreSQL', 'SQL Server', 'MongoDB'],
              },
              {
                category: 'Frontend',
                skills: ['NuxtJS', 'React', 'Vue 3', 'Tailwind CSS'],
              },
            ].map((skillGroup, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-colors"
              >
                <h3 className="text-xl font-semibold text-primary mb-6">{skillGroup.category}</h3>
                <ul className="space-y-3">
                  {skillGroup.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="h-2 w-2 rounded-full bg-primary"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 md:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out if you'd like to collaborate or chat!
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
            <a href="mailto:soksanphork@gmail.com">
              <Button className="bg-primary text-primary-foreground hover:opacity-90">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </Button>
            </a>
            <a href="https://github.com/Soksan369" target="_blank">
              <Button variant="outline">
                <Github className="mr-2 h-4 w-4" />
                GitHub Profile
              </Button>
            </a>
            <a href="tel:+85570458409">
              <Button variant="outline">
                <span className="mr-2">📞</span>
                +855 70 458 409
              </Button>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://github.com/Soksan369"
              target="_blank"
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary transition-all hover:shadow-lg"
            >
              <Github className="h-8 w-8 mb-3 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-sm text-muted-foreground">Check out my projects</p>
            </a>
            <a
              href="mailto:soksanphork@gmail.com"
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary transition-all hover:shadow-lg"
            >
              <Mail className="h-8 w-8 mb-3 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">soksanphork@gmail.com</p>
            </a>
            <a
              href="tel:+85570458409"
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary transition-all hover:shadow-lg"
            >
              <div className="text-2xl mb-3">📞</div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground">+855 70 458 409</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>© 2025 Phork Soksan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
