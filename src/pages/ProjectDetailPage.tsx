import { ResponsiveImage } from '../components/ResponsiveImage'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PdfDocumentViewer } from '../components/PdfDocumentViewer'
import { StepModelPlaceholder } from '../components/StepModelPlaceholder'
import { StepModelViewer } from '../components/StepModelViewer'
import { projects, type ProjectItem } from '../data/profile'

type ProjectStory = NonNullable<ProjectItem['story']>
type EngineeringCaseStudy = NonNullable<ProjectItem['engineeringCaseStudy']>
type TechnicalCaseStudy = NonNullable<ProjectItem['technicalCaseStudy']>
type WalkthroughNotes = NonNullable<ProjectItem['walkthrough']>

const WalkthroughContext = createContext<WalkthroughNotes>({})

/** Returns the id of the last tracked element whose top has passed 40% of the viewport. */
function useActiveMarker(selector: string) {
  const [active, setActive] = useState<{ id: string; label: string } | null>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector))
      if (nodes.length === 0) return
      const key = (node: HTMLElement) => node.dataset.noteId ?? node.id
      const label = (node: HTMLElement) => node.dataset.noteLabel ?? node.dataset.navLabel ?? ''
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = nodes[0]
      if (atBottom) {
        current = nodes[nodes.length - 1]
      } else {
        const line = window.innerHeight * 0.4
        for (const node of nodes) {
          if (node.getBoundingClientRect().top <= line) current = node
        }
      }
      setActive((previous) => (previous?.id === key(current) ? previous : { id: key(current), label: label(current) }))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [selector])

  return active
}

/** On phones the side panel does not follow the reader, so each note is shown inside its section. */
function InlineNote({ id }: { id: string }) {
  const note = useContext(WalkthroughContext)[id]
  if (!note) return null
  return (
    <div className="flex gap-3 border-l-2 border-ochre-500 bg-ochre-50 px-4 py-3 lg:hidden">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ochre-700">{note.title}</p>
        <p className="mt-1 text-base leading-relaxed text-ink">{note.text}</p>
      </div>
    </div>
  )
}

/* ---------- shared building blocks ---------- */

const panel = 'border border-forest-line/50 bg-forest-surface'

function Section({
  id,
  nav,
  eyebrow,
  title,
  intro,
  children
}: {
  id: string
  nav?: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section id={id} data-nav-label={nav ?? eyebrow} data-note-id={id} className="scroll-mt-24 space-y-5 border-t border-line/60 pt-7 md:pt-9">
      <header className="space-y-2">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-forest-accent">
          <span aria-hidden="true" className="h-px w-8 bg-ochre-500" />
          {eyebrow}
        </p>
        <h2 className="text-2xl font-bold leading-tight text-ink md:text-3xl">{title}</h2>
        {intro ? <p className="max-w-3xl text-base leading-relaxed text-body md:text-lg">{intro}</p> : null}
      </header>
      <InlineNote id={id} />
      {children}
    </section>
  )
}

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" strokeLinecap="square" />
    </svg>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-relaxed text-body md:text-lg">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-ochre-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 p-4 ${panel}`}>
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center bg-forest-accent text-forest-base">
            <CheckIcon className="h-3.5 w-3.5" />
          </span>
          <span className="text-base leading-relaxed text-ink">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="border border-forest-line/60 bg-forest-base/60 px-2.5 py-1 text-sm font-semibold text-ink">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Numbered signal-chain style flow used for architectures and concept elements. */
