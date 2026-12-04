import { ArrowRight, ArrowUpRight, Check, Globe2, MousePointer2, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTA, Placeholder, Process, SectionHeading, ServicesGrid } from '../components/Sections'
import herImg from '../../src/assets/images/01-home-hero-workspace.jpg'
import responsiveImg from '../../src/assets/images/02-home-design-process.jpg'
export default function Home() {
  return <>
    <section className="relative overflow-hidden bg-cream">
      <div className="container-pkd grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1.03fr_.97fr] lg:py-20">
        <div className="relative z-10">
          <div className="eyebrow flex items-center gap-2"><span className="h-px w-8 bg-gold"/> WEB DESIGN & DEVELOPMENT · SOUTH AFRICA</div>
          <h1 className="display-title mt-6 max-w-[680px] text-5xl font-extrabold text-forest sm:text-6xl lg:text-[68px]">Your business deserves a <span className="text-terracotta">website that works.</span></h1>
          <p className="body-copy mt-7 max-w-xl text-base">We design and develop modern, responsive websites that help businesses establish a strong online presence, connect with customers and grow with confidence.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">Start your website project <ArrowUpRight size={17}/></Link>
            <Link to="/work" className="btn-outline">Explore our work <ArrowRight size={16}/></Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-charcoal/65">
            <span className="flex items-center gap-2"><Check size={15} className="text-forest"/> Mobile-friendly design</span>
            <span className="flex items-center gap-2"><Check size={15} className="text-forest"/> Built around your goals</span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-gold/50"/>
          <img src={herImg} className="h-[420px] rounded-tl-[100px] rounded-br-[100px] shadow-2xl" />
          {/* <Placeholder label="Responsive business website showcase" className="h-[420px] rounded-tl-[100px] rounded-br-[100px] shadow-2xl" img/> */}
          <div className="absolute -bottom-7 -left-5 max-w-[245px] rounded-lg bg-white p-5 shadow-xl">
            <div className="flex items-center gap-2 text-gold"><Sparkles size={17}/><span className="text-[10px] font-extrabold uppercase tracking-[.16em]">Digital, made useful</span></div>
            <p className="mt-2 font-heading text-sm font-extrabold leading-6 text-forest">A clearer online presence starts with the right website.</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-forest/10"/>
    </section>

    <section className="border-y border-[#e9e8df] bg-paper py-7">
      <div className="container-pkd flex flex-col justify-between gap-4 text-center sm:flex-row sm:text-left">
        <span className="text-xs font-bold uppercase tracking-[.16em] text-muted">Digital foundations for ambitious businesses</span>
        <span className="text-xs font-semibold text-forest">Small businesses · Growing teams · Established companies · Startups</span>
      </div>
    </section>

    <section className="section-pad">
      <div className="container-pkd grid items-end gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHeading eyebrow="What we build" title="A better website is a better starting point." text="Your website should do more than look good. It should make your business easy to understand, build trust and guide visitors towards action."/>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-forest p-6 text-white"><Globe2 className="text-gold"/><h3 className="mt-5 font-heading text-xl font-extrabold">Be discoverable</h3><p className="mt-2 text-sm leading-6 text-white/65">Give customers a clear place to find your business and learn what you offer.</p></div>
          <div className="rounded-xl bg-cream p-6"><MousePointer2 className="text-terracotta"/><h3 className="mt-5 font-heading text-xl font-extrabold text-forest">Make action easy</h3><p className="mt-2 text-sm leading-6 text-muted">Help visitors enquire, call, book or buy with clear journeys and calls to action.</p></div>
        </div>
      </div>
    </section>

    <section className="section-pad bg-[#f1f0e8]">
      <div className="container-pkd">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our core services" title="Everything starts with a strong digital foundation." text="Practical website solutions for businesses at different stages of growth."/>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-forest">View all services <ArrowUpRight size={16}/></Link>
        </div>
        <ServicesGrid/>
      </div>
    </section>

    <section className="section-pad">
      <div className="container-pkd">
        <div className="mb-14 text-center"><SectionHeading centered eyebrow="How we work" title="From first conversation to launch." text="A straightforward process that keeps your goals at the centre of every decision."/></div>
        <Process/>
      </div>
    </section>

    <section className="section-pad bg-cream">
      <div className="container-pkd grid items-center gap-12 lg:grid-cols-2">
        {/* <Placeholder label="Creative website design process" className="h-[390px] rounded-2xl"/> */}
        <img src={responsiveImg}alt="Creative website design process" className="h-[390px] rounded-2xl"/>
        <div>
          <SectionHeading eyebrow="Built around your business" title="Not just another template with your logo on it." text="We start by understanding what makes your business different, who you need to reach and what you want people to do when they visit your website."/>
          <ul className="mt-7 space-y-4 text-sm font-semibold text-charcoal">
            {['Responsive layouts for phones, tablets and desktops','Clear page structure and purposeful content','Thoughtful visual design aligned with your brand','A foundation that can evolve as your business grows'].map(x=><li className="flex items-start gap-3" key={x}><ShieldCheck size={18} className="mt-0.5 shrink-0 text-forest"/>{x}</li>)}
          </ul>
          <Link to="/about" className="btn-primary mt-8">Get to know us <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>
    <CTA/>
  </>
}
