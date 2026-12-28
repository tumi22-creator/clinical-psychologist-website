
import { useState } from 'react'
import {
  ArrowRight,
  Menu,
  X,
  Heart,
  Brain,
  Leaf,
  ShieldCheck,
  CalendarDays,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
} from 'lucide-react'

const services = [
  {
    icon: Brain,
    title: 'Individual Therapy',
    description:
      'A supportive space to explore personal challenges, understand your experiences and work towards meaningful change.',
  },
  {
    icon: Heart,
    title: 'Emotional Wellbeing',
    description:
      'Support focused on emotional awareness, coping skills and developing healthier ways to navigate everyday life.',
  },
  {
    icon: Leaf,
    title: 'Personal Growth',
    description:
      'An opportunity to build self-understanding, strengthen resilience and explore your personal goals.',
  },
]

const approach = [
  {
    number: '01',
    title: 'A safe space',
    description:
      'A welcoming, respectful environment where you can feel heard without judgement.',
  },
  {
    number: '02',
    title: 'Understanding you',
    description:
      'Taking time to understand your experiences, needs and what matters to you.',
  },
  {
    number: '03',
    title: 'Working together',
    description:
      'A collaborative process that supports your individual goals and personal journey.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#35463d]">
      <header className="sticky top-0 z-50 border-b border-[#e8e7df] bg-[#faf9f6]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="leading-tight" onClick={closeMenu}>
            <span className="block font-serif text-2xl tracking-wide text-[#35463d]">
              Your Practice
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#879187]">
              Psychology & Wellbeing
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a className="nav-link" href="#home">Home</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#approach">My approach</a>
            <a className="rounded-full bg-[#52695b] px-6 py-3 text-sm text-white transition hover:bg-[#3f5548]" href="#contact">
              Get in touch
            </a>
          </div>

          <button
            className="rounded-lg p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#e8e7df] bg-[#faf9f6] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {[
                ['Home', '#home'],
                ['About', '#about'],
                ['Services', '#services'],
                ['My approach', '#approach'],
                ['Get in touch', '#contact'],
              ].map(([label, href]) => (
                <a key={href} href={href} onClick={closeMenu} className="nav-link">
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-10">
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8a9a8c]">
              A space for understanding and growth
            </p>
            <h1 className="font-serif text-5xl leading-[1.12] text-[#35463d] md:text-6xl lg:text-7xl">
              Your journey
              <span className="block italic text-[#819485]">matters.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-[#6d786f]">
              A welcoming space to pause, reflect and explore the things that
              matter to you. Take the first step towards greater understanding
              and emotional wellbeing.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 rounded-full bg-[#52695b] px-7 py-4 text-sm text-white transition hover:bg-[#3f5548]">
                Make an enquiry <ArrowRight size={17} />
              </a>
              <a href="#about" className="text-sm font-medium text-[#52695b] hover:underline">
                Learn more
              </a>
            </div>
            <div className="mt-12 flex items-center gap-3 text-sm text-[#7c887e]">
              <ShieldCheck size={19} className="text-[#829786]" />
              <span>A respectful and confidential environment</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[48%_48%_12px_12px] border border-[#dce2d8]" />
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85"
              alt="Sunlight filtering through a peaceful green forest"
              className="relative h-[440px] w-full rounded-[48%_48%_12px_12px] object-cover md:h-[540px]"
            />
            <div className="absolute -bottom-6 -left-5 max-w-[230px] rounded-xl bg-white p-5 shadow-lg">
              <p className="font-serif text-xl italic text-[#52695b]">
                “A space to be heard.”
              </p>
              <p className="mt-2 text-xs leading-5 text-[#879187]">
                Support, understanding and a step forward.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-[#e8e7df] bg-[#f1f2ec] px-6 py-12">
          <div className="mx-auto grid max-w-6xl gap-8 text-center md:grid-cols-3">
            <div>
              <Heart className="mx-auto mb-3 text-[#819485]" size={25} />
              <h3 className="font-serif text-xl">Compassion</h3>
              <p className="mt-2 text-sm text-[#778178]">Care that begins with listening.</p>
            </div>
            <div>
              <ShieldCheck className="mx-auto mb-3 text-[#819485]" size={25} />
              <h3 className="font-serif text-xl">Respect</h3>
              <p className="mt-2 text-sm text-[#778178]">Your experiences deserve respect.</p>
            </div>
            <div>
              <Leaf className="mx-auto mb-3 text-[#819485]" size={25} />
              <h3 className="font-serif text-xl">Growth</h3>
              <p className="mt-2 text-sm text-[#778178]">Progress at your own pace.</p>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 lg:px-10">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1100&q=85"
              alt="Calm and welcoming interior with natural light"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="max-w-xl">
            <p className="section-label">A little about me</p>
            <h2 className="section-heading">
              Understanding is where change begins.
            </h2>
            <p className="mt-6 leading-8 text-[#748077]">
              Welcome. I believe that every person has a unique story and
              deserves to be met with empathy, care and respect.
            </p>
            <p className="mt-4 leading-8 text-[#748077]">
              This practice is intended to offer a thoughtful space where
              individuals can explore their experiences and work towards
              greater self-understanding.
            </p>
            <p className="mt-4 text-sm italic text-[#8a978d]">
              Personal biography, qualifications and professional registration
              details will be added after confirmation.
            </p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline">
              Start a conversation <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section id="services" className="bg-[#f1f2ec] px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-label">How I can support you</p>
              <h2 className="section-heading">Areas of support</h2>
              <p className="mt-5 leading-7 text-[#748077]">
                The following are sample service descriptions for this website
                concept. The actual services offered will be confirmed with the
                practitioner.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article key={service.title} className="rounded-2xl border border-[#e3e5dc] bg-[#faf9f6] p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-7 inline-flex rounded-full bg-[#e9eee7] p-4 text-[#718675]">
                      <Icon size={25} />
                    </div>
                    <h3 className="font-serif text-2xl">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#78837a]">
                      {service.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="approach" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">The process</p>
            <h2 className="section-heading">A thoughtful approach</h2>
            <p className="mt-5 leading-7 text-[#748077]">
              Every person's experience is different. The intention is to make
              space for an approach that respects your individual needs.
            </p>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {approach.map((item) => (
              <div key={item.number} className="border-t border-[#dce2d8] pt-6">
                <span className="font-serif text-4xl italic text-[#a3b1a3]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#78837a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#52695b] px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d5dfd5]">
              Taking the first step
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              You don't have to have everything figured out.
            </h2>
            <p className="mt-5 leading-7 text-[#e0e7df]">
              Reaching out can be a simple first step. Enquiries are welcome.
            </p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#faf9f6] px-7 py-4 text-sm font-semibold text-[#405548] transition hover:bg-white">
              Get in touch <ArrowRight size={17} />
            </a>
          </div>
        </section>

        <section id="contact" className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 lg:px-10">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="section-heading">Let's start with a conversation.</h2>
            <p className="mt-6 max-w-md leading-8 text-[#748077]">
              If you would like to make an enquiry, use the contact form.
              Practice contact details and appointment arrangements will be
              added once confirmed.
            </p>
            <div className="mt-10 space-y-6 text-sm text-[#6f7d72]">
              <div className="flex items-center gap-4">
                <Mail className="text-[#819485]" size={20} />
                <span>Email address to be confirmed</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-[#819485]" size={20} />
                <span>Telephone number to be confirmed</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="text-[#819485]" size={20} />
                <span>Practice location to be confirmed</span>
              </div>
              <div className="flex items-center gap-4">
                <CalendarDays className="text-[#819485]" size={20} />
                <span>Appointment availability to be confirmed</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5e6df] bg-white p-7 shadow-sm md:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto text-[#718675]" size={42} />
                <h3 className="mt-5 font-serif text-2xl">Thank you for trying the demo.</h3>
                <p className="mt-3 text-sm leading-7 text-[#78837a]">
                  This sample form does not send or store enquiries. A secure
                  contact method will be configured before the website goes live.
                </p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold text-[#52695b] hover:underline">
                  Submit another demo enquiry
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl">Make an enquiry</h3>
                <p className="mt-2 text-sm text-[#89938a]">
                  Please provide basic contact details only.
                </p>
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="name" className="form-label">Your name</label>
                    <input id="name" name="name" required className="form-input" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input id="email" name="email" type="email" required className="form-input" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="form-label">Contact number (optional)</label>
                    <input id="phone" name="phone" type="tel" className="form-input" placeholder="Your contact number" />
                  </div>
                  <p className="text-xs leading-5 text-[#89938a]">
                    Demo only: do not enter health information or details about
                    personal circumstances. This form does not transmit data.
                  </p>
                  <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-full bg-[#52695b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#3f5548]">
                    Try the demo form <ArrowRight size={17} />
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e8e7df] bg-[#f1f2ec] px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-xl">Your Practice</p>
            <p className="mt-1 text-xs text-[#879187]">Psychology & Wellbeing</p>
          </div>
          <p className="text-xs text-[#879187]">
            © {new Date().getFullYear()} Your Practice. Sample website concept.
          </p>
          <a href="#home" className="text-sm text-[#52695b] hover:underline">
            Back to top ↑
          </a>
        </div>
        <p className="mx-auto mt-7 max-w-7xl text-xs leading-5 text-[#89938a]">
          This is a demonstration website. Practitioner details, services,
          professional credentials, contact information and privacy arrangements
          must be verified before publication.
        </p>
      </footer>
    </div>
  )
}

export default App
