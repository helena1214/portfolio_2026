'use client'

import { useMemo, useState } from 'react'
import { asset, sitePath } from './site'
// import VantaNet from './VantaNet'
import { BubbleBackground } from '@/components/animate-ui/components/backgrounds/bubble';

type ProjectCategory = 'business' | 'e-commerce'
type ProjectFilter = 'all' | ProjectCategory

type Project = {
  name: string
  description: string
  category: ProjectCategory
  tags: string[]
  image: string
  logo?: string
}

const projects: Project[] = [
  {
    name: 'OERP Canada',
    description: "Toronto's top Odoo partnership website revamp and re-branding.",
    category: 'business',
    tags: ['Technology', 'Business'],
    image: asset('project-toronto.png'),
  },
  {
    name: 'Sakaya',
    description: 'A sake dropshipping platform for worldwide sake customers.',
    category: 'e-commerce',
    tags: ['Wine', 'E-commerce'],
    image: asset('project-sakaya-v2.png'),
  },
  {
    name: 'Curtis Australia',
    description: "Website revamp of Australia's hand-made jewellery & watch family business.",
    category: 'e-commerce',
    tags: ['Jewellery', 'E-commerce'],
    image: asset('project-curtis-v2.png'),
  },
  {
    name: 'Capture.HK',
    description: 'Analogue media digitization services provider including photo album, photographs, digital media and videotape.',
    category: 'business',
    tags: ['Digitalise', 'Business'],
    image: asset('project-capture.png'),
  },
  {
    name: 'FloraForever',
    description: 'A Herbarium Studio website for selling & teaching dry flower oil-preservation.',
    category: 'e-commerce',
    tags: ['Herbarium Studio', 'E-commerce'],
    image: asset('project-herbarium.png'),
  },
  {
    name: 'Labequip',
    description: 'Laboratory equipment provider and quotation platform.',
    category: 'business',
    tags: ['Scientific', 'Business'],
    image: asset('project-labequip.png'),
    logo: asset('project-labequip-logo.png'),
  },
]

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/tszkwan-wong-8a83a1222/', icon: asset('linkedin-v2.svg') },
  { name: 'GitHub', href: 'https://github.com/', icon: asset('github-v2.svg') },
]

export function SocialLinks() {
  return (
    <div className="flex gap-3" aria-label="Social links">
      {socialLinks.map((social) => (
        <a className="transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e63946]" href={social.href} key={social.name} target="_blank" rel="noreferrer">
          <img className="size-6" src={social.icon} alt={social.name} />
        </a>
      ))}
    </div>
  )
}

