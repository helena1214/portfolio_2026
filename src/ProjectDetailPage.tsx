import { Header } from './Template'
import { asset } from './site'

function ProjectDetailPage() {
  return (
    <main className="overflow-hidden bg-[#fffdfb] text-black">
      <Header />
      <section className="mx-auto min-h-[520px] max-w-[1440px]  px-6 pb-28 pt-20">
        <div className=" grid-cols-3 gap-6 sm:grid">
          <div className="col-span-1 flex items-center justify-center">
            <img className="size-40 rounded-full object-cover object-[45%_25%] sm:size-[200px]" src={asset('about-avatar.jpeg')} alt="Helena Wong" />
          </div>
          <div className="col-span-2">
            <div className='font-mono uppercase'>Website Project</div>
            <h1 className="my-6 font-display text-5xl font-bold tracking-[-0.055em] sm:text-6xl">Curtis Australia<span className="text-[#e63946]">.</span></h1>
            <div className="flex gap-2 text-sm sm:text-base">
              <span>Website revamp & design</span>
              <span role="separator">|</span>
              <span>Jewellery</span>
              <span role="separator">|</span>
              <span>Australia project</span>
              </div>
          </div>
          </div>
      </section>
    </main>

  )
}

export default ProjectDetailPage
