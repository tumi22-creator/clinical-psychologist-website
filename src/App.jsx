
import { useState } from 'react'
import {
  ArrowRight,
  Menu,
  X,
  Heart,
  Brain,
  Users,
  BookOpen,
  ShieldCheck,
  MapPin,
  Monitor,
  GraduationCap,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    icon: Brain,
    title: 'Individual psychotherapy',
    description:
      'A collaborative space to explore emotional difficulties, life experiences, relationships and personal goals.',
  },
  {
    icon: Heart,
    title: 'Child and adolescent therapy',
    description:
      'Psychological support that considers the developmental, emotional, family and social experiences of children and adolescents.',
  },
  {
    icon: Users,
    title: 'Couples and family therapy',
    description:
      'Support for navigating relationship difficulties, family dynamics, communication and patterns of interaction.',
  },
  {
    icon: Sparkles,
    title: 'Psychological assessments',
    description:
      'Psychological assessment services. The purpose and type of assessment can be discussed when making an enquiry.',
  },
  {
    icon: Monitor,
    title: 'Online psychotherapy',
    description:
      'Psychological support through online sessions, subject to suitability and the arrangements agreed with the practice.',
  },
  {
    icon: BookOpen,
    title: 'Research, training and consultation',
    description:
      'Professional consultation, research-related work, training and workshops in relevant areas of psychology and mental health.',
  },
]

const values = [
  {
    title: 'Inclusive',
    description: 'Respecting the diversity of people, identities, relationships and lived experiences.',
  },
  {
    title: 'Affirming',
    description: 'Recognising each person with dignity, acceptance and respect.',
  },
  {
    title: 'Evidence-based',
    description: 'Drawing on psychological knowledge and therapeutic approaches.',
  },
  {
    title: 'Collaborative',
    description: 'Working together towards goals that reflect each person’s needs.',
  },
]

