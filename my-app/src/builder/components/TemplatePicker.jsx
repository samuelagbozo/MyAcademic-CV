import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { RESUME_TEMPLATES, TEMPLATE_GROUPS } from '../templates.js'
import { ResumeTemplateSample } from './ResumePreview.jsx'

const SAMPLE_PHOTO = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#cbd5e1"/><circle cx="60" cy="46" r="22" fill="#94a3b8"/><path d="M18 120c4-26 20-40 42-40s38 14 42 40z" fill="#94a3b8"/></svg>')}`

const SAMPLE_RESUME = {
  firstName: 'Elena',
  lastName: 'Vance',
  jobTitle: 'Senior Lecturer in Molecular Biology',
  address: 'Accra, Ghana',
  phone: '+233 20 555 0142',
  email: 'e.vance@university.edu',
  linkedin: 'linkedin.com/in/elenavance',
  photo: SAMPLE_PHOTO,
  summary: 'Molecular biologist with 12 years of research and teaching experience. Led grant-funded work on gene regulation, published 30+ peer-reviewed papers and supervised 14 graduate students.',
  education: [
    { institution: 'University of Cambridge', degree: 'PhD', major: 'Molecular Biology', startDate: '2010-09', endDate: '2014-06' },
    { institution: 'University of Ghana', degree: 'BSc', major: 'Biochemistry', startDate: '2006-09', endDate: '2010-06' },
  ],
  experience: [
    { title: 'Senior Lecturer', companyName: 'KNUST', city: 'Kumasi', startDate: '2019-01', endDate: 'Present', workSummery: 'Teach advanced genetics to 200+ students a year. Principal investigator on a $1.2M grant studying crop gene editing.' },
    { title: 'Postdoctoral Fellow', companyName: 'Broad Institute', city: 'Cambridge, MA', startDate: '2014-09', endDate: '2018-12', workSummery: 'Built high-throughput CRISPR screens and co-authored 9 papers in Nature-family journals.' },
    { title: 'Graduate Research Assistant', companyName: 'University of Cambridge', startDate: '2010-09', endDate: '2014-06', workSummery: 'Designed assays for transcription factor binding.' },
  ],
  leadershipExperience: [],
  projects: [],
  skills: ['CRISPR-Cas9', 'Genomics', 'Python & R', 'Grant writing', 'Teaching', 'Lab management'].map((name) => ({ name, rating: 0 })),
  certifications: [{ name: 'Fellow, Higher Education Academy', issuer: 'Advance HE', issueDate: '2020-05' }],
  achievements: [{ title: 'Early Career Research Award', organization: 'Royal Society', date: '2021' }],
  customSections: [],
  references: [{ name: 'Prof. K. Mensah', organization: 'KNUST', email: 'k.mensah@knust.edu.gh' }],
}

const SAMPLE_RESUME_NO_PHOTO = { ...SAMPLE_RESUME, photo: '' }

const TemplateThumbnail = memo(function TemplateThumbnail({ template }) {
  return (
    <span className="tpl-thumb-frame" aria-hidden="true" inert>
      <ResumeTemplateSample resume={template.samplePhoto ? SAMPLE_RESUME : SAMPLE_RESUME_NO_PHOTO} template={template} />
    </span>
  )
})

function TemplatePicker({ open, selectedId, onSelect, onClose }) {
  const reduceMotion = useReducedMotion()
  const closeRef = useRef(null)
  const gridRef = useRef(null)
  const returnFocusRef = useRef(null)
  const [thumbScale, setThumbScale] = useState(0.2)

  useEffect(() => {
    if (!open) return undefined
    returnFocusRef.current = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      returnFocusRef.current?.focus?.()
    }
  }, [open, onClose])

  // Thumbnails are real A4 sheets (794px wide) scaled down to the card width.
  useLayoutEffect(() => {
    if (!open) return undefined
    let observer
    const frame = window.requestAnimationFrame(() => {
      const firstFrame = gridRef.current?.querySelector('.tpl-thumb-frame')
      if (!firstFrame) return
      const update = () => {
        const width = firstFrame.clientWidth
        if (width > 0) setThumbScale(width / 794)
      }
      update()
      observer = new ResizeObserver(update)
      observer.observe(firstFrame)
    })
    return () => {
      window.cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [open])

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
      initial: { opacity: 0, y: 28, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 28 } },
      exit: { opacity: 0, y: 16, scale: 0.97, transition: { duration: 0.16 } },
    }

  if (typeof document === 'undefined') return null

  let cardIndex = 0

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="tpl-picker-backdrop print:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tpl-picker-title"
            className="tpl-picker"
            {...panelMotion}
          >
            <div className="tpl-picker__header">
              <div>
                <h2 id="tpl-picker-title" className="tpl-picker__title">Choose a CV template</h2>
                <p className="tpl-picker__subtitle">{RESUME_TEMPLATES.length} designs. Your content stays the same, only the layout changes.</p>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} className="tpl-picker__close" aria-label="Close templates">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div ref={gridRef} className="tpl-picker__body" style={{ '--thumb-scale': thumbScale }}>
              {TEMPLATE_GROUPS.map((group) => (
                <section key={group.id} className="tpl-picker__group" aria-labelledby={`tpl-group-${group.id}`}>
                  <h3 id={`tpl-group-${group.id}`} className="tpl-picker__group-title">{group.label}</h3>
                  <ul className="tpl-picker__grid">
                    {RESUME_TEMPLATES.filter((template) => template.group === group.id).map((template) => {
                      const isSelected = template.id === selectedId
                      const delay = Math.min(cardIndex++, 12) * 0.035
                      return (
                        <motion.li
                          key={template.id}
                          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={reduceMotion ? undefined : { delay: 0.05 + delay, duration: 0.24, ease: 'easeOut' }}
                        >
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onSelect(template.id)}
                            className={`tpl-card${isSelected ? ' tpl-card--selected' : ''}`}
                          >
                            <span className="tpl-card__preview">
                              <TemplateThumbnail template={template} />
                              {isSelected && (
                                <span className="tpl-card__check" aria-hidden="true"><Check className="h-3.5 w-3.5" /></span>
                              )}
                            </span>
                            <span className="tpl-card__meta">
                              <span className="tpl-card__name">{template.name}</span>
                              <span className="tpl-card__tag">{template.tag}</span>
                            </span>
                            <span className="tpl-card__desc">{template.description}</span>
                          </button>
                        </motion.li>
                      )
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default TemplatePicker
