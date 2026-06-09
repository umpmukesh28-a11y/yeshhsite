import Image from "next/image";
import Link from "next/link";
import { getPortfolio, TeamMember, Project } from "./actions";

export default async function Home() {
  // Load dynamic database content at build/request time for maximum SEO crawling
  const data = await getPortfolio();
  const projects = data.projects || [];
  const team = data.team || [];

  // Schema.org Structured Data - local business & professional services optimization
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://yeshhsite-development.vercel.app/#organization",
        "name": "YESHHSITE DEVELOPMENT",
        "url": "https://yeshhsite-development.vercel.app",
        "logo": "https://yeshhsite-development.vercel.app/logo.png",
        "image": "https://yeshhsite-development.vercel.app/logo.png",
        "description": "High-performance web development agency in Attur, Salem, Tamil Nadu, India. Specializing in Next.js, React, custom SaaS applications, and SEO-optimized sites.",
        "telephone": "+91 8754922805",
        "email": "umpmukesh28@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Attur",
          "addressLocality": "Salem",
          "addressRegion": "Tamil Nadu",
          "postalCode": "636102",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "11.5976",
          "longitude": "78.5991"
        },
        "founder": [
          {
            "@type": "Person",
            "name": "Mukeshwaran"
          },
          {
            "@type": "Person",
            "name": "Yeshhwin"
          }
        ],
        "areaServed": [
          {
            "@type": "AdministrativeArea",
            "name": "Tamil Nadu"
          },
          {
            "@type": "Country",
            "name": "India"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://yeshhsite-development.vercel.app/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How does YESHHSITE DEVELOPMENT build high-performance web applications?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We build fast, scalable applications using Next.js, React, Tailwind CSS, and optimized database integrations, ensuring top-tier Core Web Vitals and clean semantic markup."
            }
          },
          {
            "@type": "Question",
            "name": "What web design and development packages do you offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer three comprehensive tiers: the Launch Package ($499) for startups, the Growth Package ($999) for scaling businesses, and the Enterprise Package ($1999) for full-scale SaaS developments."
            }
          },
          {
            "@type": "Question",
            "name": "Can I edit and update my portfolio and team list dynamically?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! Every website we build includes a secure and functional Admin Panel, allowing you to manage projects, edit developer descriptions, and add content easily."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book a consultation call with your development team?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a direct strategy call by clicking any of the 'Book Call' buttons on our website, which will guide you to connect with Mukeshwaran or Yeshhwin."
            }
          }
        ]
      },
      {
        "@type": "VideoObject",
        "name": "YESHHSITE DEVELOPMENT Tech Stack & Workflow Showcase",
        "description": "An introductory video showcase presenting our custom web development process, responsive UI designs, and database performance optimizations.",
        "thumbnailUrl": "https://yeshhsite-development.vercel.app/logo.png",
        "uploadDate": "2026-05-28T12:00:00Z",
        "duration": "PT1M30S",
        "contentUrl": "https://assets.mixkit.co/videos/preview/mixkit-web-developer-working-on-his-computer-34282-large.mp4",
        "embedUrl": "https://assets.mixkit.co/videos/preview/mixkit-web-developer-working-on-his-computer-34282-large.mp4"
      }
    ]
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020617] text-slate-100 selection:bg-indigo-500/30 selection:text-white">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Grid background overlay for design depth */}
      <div className="grid-bg-overlay"></div>

      {/* Global Background Glow Elements */}
      <div className="bg-glow-node w-[40vw] h-[40vw] top-[-10%] left-[-10%] bg-indigo-600/10"></div>
      <div className="bg-glow-node w-[45vw] h-[45vw] bottom-[-10%] right-[-10%] bg-sky-500/10"></div>
      <div className="bg-glow-node w-[30vw] h-[30vw] top-[40%] right-[10%] bg-fuchsia-600/5"></div>

      {/* Header Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#020617]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="YESHHSITE DEVELOPMENT official company logo"
              width={42}
              height={42}
              priority
              className="rounded-xl shadow-lg shadow-indigo-500/15 group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="text-base font-black tracking-tight text-white group-hover:text-sky-400 transition-colors">
                YESHHSITE
              </span>
              <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase">
                DEVELOPMENT
              </span>
            </div>
          </Link>
          
          <div className="hidden space-x-6 lg:flex">
            <Link href="#about" className="text-xs font-bold text-slate-300 hover:text-indigo-400 transition-colors uppercase tracking-wider">
              Meet The Duo
            </Link>
            <Link href="#projects" className="text-xs font-bold text-slate-300 hover:text-indigo-400 transition-colors uppercase tracking-wider">
              Featured Work
            </Link>
            <Link href="#pricing" className="text-xs font-bold text-slate-300 hover:text-indigo-400 transition-colors uppercase tracking-wider">
              Pricing Packages
            </Link>
            <Link href="#faq" className="text-xs font-bold text-slate-300 hover:text-indigo-400 transition-colors uppercase tracking-wider">
              FAQs
            </Link>
            <Link href="#contact" className="text-xs font-bold text-slate-300 hover:text-indigo-400 transition-colors uppercase tracking-wider">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="#pricing"
              className="hidden sm:inline-block rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/45 hover:scale-105 transition-all"
            >
              Book Strategy Session
            </Link>
            <Link
              href="/admin"
              className="text-xs font-bold bg-white/5 border border-white/10 px-4 py-2.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-all"
            >
              Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,var(--primary)_0%,transparent_100%)] opacity-[0.05]"></div>
        
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-1.5 text-xs font-bold text-indigo-300">
          <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse"></span>
          Premium Web Agency • Attur, Salem, Tamil Nadu
        </div>

        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-7xl max-w-5xl leading-tight sm:leading-none">
          High-Performance Web Deployments by <br />
          <span className="text-gradient-primary">YESHHSITE DEVELOPMENT</span>
        </h1>
        
        <p className="mb-10 max-w-3xl text-sm text-slate-400 sm:text-lg leading-relaxed">
          Empowering global businesses from our hub in Attur, Salem, Tamil Nadu, India. We design visually striking, lightning-fast Next.js structures, database optimizations, and secure client dashboards engineered for immediate search indexing.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#projects"
            className="rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all"
          >
            Explore Our Portfolio
          </Link>
          <Link
            href="#pricing"
            className="rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-bold backdrop-blur hover:bg-white/10 hover:border-white/25 transition-all"
          >
            Book Strategy Call
          </Link>
        </div>
      </section>

      {/* About Section (The Duo) */}
      <section id="about" className="py-28 border-y border-white/5 bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Founders & Architects</span>
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl mt-2">Meet The Developer Duo</h2>
            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-indigo-500 to-sky-400 mx-auto rounded-full"></div>
            <p className="mt-6 max-w-3xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed">
              We are a dedicated duo of web engineers with a strong academic foundation in Computer Technology, merging aesthetic perfection with high-level code engineering.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {team.map((member: TeamMember) => (
              <div
                key={member.id}
                className="group relative overflow-hidden rounded-3xl bg-[#0b1329]/50 p-8 border border-white/5 hover:border-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-5 mb-6">
                    {member.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photoUrl}
                        alt={`${member.name} - ${member.role} at YESHHSITE DEVELOPMENT`}
                        className="w-16 h-16 rounded-full object-cover border border-white/10 shadow-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center text-xl font-black text-white shadow-lg">
                        {member.name.split(" ").map((n: string) => n[0]).join("")}
                      </div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-0.5 group-hover:text-indigo-400 transition-colors">{member.name}</h3>
                      <p className="text-xs font-bold text-indigo-400 tracking-wider uppercase">{member.role}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6 italic">
                    &ldquo;{member.description || "Committed to delivering world-class fullstack solutions with modern architectural design patterns."}&rdquo;
                  </p>

                  <div className="space-y-3.5 text-slate-400 text-xs border-t border-white/5 pt-6">
                    <p><strong className="text-slate-200">Age:</strong> {member.age} Years Old</p>
                    <p><strong className="text-slate-200">Focus Specialty:</strong> {member.specialty}</p>
                    <p><strong className="text-slate-200">Education:</strong> {member.education}</p>
                    <p><strong className="text-slate-200">Email:</strong> <a href={`mailto:${member.email}`} className="hover:text-indigo-400 transition-colors">{member.email}</a></p>
                    <p><strong className="text-slate-200">Phone:</strong> <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className="hover:text-indigo-400 transition-colors">{member.phone}</a></p>
                  </div>
                </div>
                
                <div className="absolute top-0 right-0 p-6 opacity-3 group-hover:opacity-5 transition-opacity">
                  <span className="text-7xl font-black text-white">0{member.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 text-center sm:text-left">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest">Case Studies</span>
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl mt-2">Featured Web Deployments</h2>
            <p className="mt-4 text-slate-400 max-w-2xl text-sm leading-relaxed">
              Explore the live production platforms built by YESHHSITE DEVELOPMENT, delivering supreme load speeds and tailored user flows.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {projects.map((project: Project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-3xl bg-[#0b1329]/30 border border-white/5 hover:border-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300"
              >
                <div className="relative h-60 w-full overflow-hidden bg-slate-900 border-b border-white/5">
                  {project.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.photoUrl}
                      alt={`${project.title} screenshot - developed by YESHHSITE DEVELOPMENT`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 to-sky-500/15 group-hover:scale-105 transition-transform duration-500"></div>
                  )}
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-3xl font-black text-white tracking-tight">
                      {project.title}
                    </span>
                    <span className="text-2xs text-sky-400 font-bold tracking-widest mt-3.5 uppercase border border-sky-500/25 bg-sky-500/5 px-4 py-1.5 rounded-full">
                      Launch Platform →
                    </span>
                  </div>
                  {!project.photoUrl && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <span className="text-3xl font-black text-white tracking-tight group-hover:scale-105 transition-transform">
                        {project.title}
                      </span>
                      <span className="text-2xs text-sky-400 font-bold tracking-widest mt-3.5 uppercase border border-sky-500/25 bg-sky-500/5 px-4 py-1.5 rounded-full">
                        Launch Platform →
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-5 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section id="video" className="py-28 border-t border-white/5 bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest">Workflow Showcase</span>
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl mt-2">Our Development Workflow</h2>
            <div className="mt-4 h-1.5 w-24 bg-gradient-to-r from-indigo-500 to-sky-400 mx-auto rounded-full"></div>
            <p className="mt-6 max-w-2xl mx-auto text-sm text-slate-400 leading-relaxed">
              Watch this brief video demonstration outlining how we set up Next.js structures, optimize Tailwind layers, and design premium client platforms.
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 shadow-indigo-500/5">
            <video
              controls
              preload="metadata"
              playsInline
              poster="/logo.png"
              className="w-full h-auto aspect-video block"
              aria-label="YESHHSITE DEVELOPMENT corporate developer workflow video"
            >
              <source
                src="https://assets.mixkit.co/videos/preview/mixkit-web-developer-working-on-his-computer-34282-large.mp4"
                type="video/mp4"
              />
              <p>
                Video showcase demonstrating YESHHSITE DEVELOPMENT&apos;s web development framework setup, coding workflow, and database speed integrations.
              </p>
            </video>
          </div>
        </div>
      </section>

      {/* Pricing Section (Implementing Pricing & Book Call CTAs) */}
      <section id="pricing" className="py-28 border-t border-white/5 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Clear Agreements</span>
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl mt-2">Transparent Pricing Packages</h2>
            <div className="mt-4 h-1.5 w-24 bg-gradient-to-r from-indigo-500 to-sky-400 mx-auto rounded-full"></div>
            <p className="mt-6 max-w-3xl mx-auto text-sm text-slate-400 leading-relaxed">
              Select the perfect scope for your project. No setups, no hidden costs. Click a package below to schedule a meeting.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Package 1 */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between hover:border-indigo-500/20 transition-all duration-300">
              <div>
                <span className="text-[10px] font-black text-indigo-400 tracking-wider uppercase bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1 rounded-full">
                  Startups
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">Launch Package</h3>
                <p className="text-slate-400 text-xs mt-2">Perfect for launching landing pages and basic corporate websites.</p>
                <div className="my-6">
                  <span className="text-4xl font-black text-white">$499</span>
                  <span className="text-slate-400 text-xs font-bold"> / project</span>
                </div>
                <ul className="space-y-4 text-xs text-slate-300 border-t border-white/5 pt-6">
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Up to 5 Fully Responsive Pages
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Custom Vanilla CSS Styling
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Basic SEO Optimization
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Dynamic Contact Form
                  </li>
                </ul>
              </div>
              <a
                href="https://calendly.com/yeshhsite-dev/book-call"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full rounded-xl bg-white/5 border border-white/10 py-3.5 text-center text-xs font-bold text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Book Call - Launch
              </a>
            </div>

            {/* Package 2 */}
            <div className="glass-panel rounded-3xl p-8 border-2 border-indigo-500 relative flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300">
              <div className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-indigo-500 px-4 py-1 text-[9px] font-black text-white uppercase tracking-widest">
                Popular Choice
              </div>
              <div>
                <span className="text-[10px] font-black text-sky-400 tracking-wider uppercase bg-sky-500/10 border border-sky-500/20 px-3.5 py-1 rounded-full">
                  Businesses
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">Growth Package</h3>
                <p className="text-slate-400 text-xs mt-2">Tailored for scaling businesses needing portfolio and content management systems.</p>
                <div className="my-6">
                  <span className="text-4xl font-black text-white">$999</span>
                  <span className="text-slate-400 text-xs font-bold"> / project</span>
                </div>
                <ul className="space-y-4 text-xs text-slate-300 border-t border-white/5 pt-6">
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Up to 12 Responsive Pages
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Secure Admin Panel Login & CRUD
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    JSON File-Based Data Fetching
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Basic SEO & GSC Indexation
                  </li>
                </ul>
              </div>
              <a
                href="https://calendly.com/yeshhsite-dev/book-call"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full rounded-xl bg-indigo-500 py-3.5 text-center text-xs font-bold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-600 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Book Call - Growth
              </a>
            </div>

            {/* Package 3 */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between hover:border-indigo-500/20 transition-all duration-300">
              <div>
                <span className="text-[10px] font-black text-fuchsia-400 tracking-wider uppercase bg-fuchsia-500/10 border border-fuchsia-500/20 px-3.5 py-1 rounded-full">
                  Enterprise
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">Enterprise Package</h3>
                <p className="text-slate-400 text-xs mt-2">Built for complex SaaS applications, API portals, and complete platforms.</p>
                <div className="my-6">
                  <span className="text-4xl font-black text-white">$1,999</span>
                  <span className="text-slate-400 text-xs font-bold"> / project</span>
                </div>
                <ul className="space-y-4 text-xs text-slate-300 border-t border-white/5 pt-6">
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-fuchsia-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Unlimited Dynamic Pages & Routes
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-fuchsia-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    Custom DB Schema & API Setup
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-fuchsia-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    International Hreflang Tag Routing
                  </li>
                  <li className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 text-fuchsia-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    1-Year Security & Tech Maintenance
                  </li>
                </ul>
              </div>
              <a
                href="https://calendly.com/yeshhsite-dev/book-call"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full rounded-xl bg-white/5 border border-white/10 py-3.5 text-center text-xs font-bold text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Book Call - Enterprise
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Search FAQ Section */}
      <section id="faq" className="py-28 border-t border-white/5 bg-slate-950/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest">Conversational Answers</span>
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl mt-2">Frequently Asked Questions</h2>
            <div className="mt-4 h-1.5 w-24 bg-gradient-to-r from-indigo-500 to-sky-400 mx-auto rounded-full"></div>
            <p className="mt-6 max-w-2xl mx-auto text-sm text-slate-400 leading-relaxed">
              Find fast responses to conversational voice queries regarding our digital web services.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="glass-panel rounded-2xl p-6 hover:border-indigo-500/10 transition-colors">
              <h3 className="text-base font-bold text-white mb-2">
                How does YESHHSITE DEVELOPMENT build high-performance web applications?
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We design websites using Next.js, React, and modular Vanilla CSS. We focus strictly on Core Web Vitals to keep file sizes small, eliminating render-blocking variables to ensure high search ranking on Google.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 hover:border-indigo-500/10 transition-colors">
              <h3 className="text-base font-bold text-white mb-2">
                What web design and development packages do you offer?
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We offer three clear service tiers: the Launch Package ($499) for startups, the Growth Package ($999) for scaling businesses, and the Enterprise Package ($1999) for custom SaaS platform structures.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 hover:border-indigo-500/10 transition-colors">
              <h3 className="text-base font-bold text-white mb-2">
                Can I edit and update my portfolio and team list dynamically?
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Yes! Every package is integrated with a secure custom Admin Panel. You can add or delete team profiles, update descriptions, and manage projects, with all updates saving instantly to local databases.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 hover:border-indigo-500/10 transition-colors">
              <h3 className="text-base font-bold text-white mb-2">
                How do I book a consultation call with your development team?
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Click any of the &quot;Book Call&quot; buttons on our packages. It will load our Calendly scheduler where you can pick a free consultation slot to discuss your design and coding scope.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-28 bg-[#040815] text-white relative">
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Connect Today</span>
            <h2 className="text-3xl font-bold sm:text-5xl mt-2">Start Your Project Today</h2>
            <div className="mt-4 h-1.5 w-24 bg-gradient-to-r from-indigo-500 to-sky-400 mx-auto rounded-full"></div>
            <p className="mt-4 text-sm text-slate-400">Let&apos;s build a custom high-converting web presence for your company.</p>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6">
              {team.map((member: TeamMember) => (
                <div key={member.id} className="glass-panel rounded-3xl p-6 border border-white/5">
                  <h3 className="text-lg font-bold mb-4 text-indigo-300">Connect with {member.name}</h3>
                  <div className="space-y-3.5 text-slate-300 text-xs">
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                      <a href={`mailto:${member.email}`} className="hover:text-indigo-400 transition-colors font-medium">{member.email}</a>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      <a href={`tel:${member.phone.replace(/\s+/g, '')}`} className="hover:text-indigo-400 transition-colors font-medium">{member.phone}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-center items-center text-center p-8 bg-white/5 rounded-3xl border border-white/5">
              <div className="mb-6 relative">
                <Image
                  src="/logo.png"
                  alt="YESHHSITE DEVELOPMENT official stamp logo"
                  width={90}
                  height={90}
                  className="rounded-2xl shadow-2xl border border-white/10"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Our Office Location</h3>
              <p className="text-slate-400 text-xs mb-1 font-bold">Attur, Salem, Tamil Nadu, India</p>
              <p className="text-slate-500 text-xs mb-8 max-w-sm">
                Serving corporate partners and digital startups locally and globally with precision engineering.
              </p>
              <a
                href="mailto:umpmukesh28@gmail.com"
                className="w-full max-w-xs rounded-full bg-white px-6 py-3.5 text-center text-xs font-bold text-slate-950 hover:bg-slate-200 active:scale-95 transition-all"
              >
                Send Direct Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#020617]">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="YESHHSITE DEVELOPMENT footer small logo"
              width={28}
              height={28}
              loading="lazy"
            />
            <div className="flex flex-col text-left">
              <span className="font-extrabold text-white text-xs leading-none">YESHHSITE</span>
              <span className="text-[7px] font-bold text-indigo-400 tracking-wider">DEVELOPMENT</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            © 2026 YESHHSITE DEVELOPMENT. All rights reserved. Crafted with absolute precision in Salem, Tamil Nadu, India.
          </p>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#" className="hover:text-indigo-400 transition-colors">Twitter</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">GitHub</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