const interests = [
  'Depression and mood difficulties',
  'Anxiety and stress',
  'Trauma and adverse childhood experiences',
  'Maternal and perinatal mental health',
  'Child and adolescent emotional difficulties',
  'Grief and loss',
  'Relationship and family difficulties',
  'Parenting and parent-child relationships',
  'Life transitions and adjustment',
  'Identity, self-esteem and personal development',
  'Emotional regulation',
  'Substance use and addiction',
  'Sexuality and gender diversity',
  'Stigma, discrimination and social exclusion',
  'Occupational stress and burnout',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

const navItems = [
  ['Home', '#home'],
  ['About me', '#about'],
  ['Qualifications', '#qualifications'],
  ['Services', '#services'],
  ['My approach', '#approach'],
  ['Research & publications', '#research'],
  ['Fees & FAQs', '#fees'],
  ['Contact', '#contact'],
]

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#35463d]">
      <a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:shadow-lg"
>
  Skip to main content
</a>
      <header className="sticky top-0 z-50 border-b border-[#e8e7df] bg-[#faf9f6]/95 backdrop-blur">
        <nav
  aria-label="Main navigation"
  className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
>
          <a href="#home" className="leading-tight" onClick={closeMenu}>
            <span className="block font-serif text-xl tracking-wide text-[#35463d] md:text-2xl">
              Thembisile Dlamini
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#879187] md:text-[10px]">
              Clinical Psychologist
            </span>
          </a>

          <div className="hidden items-center gap-4 xl:flex">
            {navItems.map(([label, href]) => (
              <a key={href} className="nav-link" href={href}>
                {label}
              </a>
            ))}
            <a
              className="rounded-full bg-[#52695b] px-5 py-3 text-sm text-white transition hover:bg-[#3f5548]"
              href="#contact"
            >
              Make an enquiry
            </a>
          </div>

          <button
            className="rounded-lg p-2 xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#e8e7df] bg-[#faf9f6] px-6 py-5 xl:hidden">
            <div className="flex flex-col gap-5">
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="nav-link"
                >
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="w-fit rounded-full bg-[#52695b] px-5 py-3 text-sm text-white"
              >
                Make an enquiry
              </a>
            </div>
          </div>
        )}
      </header>

     <main id="main-content">
        {/* HERO */}
        <section
          id="home"
          className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-10"
        >
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.23em] text-[#8a9a8c]">
              Inclusive · Affirming · Collaborative
            </p>

            <h1 className="font-serif text-5xl leading-[1.12] text-[#35463d] md:text-6xl lg:text-7xl">
              A space to be heard,
              <span className="mt-2 block italic text-[#819485]">
                understood and supported.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#6d786f]">
              Welcome to the practice of Thembisile Dlamini, Clinical
              Psychologist. Psychological services offered with care,
              respect and an appreciation of each person's unique experiences.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#7c887e]">
              In-person consultations in Linden, Randburg, Johannesburg,
              and online psychological services.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#52695b] px-7 py-4 text-sm text-white transition hover:bg-[#3f5548]"
              >
                Enquire about appointments <ArrowRight size={17} />
              </a>
              <a
                href="#about"
                className="text-sm font-medium text-[#52695b] hover:underline"
              >
                Meet the psychologist
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm text-[#7c887e]">
              <ShieldCheck size={19} className="text-[#829786]" />
              <span>Inclusive, affirming and respectful care</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[48%_48%_12px_12px] border border-[#dce2d8]" />
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85"
              alt="Sunlight filtering through a green forest"
              className="relative h-[440px] w-full rounded-[48%_48%_12px_12px] object-cover md:h-[540px]"
            />
            <div className="absolute -bottom-6 -left-5 max-w-[245px] rounded-xl bg-white p-5 shadow-lg">
              <p className="font-serif text-xl italic text-[#52695b]">
                A space for every story.
              </p>
              <p className="mt-2 text-xs leading-5 text-[#879187]">
                Understanding, connection and meaningful change.
              </p>
            </div>
          </div>
        </section>

        {/* PRACTICE PRINCIPLES */}
        <section className="border-y border-[#e8e7df] bg-[#f1f2ec] px-6 py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-9 max-w-2xl text-center">
              <p className="section-label">The foundation of the practice</p>
              <h2 className="mt-3 font-serif text-3xl">
                Care grounded in four principles
              </h2>
            </div>

            <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.title}>
                  <h3 className="font-serif text-2xl text-[#52695b]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#778178]">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 lg:px-10"
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
              alt="Warm and welcoming interior with natural light"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>

          <div className="max-w-xl">
            <p className="section-label">About the psychologist</p>
            <h2 className="section-heading">
              Meet Thembisile Dlamini.
            </h2>

            <p className="mt-6 leading-8 text-[#748077]">
              Thembisile Dlamini is a Clinical Psychologist based in
              Linden, Randburg, Johannesburg. She holds a Master's degree
              in Clinical Psychology, obtained with distinction from the
              University of South Africa (UNISA).
            </p>

            <p className="mt-4 leading-8 text-[#748077]">
              Her clinical experience includes work with children,
              adolescents, adults and older persons in both inpatient and
              outpatient settings. Her professional journey includes
              internship training at Weskoppies Psychiatric Hospital and
              community service at Chris Hani Baragwanath Academic Hospital.
            </p>

            <p className="mt-4 leading-8 text-[#748077]">
              Her interests include mental health, identity, sexuality and
              gender diversity, resilience and belonging. She welcomes
              individuals, couples and families from diverse backgrounds.
            </p>

            <div className="mt-8 rounded-xl bg-[#f1f2ec] p-6">
              <div className="flex items-start gap-4">
                <GraduationCap
                  size={25}
                  className="mt-1 shrink-0 text-[#819485]"
                />
                <div>
                  <h3 className="font-serif text-xl">
                    Clinical Psychology
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#78837a]">
                    MA Clinical Psychology (Cum Laude), University of
                    South Africa.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#78837a]">
                    PhD in Psychology — currently in progress.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline"
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
        </section>

        {/* QUALIFICATIONS AND AFFILIATIONS */}
        <section
          id="qualifications"
          className="bg-[#faf9f6] px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-label">Professional background</p>
              <h2 className="section-heading">
                Qualifications and professional affiliations.
              </h2>
              <p className="mt-5 leading-7 text-[#748077]">
                Academic training, professional development and
                involvement in the psychology profession.
              </p>
            </div>

            <div className="mt-14 grid gap-12 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="text-[#819485]" size={25} />
                  <h3 className="font-serif text-2xl">
                    Academic qualifications
                  </h3>
                </div>

                <div className="mt-7 space-y-6">
                  {[
                    {
                      title: 'PhD in Psychology',
                      detail: 'University of South Africa (UNISA)',
                      status: 'In progress',
                    },
                    {
                      title: 'MA Clinical Psychology',
                      detail: 'University of South Africa (UNISA)',
                      status: 'Cum Laude',
                    },
                    {
                      title: 'BA Honours in Psychology',
                      detail: 'University of South Africa (UNISA)',
                    },
                    {
                      title: 'BA Social Science',
                      detail: 'University of South Africa (UNISA)',
                    },
                  ].map((qualification) => (
                    <div
                      key={qualification.title}
                      className="border-l-2 border-[#bdc9bd] pl-5"
                    >
                      <h4 className="font-semibold text-[#526257]">
                        {qualification.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#78837a]">
                        {qualification.detail}
                      </p>
                      {qualification.status && (
                        <p className="mt-2 text-xs font-medium text-[#819485]">
                          {qualification.status}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl bg-[#f1f2ec] p-6">
                  <p className="text-sm font-semibold text-[#526257]">
                    Council Graduate Excellence Award
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#78837a]">
                    University of South Africa (UNISA).
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-[#819485]" size={25} />
                  <h3 className="font-serif text-2xl">
                    Professional affiliations
                  </h3>
                </div>

                <div className="mt-7 space-y-6">
                  <div className="rounded-xl border border-[#e3e5dc] p-6">
                    <h4 className="font-semibold text-[#526257]">
                      Health Professions Council of South Africa (HPCSA)
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-[#78837a]">
                      Registered Clinical Psychologist.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e3e5dc] p-6">
                    <h4 className="font-semibold text-[#526257]">
                      Psychological Society of South Africa (PsySSA)
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-[#78837a]">
                      Professional affiliation.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e3e5dc] p-6">
                    <h4 className="font-semibold text-[#526257]">
                      Sexuality and Gender Division (SGD), PsySSA
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-[#78837a]">
                      Secretary and Executive Committee Member,
                      2025–2027.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e3e5dc] p-6">
                    <h4 className="font-semibold text-[#526257]">
                      Board of Healthcare Funders (BHF)
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-[#78837a]">
                      Practice number to be confirmed by the practice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="bg-[#f1f2ec] px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-label">Services</p>
              <h2 className="section-heading">Psychological services</h2>
              <p className="mt-5 leading-7 text-[#748077]">
                A range of psychological services for individuals,
                couples and families. The appropriate service can be
                discussed when making an enquiry.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon

                return (
                  <article
                    key={service.title}
                    className="rounded-2xl border border-[#e3e5dc] bg-[#faf9f6] p-8 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-7 inline-flex rounded-full bg-[#e9eee7] p-4 text-[#718675]">
                      <Icon size={25} />
                    </div>
                    <h3 className="font-serif text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#78837a]">
                      {service.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section
          id="approach"
          className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Therapeutic approach</p>
            <h2 className="section-heading">
              Understanding the person within their world.
            </h2>
            <p className="mt-5 leading-8 text-[#748077]">
              Grounded primarily in systemic psychotherapy, the practice
              recognises that people are shaped by their relationships,
              families, communities and wider social and cultural
              environments.
            </p>
            <p className="mt-4 leading-8 text-[#748077]">
              The therapeutic process is collaborative, integrative and
              trauma-informed. Depending on the person's needs and goals,
              it may draw on psychodynamic, cognitive behavioural,
              schema-based, solution-focused, mindfulness-based and
              person-centred approaches.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                number: '01',
                title: 'Understanding context',
                description:
                  "Exploring the relationships, experiences and environments that shape each person's life.",
              },
              {
                number: '02',
                title: 'Working collaboratively',
                description:
                  'Developing a shared understanding of the concerns and goals that matter to the person.',
              },
              {
                number: '03',
                title: 'An individualised process',
                description:
                  'Considering personal circumstances, developmental stage, preferences and needs.',
              },
            ].map((item) => (
              <div
                key={item.number}
                className="border-t border-[#dce2d8] pt-6"
              >
                <span className="font-serif text-4xl italic text-[#a3b1a3]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#78837a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CLINICAL INTERESTS */}
        <section className="bg-[#f1f2ec] px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-label">Areas of clinical interest</p>
              <h2 className="section-heading">
                Experiences we can explore together.
              </h2>
              <p className="mt-5 leading-7 text-[#748077]">
                Areas of clinical interest include the following.
                Individual needs and the suitability of services are
                considered during consultation.
              </p>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {interests.map((interest) => (
                <div
                  key={interest}
                  className="flex items-start gap-3 rounded-xl border border-[#e3e5dc] bg-[#faf9f6] p-4"
                >
                  <span className="mt-1 text-[#819485]">•</span>
                  <span className="text-sm leading-6 text-[#68766c]">
                    {interest}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
           
        {/* RESEARCH AND PUBLICATIONS */}
        <section
          id="research"
          className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Research and professional contributions</p>
            <h2 className="section-heading">
              Research, publications and training.
            </h2>
            <p className="mt-5 leading-8 text-[#748077]">
              Alongside her clinical work, Thembisile is involved in
              psychological research, professional development and
              contributions to conversations about mental health,
              sexuality and gender diversity.
            </p>
          </div>

          <div className="mt-14 rounded-2xl bg-[#f1f2ec] p-8 md:p-10">
            <p className="section-label">Current research</p>
            <h3 className="mt-4 font-serif text-2xl text-[#35463d]">
              PhD research in Psychology
            </h3>
            <p className="mt-4 max-w-3xl leading-8 text-[#748077]">
              Her doctoral research explores the psychosocial experiences
              of Black African immigrant lesbian women living in urban
              and township contexts in South Africa.
            </p>
            <p className="mt-4 text-sm text-[#879187]">
              University of South Africa (UNISA) · In progress
            </p>
          </div>

          <div className="mt-14">
            <p className="section-label text-center">Selected publications</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <article className="rounded-2xl border border-[#e3e5dc] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#819485]">
                  2026 · Journal publication
                </p>
                <h3 className="mt-4 font-serif text-xl leading-7">
                  Updated LGBTQIA+ Affirmative Practice Guidelines for
                  (South) African Psychology and Mental Health Care
                  Professionals: An Intervention Tool in Hate Studies.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#78837a]">
                  Co-authored publication in the South African Journal
                  of Psychology.
                </p>
                <a
                  href="https://doi.org/10.1177/00812463261481323"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline"
                >
                  Read publication <ArrowRight size={15} />
                </a>
              </article>

              <article className="rounded-2xl border border-[#e3e5dc] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#819485]">
                  2025 · Professional guidelines
                </p>
                <h3 className="mt-4 font-serif text-xl leading-7">
                  Practice Guidelines for Psychology Professionals
                  Working with Sexually and Gender-Diverse People
                  (Second Edition).
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#78837a]">
                  A PsySSA professional practice guidelines publication.
                  Co-authored.
                </p>
                <a
                  href="https://www.psyssa.com/wp-content/uploads/2025/03/SGD-Guidelines-Working-with-sexually-and-gender-diverse-people-2nd-ed-online-11-Mrch.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline"
                >
                  Read guidelines <ArrowRight size={15} />
                </a>
              </article>

              <article className="rounded-2xl border border-[#e3e5dc] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#819485]">
                  2026 · Opinion article
                </p>
                <h3 className="mt-4 font-serif text-xl leading-7">
                  Queer Pride in (South) Africa – From Stonewall to
                  ‘Stonewalling’.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#78837a]">
                  Co-authored with Pierre Brouard and published on
                  MambaOnline.
                </p>
                <a
                  href="https://www.mambaonline.com/2026/06/04/opinion-queer-pride-in-south-africa-from-stonewall-to-stonewalling/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline"
                >
                  Read article <ArrowRight size={15} />
                </a>
              </article>

              <article className="rounded-2xl border border-[#e3e5dc] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#819485]">
                  2025 · Thought leadership
                </p>
                <h3 className="mt-4 font-serif text-xl leading-7">
                  What happens when queer rural lives are left out of care?
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#78837a]">
                  Published in the Mail & Guardian Thought Leader section.
                </p>
                <a
                  href="https://mg.co.za/thought-leader/2025-09-11-what-happens-when-queer-rural-lives-are-left-out-of-care/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52695b] hover:underline"
                >
                  Read article <ArrowRight size={15} />
                </a>
              </article>

            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm leading-7 text-[#78837a]">
              Explore more research and academic contributions.
            </p>
            <a
              href="https://www.researchgate.net/profile/Thembisile-Dlamini-4/research"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#52695b] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3f5548]"
            >
              View ResearchGate profile <ArrowRight size={16} />
            </a>
          </div>
        </section>
   
        {/* FEES AND FAQS */}
        <section
          id="fees"
          className="bg-[#f1f2ec] px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="section-label">Fees and frequently asked questions</p>
              <h2 className="section-heading">
                Practical information before getting started.
              </h2>
              <p className="mt-5 leading-7 text-[#748077]">
                Find out more about consultation arrangements and what
                to expect when contacting the practice.
              </p>
            </div>

            <div className="mt-12 rounded-2xl border border-[#e3e5dc] bg-[#faf9f6] p-7 md:p-9">
              <h3 className="font-serif text-2xl">Consultation fees</h3>
              <p className="mt-4 leading-7 text-[#748077]">
                Please contact the practice directly for current
                consultation fees and information about payment
                arrangements.
              </p>
              <p className="mt-3 text-sm text-[#879187]">
                Fee information and medical aid arrangements will be
                confirmed by the practice.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {[
                {
                  question: 'Are consultations available online?',
                  answer:
                    'Yes. Online psychological services are offered, subject to suitability and arrangements agreed with the practice.',
                },
                {
                  question: 'Where is the practice located?',
                  answer:
                    'The practice is located at 10 Standard Drive, Pine Park, Linden, Randburg, Johannesburg, Gauteng.',
                },
                {
                  question: 'Who can enquire about services?',
                  answer:
                    'Individuals, couples and families are welcome to enquire. Services for children and adolescents can also be discussed with the practice.',
                },
                {
                  question: 'Can I claim consultation fees from my medical aid?',
                  answer:
                    'Please contact the practice to confirm medical aid arrangements, available documentation and any applicable requirements.',
                },
                {
                  question: 'What is the cancellation policy?',
                  answer:
                    'Please request the current cancellation and missed-appointment policy from the practice when arranging a consultation.',
                },
                {
                  question: 'How do I arrange an appointment?',
                  answer:
                    'Contact the practice directly to enquire about availability, consultation options and appointment arrangements.',
                },
                {
                  question: 'What should I do in an emergency?',
                  answer:
                    'This website is not an emergency service. If you or someone else is in immediate danger, contact local emergency services or go to the nearest emergency department.',
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-[#e3e5dc] bg-[#faf9f6] p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#526257]">
                    {faq.question}
                    <span className="text-xl text-[#819485] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-[#e8e7df] pt-4 text-sm leading-7 text-[#78837a]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="bg-[#52695b] px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d5dfd5]">
              Taking the first step
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Every person's story deserves to be heard.
            </h2>
            <p className="mt-5 leading-7 text-[#e0e7df]">
              If you would like to enquire about psychological services,
              you are welcome to get in touch with the practice.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#faf9f6] px-7 py-4 text-sm font-semibold text-[#405548] transition hover:bg-white"
            >
              Contact the practice <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 lg:px-10"
        >
          <div>
            <p className="section-label">Contact and location</p>
            <h2 className="section-heading">
              Connect with the practice.
            </h2>

            <p className="mt-6 max-w-md leading-8 text-[#748077]">
              The practice is based in Linden, Randburg, Johannesburg.
              Both in-person and online psychological services are
              offered.
            </p>

            <div className="mt-10 space-y-7 text-sm text-[#6f7d72]">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-[#819485]" size={21} />
                <div>
                  <h3 className="font-semibold text-[#526257]">
                    Practice address
                  </h3>
                  <p className="mt-2 leading-6">
                    10 Standard Drive, Pine Park,<br />
                    Linden, Randburg,<br />
                    Johannesburg, Gauteng,<br />
                    South Africa.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Monitor className="mt-1 shrink-0 text-[#819485]" size={21} />
                <div>
                  <h3 className="font-semibold text-[#526257]">
                    Consultation options
                  </h3>
                  <p className="mt-2 leading-6">
                    In-person consultations and online psychological
                    services.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/10+Standard+Drive+Pine+Park"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full border border-[#bdc9bd] px-6 py-3 text-sm font-semibold text-[#52695b] transition hover:bg-[#f1f2ec]"
            >
              View directions on Google Maps <ArrowRight size={16} />
            </a>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[#e5e6df] bg-white p-8 shadow-sm md:p-10">
            <div className="mb-6 inline-flex w-fit rounded-full bg-[#e9eee7] p-4 text-[#718675]">
              <Heart size={27} />
            </div>

            <h3 className="font-serif text-3xl">
              Enquiries and appointments
            </h3>

            <p className="mt-4 leading-7 text-[#78837a]">
              For information about services, consultation arrangements
              and appointment availability, please contact the practice
              directly.
            </p>

            <p className="mt-5 text-sm leading-6 text-[#89938a]">
              Direct contact details and online appointment booking
              arrangements will be added once confirmed by the practice.
            </p>

            <div className="mt-8 rounded-xl bg-[#f1f2ec] p-5">
              <p className="text-sm font-semibold text-[#526257]">
                Thembisile Dlamini
              </p>
              <p className="mt-1 text-xs text-[#879187]">
                Clinical Psychologist
              </p>
              <p className="mt-3 text-xs leading-5 text-[#879187]">
                Please do not submit confidential health or personal
                information through this website.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e8e7df] bg-[#f1f2ec] px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-xl">Thembisile Dlamini</p>
            <p className="mt-1 text-xs text-[#879187]">
              Clinical Psychologist
            </p>
          </div>

          <p className="text-xs text-[#879187]">
            © {new Date().getFullYear()} Thembisile Dlamini. All rights reserved.
          </p>

          <a href="/privacy" className="text-sm text-[#52695b] hover:underline">
            Privacy Policy
          </a>

          <a
            href="#home"
            className="text-sm text-[#52695b] hover:underline"
          >
            Back to top ↑
          </a>
        </div>

        <p className="mx-auto mt-7 max-w-7xl text-xs leading-5 text-[#89938a]">
          Website information is provided for general practice
          information. Please contact the practice to confirm services
          and appointment arrangements.
        </p>
      </footer>
    </div>
  )
}

export default App