function FlowChain({ nodes, label }: { nodes: Array<{ title: string; description: string }>; label: string }) {
  return (
    <ol className="relative" aria-label={label}>
      <span aria-hidden="true" className="absolute bottom-6 left-[1.05rem] top-6 w-px bg-forest-line/70" />
      {nodes.map((node, index) => (
        <li key={node.title} className="relative grid grid-cols-[2.2rem_1fr] gap-4 pb-3 last:pb-0">
          <span className="relative z-10 mt-3 grid h-[2.1rem] w-[2.1rem] place-items-center border border-forest-accent bg-forest-accent text-sm font-extrabold text-forest-base">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className={`px-4 py-3 md:px-5 ${panel}`}>
            <h3 className="text-base font-bold text-ink md:text-lg">{node.title}</h3>
            <p className="mt-1 text-base leading-relaxed text-body">{node.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function ProblemResponseGrid({ items }: { items: Array<{ problem: string; response: string }> }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.problem} className={`flex flex-col ${panel}`}>
          <div className="border-b border-forest-line/40 px-5 py-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ochre-700">Problem</p>
            <h3 className="mt-1 text-base font-bold leading-snug text-ink md:text-lg">{item.problem}</h3>
          </div>
          <div className="flex-1 bg-forest-base/40 px-5 py-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-forest-accent">Response</p>
            <p className="mt-1 text-base leading-relaxed text-body">{item.response}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function TabbedLists({ sections }: { sections: Array<{ title: string; items: string[] }> }) {
  const [active, setActive] = useState(0)
  const current = sections[Math.min(active, sections.length - 1)]

  return (
    <div className={panel}>
      <div role="tablist" aria-label="Design areas" className="flex overflow-x-auto border-b border-forest-line/50">
        {sections.map((section, index) => {
          const selected = index === active
          return (
            <button
              key={section.title}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(index)}
              className={`pressable shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold transition-colors md:px-5 md:text-base ${
                selected
                  ? 'border-ochre-500 bg-forest-base/50 text-ink'
                  : 'border-transparent text-body hover:bg-forest-base/30 hover:text-ink'
              }`}
            >
              {section.title}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" className="p-5 md:p-6">
        <BulletList items={current.items} />
      </div>
    </div>
  )
}

/* ---------- sticky side panel ---------- */

function WalkthroughCard({ notes }: { notes: WalkthroughNotes }) {
  const active = useActiveMarker('[data-note-id]')
  const [shown, setShown] = useState<{ id: string; label: string } | null>(null)

  useEffect(() => {
    if (active && notes[active.id]) setShown(active)
  }, [active, notes])

  const current = shown ?? (notes.intro ? { id: 'intro', label: 'Overview' } : null)
  if (!current) return null
  const note = notes[current.id]

  return (
    <div className="hidden border border-forest-accent/70 bg-forest-surface lg:block">
      <div className="flex items-center gap-2 bg-forest-accent px-4 py-2.5 text-forest-base">
        <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse bg-ochre-200" />
        <p className="text-xs font-extrabold uppercase tracking-[0.2em]">Walkthrough</p>
      </div>
      <div key={current.id} className="note-fade space-y-2 px-4 pb-5 pt-4" aria-live="polite">
        {current.label ? (
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ochre-700">{current.label}</p>
        ) : null}
        <h3 className="text-lg font-bold leading-snug text-ink">{note.title}</h3>
        <p className="text-base leading-relaxed text-body">{note.text}</p>
      </div>
    </div>
  )
}

function SectionNav() {
  const [links, setLinks] = useState<Array<{ id: string; label: string }>>([])
  const active = useActiveMarker('[data-nav-label]')

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-label]'))
    setLinks(nodes.map((node) => ({ id: node.id, label: node.dataset.navLabel ?? node.id })))
  }, [])

  if (links.length < 3) return null

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-body/80">On this page</p>
      <ul className="border-l border-forest-line/50">
        {links.map((link) => {
          const isActive = link.id === active?.id
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`-ml-px block border-l-2 py-0.5 pl-3 text-sm transition-colors ${
                  isActive ? 'border-ochre-500 font-bold text-ink' : 'border-transparent text-body hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function ProjectSidebar({ project }: { project: ProjectItem }) {
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.dates },
    { label: 'Context', value: project.organization },
    project.engineeringCaseStudy ? { label: 'Sponsor', value: project.engineeringCaseStudy.sponsor } : null
  ].filter((fact): fact is { label: string; value: string } => fact !== null)
  const skills = project.technicalCaseStudy?.tools ?? project.engineeringCaseStudy?.tools ?? project.tags

  return (
    <>
      <div className="space-y-5">
        <dl className={`divide-y divide-forest-line/40 ${panel}`}>
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[5.5rem_1fr] gap-3 px-4 py-2.5">
              <dt className="pt-0.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-body/80">{fact.label}</dt>
              <dd className="text-[0.95rem] font-semibold leading-snug text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-body/80">Skills applied</p>
          <ChipList items={skills} />
        </div>
      </div>

      <div className="mt-5 space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pb-2">
        {project.walkthrough ? <WalkthroughCard notes={project.walkthrough} /> : null}
        <SectionNav />
      </div>
    </>
  )
}

/* ---------- content layouts ---------- */

function ProjectStorySections({ story }: { story: ProjectStory }) {
  return (
    <>
      <Section id="problem" nav="Problem & solution" eyebrow="Problem & solution" title="Making CAD handoffs traceable">
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`p-5 ${panel} border-t-2 border-t-ochre-500`}>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ochre-700">The problem</p>
            <p className="mt-2 text-base leading-relaxed text-body md:text-lg">{story.problem}</p>
          </div>
          <div className={`p-5 ${panel} border-t-2 border-t-forest-accent`}>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-forest-accent">My solution</p>
            <p className="mt-2 text-base leading-relaxed text-body md:text-lg">{story.solution}</p>
          </div>
        </div>
      </Section>

      <Section id="workflow" nav="Workflow" eyebrow="Workflow" title="From approved model to reviewed revision">
        <ol className="grid gap-3 md:grid-cols-4">
          {story.workflow.map((step, index) => (
            <li key={step.title} className={`p-4 ${panel} ${step.tone === 'active' ? 'border-t-2 border-t-ochre-500' : 'border-t-2 border-t-forest-accent'}`}>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-body/80">Step {index + 1}</p>
              <h3 className="mt-1.5 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="features" nav="Features" eyebrow="Key features" title="Built for engineering handoffs">
        <TabbedLists sections={story.featureGroups} />
      </Section>

      <Section id="architecture" nav="Architecture" eyebrow="System architecture" title="Static interface, managed backend">
        <FlowChain nodes={story.architecture} label="System architecture" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">Data & storage</h3>
            <BulletList items={story.dataAndStorage} />
          </div>
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">Security & permissions</h3>
            <BulletList items={story.security} />
          </div>
        </div>
      </Section>

      <Section id="challenges" nav="Design decisions" eyebrow="Design decisions" title="Problems and how I handled them">
        <ProblemResponseGrid items={story.challenges.map((item) => ({ problem: item.challenge, response: item.solution }))} />
      </Section>

      <Section id="lessons" nav="Lessons" eyebrow="Reflection" title="What I learned and what comes next">
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">What I learned</h3>
            <BulletList items={story.lessons} />
          </div>
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">Next improvements</h3>
            <BulletList items={story.futureImprovements} />
          </div>
        </div>
      </Section>
    </>
  )
}

function EngineeringCaseStudySections({ caseStudy, contributions }: { caseStudy: EngineeringCaseStudy; contributions: string[] }) {
  const stats = [
    { label: 'Sponsor', value: caseStudy.sponsor },
    { label: 'Team', value: caseStudy.teamSize },
    { label: 'Budget', value: caseStudy.budget },
    { label: 'Phase', value: caseStudy.phase }
  ]

  return (
    <>
      {contributions.length > 0 ? (
        <section id="contributions" data-nav-label="My contributions" data-note-id="contributions" className="scroll-mt-24 border-t border-line/60 pt-7 md:pt-9">
          <div className="bg-forest-accent p-5 text-forest-base md:p-7">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-ochre-200">
              <span aria-hidden="true" className="h-px w-8 bg-ochre-200" />
              My work
            </p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">My contributions</h2>
            <div className="mt-4 lg:hidden [&>div]:bg-forest-base [&>div]:text-ink">
              <InlineNote id="contributions" />
            </div>
            <ul className="mt-4 space-y-3">
              {contributions.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed md:text-lg">
                  <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-ochre-200" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <Section id="challenge" nav="The challenge" eyebrow="The challenge" title="Control a heavy payload in a constrained envelope" intro={caseStudy.challenge}>
        <dl className="grid grid-cols-2 border border-forest-line/50 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-forest-line/40 bg-forest-surface p-4 [&:not(:last-child)]:border-r max-lg:[&:nth-child(2)]:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-body/80">{stat.label}</dt>
              <dd className="mt-1.5 text-lg font-bold leading-snug text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="requirements" nav="Requirements" eyebrow="Key requirements" title="Design boundaries that shape every concept">
        <div className="grid gap-3 md:grid-cols-2">
          {caseStudy.requirements.map((requirement) => (
            <div key={requirement.title} className={`p-5 ${panel}`}>
              <h3 className="flex items-center gap-2.5 text-base font-bold text-ink md:text-lg">
                <span aria-hidden="true" className="h-2 w-2 bg-ochre-500" />
                {requirement.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-body">{requirement.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="process" nav="Process" eyebrow="Engineering process" title="From customer need to verified prototype">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudy.process.map((step, index) => {
            const current = caseStudy.currentStep ?? -1
            const state = index < current ? 'done' : index === current ? 'current' : 'upcoming'
            return (
              <li
                key={step.title}
                className={`relative p-4 ${panel} ${state === 'current' ? 'border-2 border-ochre-500' : ''} ${state === 'upcoming' ? 'opacity-80' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-8 w-8 place-items-center text-sm font-extrabold ${
                      state === 'done' ? 'bg-forest-accent text-forest-base' : state === 'current' ? 'bg-ochre-500 text-forest-surface' : 'border border-forest-line text-body'
                    }`}
                  >
                    {state === 'done' ? <CheckIcon className="h-4 w-4" /> : index + 1}
                  </span>
                  {state === 'current' ? (
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ochre-700">Current phase</span>
                  ) : state === 'done' ? (
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-forest-accent">Complete</span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-body">{step.description}</p>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="concept" nav="Version 2 concept" eyebrow="Concept Design Team #3 proposal" title="Version 2 mechanism concept" intro={caseStudy.concept.summary}>
        <FlowChain nodes={caseStudy.concept.elements} label="Version 2 mechanism elements" />
      </Section>

      <Section id="status" nav="Status & next steps" eyebrow="Status" title="Where the project stands">
        <div className="grid gap-3 md:grid-cols-2">
          <div className={`border-l-4 border-l-ochre-500 p-5 ${panel}`}>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ochre-700">{caseStudy.phase}</p>
            <p className="mt-2 text-base leading-relaxed text-ink md:text-lg">{caseStudy.currentStatus}</p>
          </div>
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">Next steps</h3>
            <BulletList items={caseStudy.nextSteps} />
          </div>
        </div>
        {caseStudy.finalDeliverables.length > 0 ? (
          <div className={`p-5 ${panel}`}>
            <h3 className="mb-3 text-lg font-bold text-ink">Planned final deliverables</h3>
            <BulletList items={caseStudy.finalDeliverables} />
          </div>
        ) : null}
        <p className="text-sm leading-relaxed text-body/90">{caseStudy.disclaimer}</p>
      </Section>
    </>
  )
}

function StandardProjectSections({ project }: { project: ProjectItem }) {
  if (project.bullets.length === 0 && project.fullDetails.length === 0) return null

  return (
    <Section id="work" nav="What I did" eyebrow="My work" title="What I did">
      {project.bullets.length > 0 ? <CheckList items={project.bullets} /> : null}
      {project.fullDetails.length > 0 ? (
        <div className={`p-5 ${panel}`}>
          <h3 className="mb-3 text-lg font-bold text-ink">{project.bullets.length > 0 ? 'Engineering details' : 'Design and build'}</h3>
          <BulletList items={project.fullDetails} />
        </div>
      ) : null}
    </Section>
  )
}

function RoadmapSection({ roadmap }: { roadmap: NonNullable<ProjectItem['roadmap']> }) {
  return (
    <Section id="roadmap" nav={roadmap.nav} eyebrow={roadmap.eyebrow} title={roadmap.title} intro={roadmap.intro}>
      <ol className="grid gap-3 sm:grid-cols-2">
        {roadmap.items.map((item, index) => (
          <li key={item.title} className={`border-t-2 border-t-ochre-500 p-5 ${panel}`}>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-ochre-700">Planned · {String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-1.5 text-lg font-bold text-ink">{item.title}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-body">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function TechnicalCaseStudySections({ caseStudy }: { caseStudy: TechnicalCaseStudy }) {
  return (
    <>
      <Section id="goal" nav="Goal & status" eyebrow="Engineering goal" title="What it has to do" intro={caseStudy.objective}>
        {caseStudy.currentStatus ? (
          <div className={`border-l-4 border-l-ochre-500 p-5 ${panel}`}>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ochre-700">Current status</p>
            <p className="mt-2 text-base leading-relaxed text-ink md:text-lg">{caseStudy.currentStatus}</p>
          </div>
        ) : null}
      </Section>

      <Section id="specs" nav="Specifications" eyebrow="Specifications" title="Platform at a glance">
        <dl className={`grid md:grid-cols-2 ${panel}`}>
          {caseStudy.specifications.map((specification) => (
            <div key={specification.label} className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-forest-line/35 px-4 py-3 md:odd:border-r">
              <dt className="pt-0.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-body/80">{specification.label}</dt>
              <dd className="text-base font-semibold leading-snug text-ink">{specification.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="architecture" nav="Architecture" eyebrow="System architecture" title="How the subsystems work together">
        <FlowChain nodes={caseStudy.architecture} label="System architecture" />
      </Section>

      <Section id="design" nav="Design work" eyebrow="Design work" title="Key design decisions">
        <TabbedLists sections={caseStudy.designSections} />
      </Section>

      <Section id="challenges" nav="Problems solved" eyebrow="Problems solved" title="Problems I worked through">
        <ProblemResponseGrid items={caseStudy.challenges.map((item) => ({ problem: item.challenge, response: item.response }))} />
      </Section>

      <Section id="results" nav="Results" eyebrow="Results" title="Demonstrated outcomes">
        <CheckList items={caseStudy.results} />
      </Section>
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const projectMedia = project?.media ?? []
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeMediaIndex === null) return
    if (projectMedia.length === 0) return

    const mediaCount = projectMedia.length

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMediaIndex(null)
      } else if (event.key === 'ArrowLeft') {
        setActiveMediaIndex((value) => {
          if (value === null) return 0
          return (value - 1 + mediaCount) % mediaCount
        })
      } else if (event.key === 'ArrowRight') {
        setActiveMediaIndex((value) => {
          if (value === null) return 0
          return (value + 1) % mediaCount
        })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeMediaIndex, projectMedia.length])

  if (!project) {
    return (
      <div className="site-theme min-h-screen bg-forest-base px-4 py-8 text-ink md:px-12 md:py-12 lg:px-16">
        <div className="mx-auto max-w-5xl space-y-4 border-t border-line/70 py-6 text-center">
          <h1 className="text-4xl font-bold text-ink">Project Not Found</h1>
          <p className="text-xl text-body">The requested project page does not exist yet.</p>
          <div>
            <Link
              to="/"
              className="pressable inline-flex border border-forest-accent bg-forest-accent px-6 py-3 text-lg font-bold text-forest-base transition-all hover:bg-ink"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const statusComplete = project.statusTone === 'complete'

  return (
    <WalkthroughContext.Provider value={project.walkthrough ?? {}}>
    <div className="site-theme min-h-screen bg-forest-base px-4 pb-16 text-ink md:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-forest-line bg-forest-base/95 py-4 backdrop-blur-sm">
          <Link to="/" className="text-sm font-extrabold uppercase tracking-[0.16em] text-ink md:text-lg">Thomas Weik</Link>
          <Link
            to="/"
            className="pressable inline-flex border border-forest-line px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-forest-accent hover:text-forest-accent focus-visible:outline-2 focus-visible:outline-forest-accent md:px-5 md:text-sm"
          >
            Back to Portfolio
          </Link>
        </header>

        {/* ---------- hero ---------- */}
        <div data-note-id="intro" data-note-label="Overview" className="space-y-4 pt-5 md:space-y-5 md:pt-6">
          {project.modelPath ? (
            <StepModelViewer
              modelPath={project.modelPath}
              projectTitle={project.title}
              mode="manual"
              rotationOffsetDegrees={project.modelRotationDegrees}
              rotationXDegrees={project.modelRotationXDegrees}
              viewAxisRotationDegrees={project.modelViewAxisRotationDegrees}
              cameraPosition={project.modelCameraPosition}
              upAxis={project.modelUpAxis}
            />
          ) : project.stepPreviewPlaceholder ? (
            <StepModelPlaceholder projectTitle={project.title} variant="detail" />
          ) : null}
          {project.modelCaption ? (
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-forest-accent md:text-sm">
              {project.modelCaption}
            </p>
          ) : null}

          <div className={`grid gap-6 lg:items-end ${project.coverImage ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]' : ''}`}>
            <div className="space-y-3 md:space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-body md:text-sm">{project.categories.join(' · ')}</p>
              <h1 className="text-3xl font-bold leading-[1.05] text-ink md:text-5xl">{project.title}</h1>
              {project.subtitle ? (
                <p className="max-w-3xl text-lg font-semibold leading-snug text-ink/85 md:text-2xl">{project.subtitle}</p>
              ) : null}
              {project.status ? (
                <p
                  className={`inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] ${
                    statusComplete ? 'border-emerald-700 bg-emerald-200 text-emerald-950' : 'border-ochre-700 bg-ochre-100 text-ochre-900'
                  }`}
                >
                  <span className={`h-2 w-2 ${statusComplete ? 'bg-emerald-800' : 'bg-ochre-700'}`} aria-hidden="true" />
                  {project.status}
                </p>
              ) : null}
              <p className="max-w-3xl text-base leading-relaxed text-body md:text-lg">{project.overview}</p>
              {project.links ? (
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`pressable inline-flex border px-5 py-2.5 text-sm font-bold transition-all md:text-base ${
                        link.variant === 'secondary'
                          ? 'border-forest-line bg-forest-surface text-ink hover:border-forest-accent hover:text-forest-accent'
                          : 'border-forest-accent bg-forest-accent text-forest-base hover:bg-ink'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            {project.coverImage ? (
              <div className={project.coverCompanion ? 'grid grid-cols-2 gap-3' : undefined}>
                <div className="h-48 overflow-hidden border border-forest-line/60 bg-forest-surface md:h-64">
                  <ResponsiveImage
                    src={project.coverImage}
                    alt={project.coverAlt ?? `${project.title} cover`}
                    className={`h-full w-full ${
                      project.coverFit === 'contain' && !project.coverCompanion ? 'object-contain' : 'object-cover'
                    } ${project.coverPosition ?? 'object-center'}`}
                    style={project.coverScale && !project.coverCompanion ? { transform: `scale(${project.coverScale})` } : undefined}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                {project.coverCompanion ? (
                  <figure className="relative h-48 overflow-hidden border border-forest-line/60 bg-forest-surface md:h-64">
                    <ResponsiveImage
                      src={project.coverCompanion.src}
                      alt={project.coverCompanion.alt}
                      className="h-full w-full object-cover object-center"
                      sizes="(min-width: 1024px) 280px, 50vw"
                      loading="eager"
                    />
                    {project.coverCompanion.caption ? (
                      <figcaption className="absolute bottom-2 left-2 right-2 w-fit bg-forest-base/90 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-forest-accent md:text-xs">
                        {project.coverCompanion.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* ---------- body: content + sticky panel ---------- */}
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <aside className="lg:order-last">
            <ProjectSidebar key={project.slug} project={project} />
          </aside>

          <main className="min-w-0 space-y-8 md:space-y-10">
            {project.story ? <ProjectStorySections story={project.story} /> : null}
            {project.engineeringCaseStudy ? (
              <EngineeringCaseStudySections caseStudy={project.engineeringCaseStudy} contributions={project.bullets} />
            ) : null}
            {project.technicalCaseStudy ? <TechnicalCaseStudySections caseStudy={project.technicalCaseStudy} /> : null}
            {!project.story && !project.engineeringCaseStudy && !project.technicalCaseStudy ? (
              <StandardProjectSections project={project} />
            ) : null}
            {project.roadmap ? <RoadmapSection roadmap={project.roadmap} /> : null}

            {project.media?.length ? (
              <Section id="gallery" nav="Gallery" eyebrow="Gallery" title="Project gallery">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-3">
                  {project.media.map((item, index) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveMediaIndex(index)}
                      className={`pressable group flex h-full w-full flex-col text-left transition-colors hover:border-forest-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-accent ${panel}`}
                    >
                      <div
                        className={`relative overflow-hidden bg-forest-raised ${
                          item.layout === 'portrait' ? 'h-64 sm:h-72 md:h-[26rem]' : 'h-40 sm:h-44'
                        }`}
                      >
                        <ResponsiveImage
                          src={item.src}
                          alt={item.alt}
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                            item.thumbnailFit === 'contain' || item.layout === 'portrait' || project.story ? 'object-contain' : 'object-cover'
                          }`}
                          style={item.thumbnailScale ? { transform: `scale(${item.thumbnailScale})` } : undefined}
                          loading="lazy"
                        />
                        {item.videoSrc ? (
                          <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                            <span className="grid h-14 w-14 place-items-center border border-forest-line bg-forest-surface/90 text-forest-accent md:h-16 md:w-16">
                              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 md:h-7 md:w-7" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-1 items-start justify-between gap-3 px-3.5 py-3">
                        <p className="text-sm font-semibold leading-snug text-body md:text-base">{item.caption}</p>
                        <span aria-hidden="true" className="shrink-0 text-xs font-extrabold uppercase tracking-[0.16em] text-forest-accent">
                          {item.videoSrc ? 'Play' : 'View'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </Section>
            ) : null}

            {project.previousModels && project.previousModels.length > 0 ? (
              <Section id="earlier-models" nav="Earlier models" eyebrow="Earlier concept models" title="How the design evolved">
                <div className="space-y-6">
                  {project.previousModels.map((model, index) => (
                    <div key={model.path} data-note-id={`earlier-model-${index}`} data-note-label="Earlier concept model" className="space-y-3">
                      <h3 className="text-lg font-bold text-ink md:text-xl">{model.caption}</h3>
                      <InlineNote id={`earlier-model-${index}`} />
                      <StepModelViewer
                        modelPath={model.path}
                        projectTitle={`${project.title} ${model.caption}`}
                        mode="manual"
                        rotationOffsetDegrees={model.rotationDegrees}
                        rotationXDegrees={model.rotationXDegrees}
                        viewAxisRotationDegrees={model.viewAxisRotationDegrees}
                        cameraPosition={model.cameraPosition}
                      />
                    </div>
                  ))}
                </div>
              </Section>
            ) : null}

            {project.bomPdf ? (
              <Section id="bom" nav="Bill of materials" eyebrow="Working concept document" title={project.bomPdf.title} intro={project.bomPdf.description}>
                <PdfDocumentViewer path={project.bomPdf.path} title={project.bomPdf.title} />
                <a
                  href={`${import.meta.env.BASE_URL}${project.bomPdf.path}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit border border-forest-line px-4 py-2 text-sm font-bold text-forest-accent transition-colors hover:border-forest-accent"
                >
                  Open the PDF in a new tab
                </a>
              </Section>
            ) : null}
          </main>
        </div>
      </div>

      {projectMedia.length > 0 && activeMediaIndex !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-base/85 px-3 py-4 backdrop-blur-sm md:px-4 md:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectMedia[activeMediaIndex].caption} full screen view`}
          onClick={() => setActiveMediaIndex(null)}
        >
          <div
            className="flex max-h-[92dvh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-forest-line/15 bg-forest-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-forest-line px-4 py-3 md:gap-4 md:px-5 md:py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-body/60 md:text-sm">
                  Full Screen View
                </p>
                <p className="text-base font-semibold text-ink md:text-lg">
                  {projectMedia[activeMediaIndex].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMediaIndex(null)}
                className="pressable inline-flex rounded-full border border-forest-line bg-forest-surface px-3 py-2 text-xs font-bold text-ink transition-all hover:bg-forest-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 md:px-4 md:text-sm"
              >
                Close
              </button>
            </div>
            <div className="relative grid min-h-0 flex-1 place-items-center bg-forest-raised p-3 md:p-6">
              {projectMedia.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMediaIndex(
                        (value) => (value === null ? 0 : (value - 1 + projectMedia.length) % projectMedia.length)
                      )
                    }
                    aria-label="Previous item"
                    className="pressable absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-forest-line/70 bg-forest-surface/90 p-2.5 text-xl font-bold text-ink shadow-lg transition-all hover:-translate-x-0.5 hover:bg-forest-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 md:left-3 md:p-3 md:text-2xl"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMediaIndex((value) => (value === null ? 0 : (value + 1) % projectMedia.length))
                    }
                    aria-label="Next item"
                    className="pressable absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-forest-line/70 bg-forest-surface/90 p-2.5 text-xl font-bold text-ink shadow-lg transition-all hover:translate-x-0.5 hover:bg-forest-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 md:right-3 md:p-3 md:text-2xl"
                  >
                    ›
                  </button>
                </>
              ) : null}
              {projectMedia[activeMediaIndex].videoSrc ? (
                <video
                  key={projectMedia[activeMediaIndex].videoSrc}
                  src={`${import.meta.env.BASE_URL}${projectMedia[activeMediaIndex].videoSrc}`}
                  poster={projectMedia[activeMediaIndex].src}
                  aria-label={projectMedia[activeMediaIndex].alt}
                  className="h-auto max-h-[65dvh] w-auto max-w-full rounded-2xl object-contain shadow-xl md:max-h-[78dvh]"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                />
              ) : (
                <ResponsiveImage
                  src={projectMedia[activeMediaIndex].src}
                  alt={projectMedia[activeMediaIndex].alt}
                  className="h-auto max-h-[65dvh] w-auto max-w-full rounded-2xl object-contain shadow-xl md:max-h-[78dvh]"
                  sizes="100vw"
                  loading="eager"
                />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
    </WalkthroughContext.Provider>
  )
}
