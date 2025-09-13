"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {["intro", "experience", "education", "connect"].map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                activeSection === section ? "bg-primary" : "bg-muted-foreground/30 hover:bg-primary/60"
              }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => { sectionsRef.current[0] = el }}
          className="min-h-screen flex items-center opacity-0"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">ABHIJIT RAMESH / 2025</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  Abhijit
                  <br />
                  <span className="text-primary">Ramesh</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Strategic consultant at SASA Engineering, specializing in transforming complex infrastructure challenges into
                  <span className="text-primary"> smart, data-driven solutions</span>.
                  Bridging the worlds of
                  <span className="text-primary"> business strategy</span>,
                  <span className="text-primary"> advanced analytics</span>, and
                  <span className="text-primary"> engineering innovation</span> to build smarter cities and infrastructure.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    Open to exciting opportunities
                  </div>
                  <div>Bangalore, India</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">CURRENT ROLE</div>
                <div className="space-y-2">
                  <div className="text-foreground">Senior Consultant & Business Analyst</div>
                  <div className="text-muted-foreground">@ SASA Engineering - Smart Architecture & Structural Analytics</div>
                  <div className="text-xs text-muted-foreground">2020 — Present</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">EXPERTISE</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Business Analysis",
                    "Strategic Planning",
                    "Process Optimization",
                    "Data Analytics",
                    "Project Management",
                    "Smart Infrastructure",
                    "Engineering Consulting",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-primary/50 hover:text-primary transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="experience"
          ref={(el) => { sectionsRef.current[1] = el }}
          className="min-h-screen py-20 sm:py-32"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Experience</h2>
              <div className="text-sm text-muted-foreground font-mono">2020 — 2025</div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "2025",
                  role: "Lead Business Analyst",
                  company: "SASA Engineering",
                  description:
                    "Led strategic analysis for SASA&apos;s expansion into smart city infrastructure projects. Developed comprehensive business intelligence frameworks that identified ₹2.5M in new revenue opportunities and optimized project delivery processes, resulting in 35% improvement in operational efficiency for smart infrastructure solutions.",
                  tech: ["Strategic Planning", "Market Analysis", "Process Mapping"],
                },
                {
                  year: "2025",
                  role: "Executive Committee Member",
                  company: "The Finance and Economics Society of NSUT",
                  description:
                    "Leading strategic initiatives and academic programs for NSUT's premier finance society. Organized industry networking events and mentored 200+ students in business development and financial analysis.",
                  tech: ["Leadership", "Event Management", "Academic Planning"],
                },
                {
                  year: "2025",
                  role: "Founders Office Intern",
                  company: "CrackTheory",
                  description:
                    "Contributed to strategic operations at an edtech startup's founders office. Analyzed market trends and supported product roadmap development, directly impacting user acquisition strategies.",
                  tech: ["Research Skills", "Strategic Thinking", "Business Development"],
                },
                {
                  year: "2025",
                  role: "Internshala Student Partner",
                  company: "Internshala",
                  description:
                    "Managed student partnerships and internship programs for India's largest internship platform. Facilitated 500+ student-company connections and improved placement success rates by 25%.",
                  tech: ["Partnership Management", "Student Engagement", "Program Coordination"],
                },
                {
                  year: "2025",
                  role: "Forward Program Member",
                  company: "McKinsey & Company",
                  description:
                    "Selected for McKinsey's prestigious Forward Program. Gained deep insights into global consulting methodologies, problem-solving frameworks, and leadership development.",
                  tech: ["Consulting", "Strategic Analysis", "Problem Solving"],
                },
                {
                  year: "2025",
                  role: "Intern",
                  company: "Arvora",
                  description:
                    "Supported business operations and strategic initiatives at a leading HR tech company. Contributed to process optimization and data-driven decision making frameworks.",
                  tech: ["Business Operations", "Strategic Planning", "Project Support"],
                }
              ].map((project, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-primary transition-colors duration-500">
                      {project.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{project.role}</h3>
                      <div className="text-muted-foreground">{project.company}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{project.description}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-muted-foreground rounded border border-transparent group-hover:border-primary/30 group-hover:text-primary transition-colors duration-500"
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

        <section
          id="education"
          ref={(el) => { sectionsRef.current[2] = el }}
          className="min-h-screen py-20 sm:py-32"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Education</h2>
              <div className="text-sm text-muted-foreground font-mono">2010 — 2028</div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "2024",
                  degree: "Bachelor of Technology - BTech",
                  field: "Computer Science Engineering (with specialisation in Data Science)",
                  institution: "Netaji Subhas Institute of Technology",
                  location: "New Delhi, India",
                  description:
                    "Pursuing BTech in Computer Science with Data Science specialization at India's premier engineering institute. Mastering advanced algorithms, machine learning, big data analytics, and full-stack development. Active in research projects and technical competitions.",
                  achievements: ["Data Science Specialization", "Technical Excellence", "Research Oriented"],
                  gpa: "In Progress",
                },
                {
                  year: "2010",
                  degree: "High School Diploma",
                  field: "PCM + Comp Sci",
                  institution: "Mount Carmel School, Dwarka",
                  location: "New Delhi, India",
                  description:
                    "Excelled in CBSE curriculum with distinction in Physics, Chemistry, Mathematics, and Computer Science. Developed strong analytical foundation and programming skills that formed the basis for engineering education.",
                  achievements: ["CBSE Class XII - 95%", "PCM + Computer Science", "Academic Excellence"],
                  gpa: "95%",
                },
              ].map((edu, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-primary/30 transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-primary transition-colors duration-500">
                      {edu.year}
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{edu.degree}</h3>
                      <div className="text-muted-foreground">{edu.field}</div>
                      <div className="text-sm text-muted-foreground">{edu.institution}, {edu.location}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{edu.description}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-3 lg:justify-end mt-2 lg:mt-0">
                    <div className="text-sm text-muted-foreground font-mono">
                      GPA: {edu.gpa}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-2 py-1 text-xs text-muted-foreground rounded border border-transparent group-hover:border-primary/30 group-hover:text-primary transition-colors duration-500"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" ref={(el) => { sectionsRef.current[3] = el }} className="py-20 sm:py-32">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Let&apos;s Connect</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Passionate about solving infrastructure challenges through data and technology at SASA Engineering.
                  Let&apos;s discuss smart city initiatives, engineering optimization, or innovative construction solutions.
                </p>

                <div className="space-y-4">
                  <Link
                    href="mailto:krabhijit2006@gmail.com"
                    className="group flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">krabhijit2006@gmail.com</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">CONNECT</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "LinkedIn", handle: "Abhijit Ramesh", url: "https://www.linkedin.com/in/abhijit-ramesh-56bab431b/" },
                  { name: "SASA", handle: "Smart Infrastructure", url: "https://sasa.engineer" },
                  { name: "GitHub", handle: "Code & Projects", url: "#" },
                  { name: "Portfolio", handle: "My Work", url: "#" },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    className="group p-4 border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-primary transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground">{social.handle}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">© 2025 Abhijit Ramesh. All rights reserved.</div>
              <div className="text-xs text-muted-foreground">Building tomorrow&apos;s smart infrastructure through innovative engineering and strategic consulting at SASA.</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414 0zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              <button className="group p-3 rounded-lg border border-border hover:border-primary/50 transition-all duration-300">
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}
