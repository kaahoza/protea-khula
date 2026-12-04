
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  Send,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import {
  CTA,
  Placeholder,
  SectionHeading,
} from '../components/Sections'

import workConstruct from '../../src/assets/images/03-work-construction.jpg'
 import workEcommerce from '../../src/assets/images/04-work-ecommerce.jpg'
 import designStudioWorkspace from '../../src/assets/images/05-design-studio-workspace.jpg'
// import saLandscape from '../../src/assets/images/06-sa-landscape.jpg'
import aboutCreativeStudio  from '../../src/assets/images/09-about-creative-studio.jpg'



// --------------------------------------------------
// SERVICES PAGE
// --------------------------------------------------

export function Services() {
  const services = [
    {
      title: 'Starter Website',
      description:
        'A professional online presence for small businesses and entrepreneurs getting started.',
      tag: 'From R2,500',
      features: [
        'Up to 3 pages',
        'Responsive mobile design',
        'About, services and contact sections',
        'WhatsApp contact button',
        'Basic on-page SEO',
      ],
    },
    {
      title: 'Professional Website',
      description:
        'A custom-designed website for growing businesses that need a stronger online presence.',
      tag: 'From R6,500',
      features: [
        'Up to 7 pages',
        'Custom website design',
        'Responsive layouts',
        'Contact and enquiry form',
        'WhatsApp integration',
        'Basic on-page SEO',
      ],
    },
    {
      title: 'E-commerce Website',
      description:
        'An online store that helps your business showcase products and accept customer orders.',
      tag: 'From R14,000',
      features: [
        'Online product catalogue',
        'Shopping cart',
        'Payment gateway integration',
        'Order management foundation',
        'Responsive design',
        'Basic SEO setup',
      ],
    },
  ]

  return (
    <>
      <PageHero
        eyebrow="Website services"
        title="The right website for the next stage of your business."
        text="From a focused business website to a complete online store, we build digital experiences around your business goals."
      />

      <section className="section-pad">
        <div className="container-pkd">
          <SectionHeading
            eyebrow="Our website packages"
            title="Choose a website that fits your goals."
            text="Every business is different. Choose a starting package and we can discuss the right scope for your requirements."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex flex-col rounded-2xl border border-[#e7e8df] bg-white p-7"
              >
                <div className="eyebrow">{service.tag}</div>

                <h2 className="mt-4 font-heading text-2xl font-extrabold text-forest">
                  {service.title}
                </h2>

                <p className="body-copy mt-3 text-sm">
                  {service.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-forest"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="btn-primary mt-8 inline-flex items-center justify-center gap-2"
                >
                  Get a quotation
                  <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>

          <p className="body-copy mt-6 text-xs">
            Prices are introductory starting prices in South African Rand.
            Domain registration, hosting, premium tools, payment-provider
            charges, extensive content and additional functionality may be
            quoted separately. Final scope and pricing will be confirmed
            before work begins.
          </p>
        </div>
      </section>

      <CTA title="Let's build a website that works for your business." />
    </>
  )
}

// --------------------------------------------------
// PORTFOLIO / WORK PAGE
// --------------------------------------------------

export function Work() {
  const projects = [
    [
      'Business website',
      'A clean company website concept for a service-based business.',
      'Company profile',
      <img src={designStudioWorkspace}alt="" className="h-64"/>
    ],
    [
      'Construction website',
      'A project-led layout designed to showcase services and build trust.',
      'Construction',
      <img src={workConstruct}alt="" className="h-64"/>

    ],
    [
      'Online store',
      'A product-focused storefront concept with clear shopping journeys.',
      'E-commerce',
      <img src={workEcommerce}alt="" className="h-64"/>
    ],
  ]

  return (
    <>
      <PageHero
        eyebrow="Selected work & concepts"
        title="Good work should speak clearly."
        text="Explore the types of digital experiences we create. These are demonstration concepts and placeholders—not claims of completed client projects."
      />

      <section className="section-pad">
        <div className="container-pkd grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(([title, desc, tag]) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-[#e7e8df] bg-white"
            >
             
              

              <div className="p-6">
                <div className="eyebrow">
                  {tag} · DEMO CONCEPT
                </div>

                <h2 className="mt-3 font-heading text-xl font-extrabold text-forest">
                  {title}
                </h2>

                <p className="body-copy mt-3 text-sm">
                  {desc}
                </p>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest"
                >
                  Discuss a similar project
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA title="Want your business to be our next project?" />
    </>
  )
}

// --------------------------------------------------
// DIGITAL SOLUTIONS PAGE
// --------------------------------------------------

export function DigitalSolutions() {
  const items = [
    [
      'Search engine optimisation',
      'Improve the structure and content of your website so search engines and potential customers can understand it.',
    ],
    [
      'Website care & maintenance',
      'Keep your website updated with agreed content changes, software updates, backups and basic checks.',
    ],
    [
      'Digital marketing',
      'Build on your website with campaigns and content that help the right people discover your business.',
    ],
    [
      'Business automation',
      'Connect forms and website enquiries to practical workflows that reduce repetitive admin.',
    ],
  ]

  const maintenancePlans = [
    {
      name: 'Essential Care',
      price: 'R350',
      desc: 'For small business websites needing basic upkeep.',
      features: [
        'Uptime and basic functionality checks',
        'Monthly website backup',
        'Applicable software and security updates',
        'Basic technical support',
        'Up to 30 minutes of minor content updates monthly',
      ],
    },
    {
      name: 'Growth Care',
      price: 'R650',
      desc: 'For businesses that update their websites regularly.',
      features: [
        'Everything in Essential Care',
        'Fortnightly backups',
        'Up to 1 hour of minor content updates monthly',
        'Monthly website health report',
        'Broken-link and form checks',
        'Priority support',
      ],
      featured: true,
    },
    {
      name: 'Business Care',
      price: 'R1,200',
      desc: 'For businesses that rely heavily on their websites.',
      features: [
        'Everything in Growth Care',
        'Weekly backups',
        'Up to 2 hours of minor content updates monthly',
        'Monthly performance and technical review',
        'Basic SEO health checks',
        'Higher-priority support',
      ],
    },
  ]

  return (
    <>
      <PageHero
        eyebrow="Beyond the website"
        title="A digital foundation that can grow with you."
        text="Once your website is working well, we can help strengthen visibility, keep things maintained and connect useful business tools."
      />

      <section className="section-pad">
        <div className="container-pkd grid gap-5 md:grid-cols-2">
          {items.map(([title, description], index) => (
            <div
              key={title}
              className="rounded-xl border border-[#e7e8df] bg-white p-7"
            >
              <div className="font-heading text-sm font-extrabold text-gold">
                {String(index + 1).padStart(2, '0')}
              </div>

              <h2 className="mt-4 font-heading text-xl font-extrabold text-forest">
                {title}
              </h2>

              <p className="body-copy mt-3 text-sm">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-pkd">
          <SectionHeading
            eyebrow="Website maintenance"
            title="Keep your website healthy after launch."
            text="Choose an ongoing support plan for routine updates, backups and agreed small changes. Larger development work is scoped separately."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {maintenancePlans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-2xl border bg-white p-7 ${
                  plan.featured
                    ? 'border-gold shadow-lg'
                    : 'border-forest/10'
                }`}
              >
                <div className="eyebrow">{plan.name}</div>

                <div className="mt-4 font-heading text-4xl font-extrabold text-forest">
                  {plan.price}
                  <span className="ml-1 text-sm font-semibold">
                    / month
                  </span>
                </div>

                <p className="body-copy mt-3 text-sm">
                  {plan.desc}
                </p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-forest"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2"
                >
                  Enquire about maintenance
                  <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>

          <p className="body-copy mt-6 text-xs">
            Monthly prices are proposed introductory rates for existing,
            stable websites. Hosting, domain renewals, paid plugins, major
            fixes, new features and work beyond the included monthly update
            time are quoted separately. Support hours, response targets and
            cancellation terms must be agreed in the service agreement.
          </p>
        </div>
      </section>

      <CTA />
    </>
  )
}

// --------------------------------------------------
// ABOUT PAGE
// --------------------------------------------------

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Protea Khula Digital"
        title="We believe every business deserves a thoughtful digital presence."
        text="Protea Khula Digital is a South African digital agency focused on building useful, modern websites and practical digital solutions for businesses across the country."
      />

      <section className="section-pad">
        <div className="container-pkd grid items-center gap-12 lg:grid-cols-2">
          
          {/* <Placeholder
            label="Brand and creative studio"
            className="h-[390px] rounded-2xl"
          /> */}
          <img src={aboutCreativeStudio} alt="Brand and creative studio" />
          <div>
            <SectionHeading
              eyebrow="Our purpose"
              title="Make digital feel clear, useful and achievable."
              text="A website project can feel complicated when the choices, costs and technical language aren't clear. Our approach is to listen first, explain the options and build around the outcomes that matter to your business."
            />

            <p className="body-copy mt-5 text-sm">
              We work with businesses across South Africa, from early-stage
              entrepreneurs to established teams looking to improve their
              online presence.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="container-pkd">
          <SectionHeading
            eyebrow="Our principles"
            title="The way we want to work."
          />

          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {[
              [
                'Clarity',
                'Straightforward communication and clear project scope.',
              ],
              [
                'Craft',
                'Careful attention to usability, detail and responsive design.',
              ],
              [
                'Partnership',
                'A collaborative process with room to grow beyond launch.',
              ],
            ].map(([title, description]) => (
              <div
                className="rounded-xl bg-white p-6"
                key={title}
              >
                <h3 className="font-heading text-lg font-extrabold text-forest">
                  {title}
                </h3>

                <p className="body-copy mt-3 text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

// --------------------------------------------------
// CONTACT PAGE
// --------------------------------------------------

export function Contact() {
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    service: 'Business website',
    details: '',
    privacyConsent: false,
    _gotcha: '',
  })

  const update = (event) => {
    const { name, value, type, checked } = event.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')

    if (!endpoint) {
      setStatus('not-configured')
      setError(
        'The enquiry service has not been connected yet. Please email us directly for now.'
      )
      return
    }

    if (!form.privacyConsent) {
      setError('Please agree to the Privacy Notice before submitting.')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          business: form.business,
          service: form.service,
          details: form.details,
          privacy_consent: form.privacyConsent,
          privacy_notice_version: '2026-12-04',
          _gotcha: form._gotcha,
          _subject: `Website enquiry from ${form.name}`,
        }),
      })

      if (!response.ok) {
        throw new Error(
          'We could not send your enquiry. Please try again or email us directly.'
        )
      }

      setStatus('success')

      setForm({
        name: '',
        email: '',
        business: '',
        service: 'Business website',
        details: '',
        privacyConsent: false,
        _gotcha: '',
      })
    } catch (err) {
      setStatus('error')
      setError(
        err.message || 'Something went wrong. Please email us directly.'
      )
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Tell us what you want your website to do."
        text="Share a little about your business and your idea. We'll use the details to understand what you need and plan a useful next step."
      />

      <section className="section-pad">
        <div className="container-pkd grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-forest">
              Let's start with a conversation.
            </h2>

            <p className="body-copy mt-4 text-sm">
              Whether you need your first website, a redesign or an online
              store, tell us where you are and what you're hoping to achieve.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href="mailto:anele376@gmail.com"
                className="flex items-center gap-3 text-sm font-semibold"
              >
                <span className="rounded-lg bg-cream p-3 text-forest">
                  <Mail size={19} />
                </span>
                anele376@gmail.com
              </a>

              <div className="flex items-center gap-3 text-sm font-semibold">
                <span className="rounded-lg bg-cream p-3 text-forest">
                  <Globe size={19} />
                </span>
                Working with businesses across South Africa
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-cream p-6">
              <div className="eyebrow">A helpful first step</div>

              <h3 className="mt-3 font-heading text-lg font-extrabold text-forest">
                Not sure what you need?
              </h3>

              <p className="body-copy mt-2 text-sm">
                That's okay. Describe the challenge and we can help you work
                out the right type of website.
              </p>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="rounded-2xl border border-[#e5e7df] bg-white p-6 shadow-sm sm:p-8"
          >
            {status === 'success' ? (
              <div className="py-12 text-center">
                <CheckCircle2
                  size={42}
                  className="mx-auto text-forest"
                />

                <h2 className="mt-5 font-heading text-2xl font-extrabold text-forest">
                  Thank you for your enquiry.
                </h2>

                <p className="body-copy mt-3 text-sm">
                  Your message has been submitted. We'll be in touch using
                  the email address you provided.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setError('')
                  }}
                  className="btn-outline mt-6"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-heading text-xl font-extrabold text-forest">
                  Project enquiry
                </h2>

                <p className="body-copy mt-2 text-sm">
                  Fields marked * are required.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Your name *">
                    <input
                      required
                      maxLength="100"
                      name="name"
                      value={form.name}
                      onChange={update}
                      className="form-input"
                      placeholder="Full name"
                      autoComplete="name"
                    />
                  </Field>

                  <Field label="Email address *">
                    <input
                      required
                      type="email"
                      maxLength="254"
                      name="email"
                      value={form.email}
                      onChange={update}
                      className="form-input"
                      placeholder="you@business.co.za"
                      autoComplete="email"
                    />
                  </Field>

                  <Field label="Business name">
                    <input
                      maxLength="150"
                      name="business"
                      value={form.business}
                      onChange={update}
                      className="form-input"
                      placeholder="Your business"
                      autoComplete="organization"
                    />
                  </Field>

                  <Field label="What do you need?">
                    <select
                      name="service"
                      value={form.service}
                      onChange={update}
                      className="form-input"
                    >
                      <option>Business website</option>
                      <option>E-commerce website</option>
                      <option>Landing page</option>
                      <option>Website redesign</option>
                      <option>Custom web solution</option>
                      <option>SEO or digital marketing</option>
                      <option>Website maintenance</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="Tell us about your project">
                      <textarea
                        maxLength="3000"
                        name="details"
                        value={form.details}
                        onChange={update}
                        rows="5"
                        className="form-input"
                        placeholder="What does your business do? What would you like your website to achieve?"
                      />
                    </Field>
                  </div>
                </div>

                {/* Honeypot spam protection field */}
                <div className="sr-only" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input
                      tabIndex="-1"
                      autoComplete="off"
                      name="_gotcha"
                      value={form._gotcha}
                      onChange={update}
                    />
                  </label>
                </div>

                <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-muted">
                  <input
                    required
                    type="checkbox"
                    name="privacyConsent"
                    checked={form.privacyConsent}
                    onChange={update}
                    className="mt-1"
                  />

                  <span>
                    I agree that Protea Khula Digital may use the information
                    I submit to respond to this enquiry. I have read the{' '}
                    <Link
                      to="/privacy"
                      className="font-bold text-forest underline"
                    >
                      Privacy Notice
                    </Link>.
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}

                <button
                  disabled={status === 'sending'}
                  type="submit"
                  className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending'
                    ? 'Sending enquiry…'
                    : 'Send project enquiry'}
                  <Send size={16} />
                </button>

                {!endpoint && (
                  <p className="mt-4 text-[11px] leading-5 text-muted">
                    The form is built but not connected yet. Add your
                    Formspree endpoint to the project configuration before
                    launch. You can email us directly in the meantime.
                  </p>
                )}

                <p className="mt-3 text-[11px] leading-5 text-muted">
                  Please do not submit passwords, payment details or other
                  sensitive information.
                </p>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

// --------------------------------------------------
// PRIVACY PAGE
// --------------------------------------------------

export function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice"
        text="How Protea Khula Digital intends to handle information submitted through this website."
      />

      <section className="section-pad">
        <article className="container-pkd max-w-3xl space-y-7">
          <section>
            <h2 className="font-heading text-xl font-extrabold text-forest">
              Information we collect
            </h2>

            <p className="body-copy mt-3 text-sm">
              When you submit a project enquiry, we may collect your name,
              email address, business name, the service you are interested
              in and the project details you choose to provide.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-extrabold text-forest">
              Why we use it
            </h2>

            <p className="body-copy mt-3 text-sm">
              We use enquiry information to respond to your request, discuss
              a possible project, prepare a quotation and maintain relevant
              business communications. We do not ask you to submit
              passwords, payment card details or special personal
              information through this form.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-extrabold text-forest">
              Service providers and storage
            </h2>

            <p className="body-copy mt-3 text-sm">
              The enquiry form is designed to send submissions through a
              third-party form-processing provider configured by the website
              operator. Before launch, this notice must be updated with the
              provider's name, where information is stored or processed,
              applicable retention periods and any cross-border processing
              details.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-extrabold text-forest">
              Your choices and rights
            </h2>

            <p className="body-copy mt-3 text-sm">
              You may contact us to ask about personal information you have
              submitted, request access or correction, or raise a privacy
              concern. Applicable rights and requests will be handled in
              accordance with South African data-protection requirements.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-extrabold text-forest">
              Contact
            </h2>

            <p className="body-copy mt-3 text-sm">
              For privacy-related enquiries, email{' '}
              <a
                className="font-semibold text-forest underline"
                href="mailto:anele376@gmail.com"
              >
                anele376@gmail.com
              </a>.
            </p>
          </section>

          <p className="rounded-xl bg-cream p-5 text-xs leading-6 text-muted">
            Pre-launch action required: this is a starter notice, not a
            legal compliance certification. Confirm the responsible party
            details, Information Officer contact details, form provider,
            retention schedule, security measures and any international
            transfers before publishing the website or collecting personal
            information.
          </p>
        </article>
      </section>
    </>
  )
}

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-charcoal">
        {label}
      </span>
      {children}
    </label>
  )
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="container-pkd">
        <div className="eyebrow">{eyebrow}</div>

        <h1 className="display-title mt-5 max-w-4xl text-4xl font-extrabold text-forest sm:text-6xl">
          {title}
        </h1>

        <p className="body-copy mt-6 max-w-2xl text-base">
          {text}
        </p>
      </div>
    </section>
  )
}
