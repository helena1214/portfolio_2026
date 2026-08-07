import { SocialLinks } from './App'
import { sitePath } from './site'


export function Header() {
  return (
    <header className="sticky top-0 z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-7 backdrop-blur md:px-16 lg:px-[120px] lg:py-[60px]">
      <a className="font-mono! text-xl sm:text-2xl" href={sitePath('/')}>Helena Wong.</a>
      <nav className="flex items-center gap-5 text-sm sm:gap-8 sm:text-base" aria-label="Main navigation">
        <a className="hidden sm:block hover:text-[#e63946]" href={sitePath('/#projects')}>Projects.</a>
        <a className="hidden hover:text-[#e63946] sm:block" href={sitePath('/#media')}>Related Medias.</a>
        <a className="hover:text-[#e63946]" href={sitePath('/about-me')}>About Me.</a>
        <SocialLinks />
      </nav>
    </header>
  )
}
