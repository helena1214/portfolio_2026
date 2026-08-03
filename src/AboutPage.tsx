import { SocialLinks } from './App'
import { asset, sitePath } from './site'

const expertise = [
  { icon: asset('icon-design-services.svg'), title: 'Web Design', tools: 'Figma • Abobe XD', description: "Creating design sitemap, wireframes & prototypes according to users' needs and best pratices." },
  { icon: asset('icon-code.svg'), title: 'Frontend Development', tools: 'Html • Css • Bootstrap • Javascript • TailwindCSS', description: "Creating design sitemap, wireframes & prototypes according to users' needs and best pratices." },
  { icon: asset('icon-person-search.svg'), title: 'UX Research', description: 'Understanding user experience by creating user journey and performing usability study.' },
  { icon: asset('icon-deployed-code-update.svg'), title: 'Odoo Website Module Integration', tools: 'Qweb • Owl • Python', description: 'Developing & integrating Odoo website modules that fulfills Odoo techicial requirments.' },
  { icon: asset('icon-design-services.svg'), title: 'Email Template Design & Development', description: 'Creating email template for newsletter or marketing purpose, and ensure template is adapting to current mailbox technology standard.' },
  { icon: asset('icon-responsive-layout.svg'), title: 'Responsive Optimization', description: "Ensuring the website's layout and content adapt seamlessly to different screen sizes and devices for an optimal user experience with latest technology." },
]

const experience = [
  ['Web Designer', 'OERP Canada.', 'Lead the design and development of Odoo website projects, from concept through implementation, utilizing Qweb, Owl framework, and Python to deliver custom features and optimal performance.'],
  ['Web Designer', 'Odoo HK Limited.', 'Kickstarting web design service team in Hong Kong & handling whole process of website design project, from design & code & client handling.'],
  ['Frontend Programmer', 'Ming Pao Inc.', 'Translating designer’s web designs into fully functional websites, and maintaining current website on Wordpress according to requirements.'],
  ['UI/UX Designer', 'Ming Pao Inc.', 'Design banners and thumbnail images according to requirements.'],
]

function Header() {
  return (
    <header className="sticky top-0 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between bg-[#fffdfb]/95 px-6 py-7 backdrop-blur md:px-16 lg:px-[120px] lg:py-[60px]">
      <a className="font-mono text-xl sm:text-2xl" href={sitePath('/')}>Helena Wong.</a>
      <nav className="flex items-center gap-5 text-sm sm:gap-8 sm:text-base" aria-label="Main navigation">
        <a className="hover:text-[#e63946]" href={sitePath('/#projects')}>Projects.</a>
        <a className="hidden hover:text-[#e63946] sm:block" href={sitePath('/#media')}>Related Medias.</a>
        <span className="hidden text-[#e63946] sm:block">About Me.</span>
        <SocialLinks />
      </nav>
    </header>
  )
}

function SectionHeading({ children }: { children: string }) {
  return <h2 className="shrink-0 text-center font-display text-3xl font-medium tracking-[-0.04em] sm:w-[260px] lg:w-[400px] lg:text-[32px]">{children}</h2>
}

function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#fffdfb] text-black">
      <Header />
      <section className="mx-auto flex min-h-[520px] max-w-[1440px] flex-col items-center justify-center px-6 pb-28 pt-20 text-center">
        <img className="size-40 rounded-full object-cover object-[45%_25%] sm:size-[200px]" src={asset('about-avatar.jpeg')} alt="Helena Wong" />
        <h1 className="mt-10 font-display text-5xl font-bold tracking-[-0.055em] sm:text-6xl">Helena Wong<span className="text-[#e63946]">.</span></h1>
        <p className="mt-5 text-lg font-light sm:text-xl">A UI/UX Designer &amp; Frontend Developer.</p>
      </section>

      <div className="mx-auto flex max-w-[968px] flex-col gap-24 px-6 pb-40">
        <section className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12 lg:gap-0">
          <SectionHeading>About me.</SectionHeading>
          <div className="flex-1 text-base font-light leading-relaxed">
            <p>A self-taught designer &amp; interested in making design into something that can work. I like coding and solve bugs as much as I enjoy doing design. My scientific background makes me a little bit more experimental &amp; imaginative on everything new. Ex-Odooer to start the APAC web design services team with colleagues in Odoo HK.</p>
            <p className="mt-6">Fluent Cantonese, Mandarin and English Speaker, and a japanese beginning learner. Really obsessed with jokes and will repeat again if you don&apos;t laugh out once. Crazy cat lovers and their loyal servants, living with my 2 babies, dim &amp; kit, in Toronto, Canada.</p>
          </div>
        </section>

        <section className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12 lg:gap-0">
          <SectionHeading>Expertise.</SectionHeading>
          <div className="grid flex-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            {expertise.map((item) => (
              <article className="flex min-h-[190px] flex-col gap-4 p-4" key={item.title}>
                <img className="size-6 object-contain" src={item.icon} alt="" />
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.03em]">{item.title}</h3>
                  {item.tools && <p className="mt-2 text-xs font-light">{item.tools}</p>}
                </div>
                <p className="text-sm font-light leading-relaxed text-[#737373]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-12 lg:gap-0">
          <SectionHeading>Work Experience.</SectionHeading>
          <div className="flex flex-1 flex-col gap-12">
            {experience.map(([role, company, description]) => (
              <article className="flex flex-col gap-4" key={`${role}-${company}`}>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.03em]">{role}</h3>
                  <p className="mt-2 font-display text-base font-medium">{company}</p>
                </div>
                <p className="max-w-[371px] text-sm font-light leading-relaxed text-[#284b63]">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <footer className="mx-auto flex max-w-[1440px] flex-col items-center gap-9 px-6 pb-16 text-center">
        <div className="flex flex-wrap justify-center gap-2 font-mono text-sm sm:text-base">
          <a href={sitePath('/')}>Home</a><span>•</span><a href={sitePath('/#projects')}>Web Design Projects</a><span>•</span><a href={sitePath('/#media')}>Related Media</a><span>•</span><span className="text-[#e63946]">About Me</span>
        </div>
        <div className="flex flex-wrap justify-center gap-2 font-mono text-sm sm:text-base">
          <span>Curtis Australia</span><span>•</span><span>Sakaya</span><span>•</span><span>FloraForever</span><span>•</span><span>Capture</span><span>•</span><span>Susan Fashion</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="font-mono text-xs uppercase text-[#737373]">Helena WONG © 2024. All rights reserved.</p>
          <SocialLinks />
        </div>
      </footer>
    </main>
  )
}

export default AboutPage
