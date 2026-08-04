import { asset, sitePath } from './site'
import VantaNet from './VantaNet'

const projects = [
  { name: 'Sakaya', image: asset('project-sakaya.png') },
  { name: 'Project thumbnail', image: asset('project-03.png') },
  { name: 'Project thumbnail', image: asset('project-04.png') },
  { name: 'Project thumbnail', image: asset('project-05.png') },
]

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/tszkwan-wong-8a83a1222/', icon: asset('linkedin.svg') },
  { name: 'Twitter', href: 'https://twitter.com/HelenaWsims3', icon: asset('twitter.svg') },
  { name: 'GitHub', href: 'https://github.com/', icon: asset('github.svg') },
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

function App() {
  return (
    <main className="overflow-hidden bg-[#fffdfb] text-black">
      <header className="sticky top-0 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between bg-[#fffdfb]/95 px-6 py-7 backdrop-blur md:px-16 lg:px-[120px] lg:py-[60px]">
        <a className="font-mono text-xl sm:text-2xl" href="#top">Helena Wong.</a>
        <nav className="flex items-center gap-5 text-sm sm:gap-8 sm:text-base" aria-label="Main navigation">
          <a className="hover:text-[#e63946]" href="#projects">Projects.</a>
          <a className="hidden hover:text-[#e63946] sm:block" href="#media">Related Medias.</a>
          <a className="hidden hover:text-[#e63946] sm:block" href={sitePath('/about-me/')}>About Me.</a>
          <SocialLinks />
        </nav>
      </header>

      <section id="top" className="relative isolate mx-auto flex min-h-[480px] max-w-[1440px] flex-col items-center justify-center overflow-hidden bg-[#f1f1f5] px-6 py-24 text-center sm:min-h-[560px] lg:py-32">
        <VantaNet />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="font-display text-5xl font-bold tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            A Designer who <span className="font-mono text-[#e63946]">&lt;Code/&gt;</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-[#737373] sm:text-xl lg:text-2xl">
            An experienced UI/UX Designer &amp; Frontend developer,<br className="hidden sm:block" /> Expertise on CMS-based website design, integration and development.
          </p>
          <a className="mt-6 text-lg font-light underline-offset-4 hover:text-[#e63946] hover:underline" href={sitePath('/about-me/')}>More about me →</a>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-[1002px] px-6 pb-32 lg:pb-48">
        <div className="mb-16 flex flex-wrap justify-center gap-3 sm:gap-5 lg:gap-8">
          <button className="px-5 py-3 text-lg font-light" type="button">All Projects.</button>
          <button className="rounded-full border border-[#c4c4c4] px-5 py-3 text-lg font-light transition hover:border-black" type="button">E-commerce.</button>
          <button className="rounded-full border border-[#c4c4c4] px-5 py-3 text-lg font-light transition hover:border-black" type="button">Business Website.</button>
        </div>

        <article className="grid items-center gap-12 lg:grid-cols-[1fr_480px] lg:gap-[105px]">
          <div>
            <p className="font-mono text-lg uppercase">Featured Project</p>
            <div className="mt-16">
              <div className="flex gap-2">
                <span className="rounded-full bg-[#f5f5f5] px-4 py-1.5 font-mono text-sm uppercase text-[#444]">Jewllery</span>
                <span className="rounded-full bg-[#f5f5f5] px-4 py-1.5 font-mono text-sm uppercase text-[#444]">E-commerce</span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Curtis Australia</h2>
              <p className="mt-4 max-w-md text-lg font-light">Australia&apos;s hand-made jewellery &amp; watch family business.</p>
            </div>
            <a className="mt-14 inline-flex bg-[#e63946] px-8 py-3 text-lg text-[#f5f5f5] transition hover:bg-black" href="#more-projects">See More →</a>
          </div>
          <img className="aspect-square w-full rounded-lg object-cover shadow-[0_4px_4px_rgba(0,0,0,0.25)]" src={asset('project-curtis.png')} alt="Curtis Australia website project" />
        </article>

        <div id="more-projects" className="mt-16 grid gap-10 sm:grid-cols-2 sm:gap-x-[43px] sm:gap-y-[60px]">
          {projects.map((project) => <img className="aspect-square w-full rounded-lg object-cover shadow-[0_4px_4px_rgba(0,0,0,0.25)]" src={project.image} alt={project.name} key={project.image} />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-32 text-center lg:pb-48">
        <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
          Why work with a <br />Designer with <span className="font-mono text-[#e63946]">&lt;development experience&gt;</span>?
        </h2>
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
        <div className="text-center">
          <p className="font-mono text-lg uppercase">Related media.</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Where can you see me?</h2>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <article className="relative h-[620px] overflow-hidden rounded-lg border border-[#f5f5f5] bg-[radial-gradient(ellipse_at_center,#fff_0%,#f7f7f7_100%)] p-9">
            <p className="text-sm font-light">Webinar talker - Odoo webinar series</p>
            <h3 className="mt-2 max-w-sm font-display text-2xl font-bold tracking-[-0.03em]">Odoo Web Design Services 101 - Sitemap and Wireframing</h3>
            <p className="mt-5 max-w-sm font-light leading-relaxed text-[#737373]">Demonstrating design process from ideations, sitemapping and wireframing to introduce basic process of website designing.</p>
            <a className="absolute right-9 top-[392px] text-sm font-medium hover:text-[#e63946]" href="https://www.youtube.com/watch?v=gH1bGeQwHLg&ab_channel=Odoo">See More →</a>
            <img className="absolute bottom-0 left-0 h-[270px] w-full object-cover object-top" src={asset('media-webinar.png')} alt="Odoo webinar preview" />
          </article>
          <article className="relative h-[620px] overflow-hidden rounded-lg bg-gradient-to-b from-[#396bb4] to-[#5493ef] p-9 text-white">
            <p className="text-sm">Web designer expert - Linkedin Article</p>
            <h3 className="mt-2 max-w-sm font-display text-2xl font-bold tracking-[-0.03em]">Industry-leading Media Digitisation Service Capture.HK launches New Website using Odoo 16&apos;s Website and E-commerce Modules</h3>
            <p className="mt-5 max-w-sm font-light leading-relaxed">Explain design inspirations &amp; Odoo website builder features when creating Capture&apos;s new website.</p>
            <a className="absolute right-9 top-[392px] text-sm font-medium hover:opacity-70" href="https://www.linkedin.com/pulse/industry-leading-media-digitisation-service-capturehk-launches-new-website-using-odoo-16s-website-e-commerce-modules-helena-wong/">See More →</a>
            <img className="absolute bottom-0 left-0 h-[270px] w-full object-cover object-top" src={asset('media-linkedin.png')} alt="LinkedIn article preview" />
          </article>
        </div>
      </section>

      <footer id="about" className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-16 lg:px-[120px] lg:py-[72px]">
        <div>
          <p className="font-mono text-lg uppercase">Little fact about me.</p>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <img className="size-24 rounded-full object-cover object-[45%_25%]" src={asset('helena.png')} alt="Helena Wong" />
            <div>
              <h2 className="text-3xl">Hi! I am <span className="text-[#e63946]">Helena Wong</span>.</h2>
              <p className="mt-2 max-w-[560px] font-light leading-relaxed text-[#444]">A self-taught UI/UX designer and then find myself passionate in front-end development. So why not doing them both?</p>
              <p className="mt-2 font-light">Want to know more <a className="underline underline-offset-4 hover:text-[#e63946]" href="/about-me">About Me</a> ?</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <SocialLinks />
          <p className="font-mono text-xs uppercase text-[#737373]">Helena Wong © 2024. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}

export default App