function ProjectFilters({ activeFilter, onChange }: { activeFilter: ProjectFilter; onChange: (filter: ProjectFilter) => void }) {
  const filters: Array<{ value: ProjectFilter; label: string }> = [
    { value: 'all', label: 'All Projects.' },
    { value: 'e-commerce', label: 'E-commerce.' },
    { value: 'business', label: 'Business Website.' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-5" aria-label="Project filters">
      {filters.map((filter) => {
        const active = activeFilter === filter.value
        return (
          <button
            className={active ? 'px-4 py-2 text-sm font-light text-black' : 'rounded-full border border-[#c4c4c4] px-4 py-2 text-sm font-light text-black transition hover:border-black'}
            type="button"
            aria-pressed={active}
            key={filter.value}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-6">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white shadow-[0_3px_3px_rgba(0,0,0,0.25)]">
        <img className={project.logo ? 'absolute bottom-0 left-0 h-[65%] w-full object-cover' : 'size-full object-cover transition-transform duration-500 ease-in-out hover:scale-110'} src={project.image} alt={project.name} />
        {project.logo && <img className="absolute left-1/2 top-[17%] h-auto w-[43%] -translate-x-1/2 object-contain" src={project.logo} alt="" />}
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-light leading-relaxed text-black">{project.description}</p>
        <div className="flex flex-wrap justify-end gap-2">
          {project.tags.map((tag) => <span className="rounded-full bg-white px-4 py-1.5 font-mono text-sm uppercase text-[#444]" key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const filteredProjects = useMemo(() => activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter])

  return (
    <main className=" bg-[#fffdfb] text-black">
      <BubbleBackground interactive={true} colors={{ first: "255,255,255", second: "221,74,255", third: "0,220,255", fourth: "200,50,50", fifth: "220,227,225", sixth: "196,196,196" }} className='absolute inset-0' />
        <header className="sticky top-0 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 backdrop-blur md:px-16 lg:px-[120px] lg:py-[60px]">
          <a className="font-mono text-xl sm:text-2xl" href="#top">Helena Wong.</a>
          <nav className="flex items-center gap-5 text-sm sm:gap-8 sm:text-base" aria-label="Main navigation">
            <a className="hover:text-[#e63946]" href="#projects">Projects.</a>
            <a className="hidden hover:text-[#e63946] sm:block" href="#media">Related Medias.</a>
            <a className="hidden hover:text-[#e63946] sm:block" href={sitePath('/about-me/')}>About Me.</a>
            <SocialLinks />
          </nav>
        </header>
      
        <section id="hero" className="pointer-events-none relative isolate mx-auto flex min-h-[448px] max-w-[1440px] flex-col justify-center overflow-hidden px-6 py-20 md:px-16 lg:px-[120px]">
          <div className=" relative flex flex-col items-start">
            <h1 className="font-display text-5xl font-bold tracking-[-0.055em] sm:text-6xl">A Designer who <span className="font-mono text-[#e63946]">&lt;Code/&gt;</span></h1>
            <p className="mt-6 text-lg font-light leading-relaxed text-stale-700 sm:text-2xl">An experienced UI/UX Designer &amp; Frontend developer,<br />Expertise on CMS-based website design, integration and development.</p>
          </div>
        </section>
        
      <section id="projects" className="bg-[#fafafa] relative">
        <div className="relative pt-12 mx-auto flex max-w-[1200px] flex-col items-start justify-end gap-6 sm:flex-row sm:items-center">
            {/* <a className="text-lg font-light underline-offset-4 hover:text-[#e63946] hover:underline" href={sitePath('/about-me/')}>More About Me →</a> */}
            <ProjectFilters activeFilter={activeFilter} onChange={setActiveFilter}/>
          </div>
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-16 lg:px-0 lg:py-[60px]">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-[60px] lg:gap-y-14">
            {filteredProjects.map((project) => <ProjectCard project={project} key={project.name} />)}
          </div>
          {filteredProjects.length === 0 && <p className="py-20 text-center font-light text-[#737373]">No projects found.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16 text-center md:px-16 lg:px-0 lg:py-32">
        <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Why work with a <br />Designer with <span className="font-mono text-[#e63946]">&lt;development experience&gt;</span>?</h2>
        <div className="mt-16 grid gap-10 text-left md:grid-cols-3 md:gap-9">
          {[
            ['01.', 'Effective Communication', 'We know how things work and technical terms in developer side - and we know what developer want from us!'],
            ['02.', 'Accurate Final Product', 'We can implement the product layout by ourselves with accuracy to our prototype, lets the developer focus on their task and save time from both sides.'],
            ['03.', 'Workable Design', 'We understand the limitations and possibilities of modern web technology, that’s mean the design we made are mostly based on workable features.'],
          ].map(([number, title, copy]) => (
            <article key={number} className="relative pt-12">
              <span className="absolute left-0 top-0 font-display text-7xl font-bold text-[#f5f5f5]">{number}</span>
              <h3 className="relative ml-10 max-w-[290px] font-display text-3xl font-medium tracking-[-0.04em]">{title}</h3>
              <p className="mt-12 max-w-sm text-lg font-light leading-relaxed text-[#444]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="media" className="mx-auto max-w-[1000px] px-6 pb-32 lg:pb-48">
        <div className="text-center"><p className="font-mono text-lg uppercase">Related media.</p><h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Where can you see me?</h2></div>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <article className="relative h-[620px] overflow-hidden rounded-lg border border-[#f5f5f5] bg-[radial-gradient(ellipse_at_center,#fff_0%,#f7f7f7_100%)] p-9"><p className="text-sm font-light">Webinar talker - Odoo webinar series</p><h3 className="mt-2 max-w-sm font-display text-2xl font-bold tracking-[-0.03em]">Odoo Web Design Services 101 - Sitemap and Wireframing</h3><p className="mt-5 max-w-sm font-light leading-relaxed text-[#737373]">Demonstrating design process from ideations, sitemapping and wireframing to introduce basic process of website designing.</p><a className="absolute right-9 top-[392px] text-sm font-medium hover:text-[#e63946]" href="https://www.youtube.com/watch?v=gH1bGeQwHLg&ab_channel=Odoo">See More →</a><img className="absolute bottom-0 left-0 h-[270px] w-full object-cover object-top" src={asset('media-webinar-v2.png')} alt="Odoo webinar preview" /></article>
          <article className="relative h-[620px] overflow-hidden rounded-lg bg-gradient-to-b from-[#396bb4] to-[#5493ef] p-9 text-white"><p className="text-sm">Web designer expert - Linkedin Article</p><h3 className="mt-2 max-w-sm font-display text-2xl font-bold tracking-[-0.03em]">Industry-leading Media Digitisation Service Capture.HK launches New Website using Odoo 16&apos;s Website and E-commerce Modules</h3><p className="mt-5 max-w-sm font-light leading-relaxed">Explain design inspirations &amp; Odoo website builder features when creating Capture&apos;s new website.</p><a className="absolute right-9 top-[392px] text-sm font-medium hover:opacity-70" href="https://www.linkedin.com/pulse/industry-leading-media-digitisation-service-capturehk-launches-new-website-using-odoo-16s-website-e-commerce-modules-helena-wong/">See More →</a><img className="absolute bottom-0 left-0 h-[270px] w-full object-cover object-top" src={asset('media-linkedin-v2.png')} alt="LinkedIn article preview" /></article>
        </div>
      </section>

      <footer id="about" className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-16 lg:px-[120px] lg:py-[72px]"><div><p className="font-mono text-lg uppercase">Little fact about me.</p><div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start"><img className="size-24 rounded-full object-cover object-[45%_25%]" src={asset('helena-v2.jpeg')} alt="Helena Wong" /><div><h2 className="text-3xl">Hi! I am <span className="text-[#e63946]">Helena Wong</span>.</h2><p className="mt-2 max-w-[560px] font-light leading-relaxed text-[#444]">A self-taught UI/UX designer and then find myself passionate in front-end development. So why not doing them both?</p><p className="mt-2 font-light">Want to know more <a className="underline underline-offset-4 hover:text-[#e63946]" href={sitePath('/about-me/')}>About Me</a> ?</p></div></div></div><div className="flex flex-col items-start gap-3 md:items-end"><SocialLinks /><p className="font-mono text-xs uppercase text-[#737373]">Helena Wong © 2026. All rights reserved.</p></div></footer>
    </main>
  )
}

export default App
