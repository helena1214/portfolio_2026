import { asset } from './site'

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

export { projects, type Project, type ProjectCategory, type ProjectFilter }