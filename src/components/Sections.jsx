import { ArrowRight, ArrowUpRight, Code2, Search, ShoppingBag, Smartphone, Workflow, Monitor, CheckCircle2, Layers3, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SectionHeading({eyebrow, title, text, centered=false}) {
  return <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
    <div className="eyebrow">{eyebrow}</div>
    <h2 className="display-title mt-4 text-3xl font-extrabold text-forest sm:text-4xl">{title}</h2>
    {text && <p className="body-copy mt-5 text-[15px]">{text}</p>}
  </div>
}

export function Placeholder({label='Website preview', className=''}) {
  return <div className={`placeholder-visual ${className}`}><span className="placeholder-label">{label} · placeholder image</span></div>
}

const services = [
  {icon: Monitor, title:'Business websites', desc:'Professional, responsive websites that explain what you do and make it easy for customers to take the next step.'},
  {icon: ShoppingBag, title:'E-commerce websites', desc:'Online stores designed to present your products clearly and create a straightforward shopping experience.'},
  {icon: Smartphone, title:'Landing pages', desc:'Focused campaign pages built around one clear offer, audience and conversion goal.'},
  {icon: Code2, title:'Custom web solutions', desc:'Purpose-built website features and integrations to support the way your business works.'},
]
export function ServicesGrid() {
  return <div className="grid gap-4 sm:grid-cols-2">
    {services.map(({icon:Icon,title,desc},i)=><article key={title} className="group rounded-xl border border-[#e6e8df] bg-white p-7 transition hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-cream text-forest"><Icon size={22}/></div>
        <span className="font-heading text-sm font-bold text-gold">0{i+1}</span>
      </div>
      <h3 className="mt-7 font-heading text-xl font-extrabold text-forest">{title}</h3>
      <p className="body-copy mt-3 text-sm">{desc}</p>
      <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest">Discuss your project <ArrowUpRight size={15}/></Link>
    </article>)}
  </div>
}

export function Process() {
  const steps = [
    ['01','Discover','We learn about your business, audience, goals and what your website needs to achieve.'],
    ['02','Plan & design','We map the pages and shape a visual direction around your brand and customers.'],
    ['03','Build & refine','We develop the responsive website, review it with you and make agreed refinements.'],
    ['04','Launch & support','We prepare the website for launch and can support ongoing updates and improvements.'],
  ]
  return <div className="grid gap-8 md:grid-cols-4">
    {steps.map(([n,t,d])=><div key={n} className="border-t border-gold pt-5">
      <div className="font-heading text-3xl font-extrabold text-gold">{n}</div>
      <h3 className="mt-4 font-heading text-lg font-extrabold text-forest">{t}</h3>
      <p className="body-copy mt-2 text-sm">{d}</p>
    </div>)}
  </div>
}

export function CTA({title='Have a website project in mind?', text='Tell us about your business and what you want your website to achieve.', button='Start a project'}) {
  return <section className="bg-forest py-16 text-white">
    <div className="container-pkd flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
      <div className="max-w-2xl">
        <div className="eyebrow !text-gold">LET'S BUILD SOMETHING USEFUL</div>
        <h2 className="display-title mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="mt-4 text-sm leading-7 text-white/70">{text}</p>
      </div>
      <Link to="/contact" className="btn-gold shrink-0">{button} <ArrowRight size={17}/></Link>
    </div>
  </section>
}
