import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { RESUME_TEMPLATES } from '../templates.js'

function TemplateThumbnail({ template }) {
  const { align, heading } = template.layout
  return (
    <div
      className={`tpl-thumb tpl-thumb--${align} tpl-thumb--${heading}`}
      style={{ '--tpl-accent': template.accent, fontFamily: template.font }}
      aria-hidden="true"
    >
      <div className="tpl-thumb__head">
        <span className="tpl-thumb__name">Ama Mensah</span>
        <span className="tpl-thumb__line tpl-thumb__line--short" />
      </div>
      {['Education', 'Publications', 'Teaching'].map((label) => (
        <div className="tpl-thumb__section" key={label}>
          <span className="tpl-thumb__heading">{label}</span>
          <span className="tpl-thumb__line" />
          <span className="tpl-thumb__line tpl-thumb__line--mid" />
        </div>
      ))}
    </div>
  )
}

function TemplatePicker({ open, selectedId, onSelect, onClose }) {
  const reduceMotion = useReducedMotion()
  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)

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

  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
      initial: { opacity: 0, y: 28, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 28 } },
      exit: { opacity: 0, y: 16, scale: 0.97, transition: { duration: 0.16 } },
    }

  if (typeof document === 'undefined') return null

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
                <p className="tpl-picker__subtitle">Your content stays the same. Only the layout and type change.</p>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} className="tpl-picker__close" aria-label="Close templates">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ul className="tpl-picker__grid">
              {RESUME_TEMPLATES.map((template, index) => {
                const isSelected = template.id === selectedId
                return (
                  <motion.li
                    key={template.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={reduceMotion ? undefined : { delay: 0.05 + index * 0.035, duration: 0.24, ease: 'easeOut' }}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default TemplatePicker
