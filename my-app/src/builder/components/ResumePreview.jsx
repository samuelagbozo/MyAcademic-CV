import { cloneElement, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { buildResumeSections, hasResumeContent, wrapSections } from './resumeSections.jsx'
import { getResumeTemplate } from '../templates.js'

const FORM_STEP_SECTION_KEYS = ['personal', 'summary', 'education', 'experience', 'projects', 'skills', 'certifications', 'leadership', 'achievements', 'custom', 'references']
const PAGINATABLE_SECTION_DATA = {
  education: 'education',
  experience: 'experience',
  projects: 'projects',
  skills: 'skills',
  certifications: 'certifications',
  leadership: 'experiences',
  achievements: 'achievements',
  custom: 'sections',
  references: 'references',
}

const A4_PAGE_WIDTH = 794
const A4_PAGE_HEIGHT = A4_PAGE_WIDTH * (297 / 210)

const EMPTY_KEYS = []

export function TemplateColumns({ template, sidebar, main, asideRef, mainRef }) {
  return (
    <div className={`resume-sb-grid resume-sb-grid--${template.layout.columns}`}>
      <aside className="resume-sb-aside" ref={asideRef}>{sidebar}</aside>
      <div className="resume-sb-main" ref={mainRef}>{main}</div>
    </div>
  )
}

// A single, unpaginated sheet used for template thumbnails.
export function ResumeTemplateSample({ resume, template }) {
  const sections = buildResumeSections(resume)
  const isSidebar = template.layout.columns !== 'single'
  const sidebarKeys = isSidebar ? template.layout.sidebar : []
  return (
    <div
      className={`tpl-sample resume-template resume-template-${template.id}`}
      style={{ fontFamily: template.font, '--tpl-font': template.font, '--tpl-accent': template.accent }}
    >
      <div className={`resume-a4-page${isSidebar ? ' resume-a4-page--sidebar' : ''}`}>
        {isSidebar
          ? <TemplateColumns
            template={template}
            sidebar={wrapSections(sections.filter((section) => sidebarKeys.includes(section.key)))}
            main={wrapSections(sections.filter((section) => !sidebarKeys.includes(section.key)))}
          />
          : wrapSections(sections)}
      </div>
    </div>
  )
}

function ResumePreview({ resume, previewMode = 'page', activeFormStep = 0, showControls = true, showAllPages = false }) {
  const measurementRef = useRef(null)
  const template = getResumeTemplate(resume.templateId)
  const templateClass = `resume-template resume-template-${template.id}`
  const templateStyle = { fontFamily: template.font, overflowWrap: 'anywhere', '--tpl-font': template.font, '--tpl-accent': template.accent }
  const mobileViewportRef = useRef(null)
  const [isMobileViewport, setIsMobileViewport] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  ))
  const [pages, setPages] = useState([])
  const [mobileScale, setMobileScale] = useState(0)
  const [manualPage, setManualPage] = useState(null)
  const hasContent = hasResumeContent(resume)
  const sections = useMemo(() => (hasContent ? buildResumeSections(resume) : []), [hasContent, resume])
  const isSidebar = template.layout.columns !== 'single'
  const [sidebarOverflow, setSidebarOverflow] = useState({ templateId: template.id, keys: [] })
  const overflowKeys = sidebarOverflow.templateId === template.id ? sidebarOverflow.keys : EMPTY_KEYS
  const sidebarKeySignature = isSidebar
    ? template.layout.sidebar.filter((key) => !overflowKeys.includes(key)).join(',')
    : ''
  const { sidebarSections, mainSections } = useMemo(() => {
    const sidebarKeys = sidebarKeySignature ? sidebarKeySignature.split(',') : []
    return {
      sidebarSections: sections.filter((section) => sidebarKeys.includes(section.key)),
      mainSections: sections.filter((section) => !sidebarKeys.includes(section.key)),
    }
  }, [sections, sidebarKeySignature])
  const measureMainRef = useRef(null)
  const measureAsideRef = useRef(null)

  useLayoutEffect(() => {
    const mobileLayout = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
    if ((previewMode !== 'page' && !mobileLayout) || !measurementRef.current) return undefined

    const measureAndPaginate = () => {
      const container = measurementRef.current
      const listElement = isSidebar ? measureMainRef.current : container
      if (!container || !listElement || container.clientWidth === 0) return

      const sheetHeight = container.clientWidth * (297 / 210)
      let availableHeight = sheetHeight * 0.84
      if (isSidebar) {
        const aside = measureAsideRef.current
        const sidebarKeys = sidebarKeySignature ? sidebarKeySignature.split(',') : []
        if (aside && sidebarKeys.length && aside.offsetHeight > sheetHeight + 1) {
          // Sidebar content does not fit on the first page: move its last section into the main column.
          const lastPresent = [...sidebarSections].reverse()[0]?.key
          if (lastPresent) {
            setSidebarOverflow((current) => ({
              templateId: template.id,
              keys: [...(current.templateId === template.id ? current.keys : []), lastPresent],
            }))
            return
          }
        }
        const mainStyle = getComputedStyle(listElement)
        availableHeight = sheetHeight - parseFloat(mainStyle.paddingTop) - parseFloat(mainStyle.paddingBottom) - sheetHeight * 0.02
      }
      const measuredSections = Array.from(listElement.children)
      const nextPages = []
      let currentPage = []
      let currentHeight = 0

      const describe = (section, pageStart = 0, pageEnd, showHeading = true) => ({
        key: section.key,
        pageStart,
        pageEnd,
        showHeading,
      })

      const finishPage = () => {
        if (!currentPage.length) return
        nextPages.push(currentPage)
        currentPage = []
        currentHeight = 0
      }

      measuredSections.forEach((element, index) => {
        const section = mainSections[index]
        if (!section) return
        const sectionHeight = element.getBoundingClientRect().height
        const dataProp = PAGINATABLE_SECTION_DATA[section.key]
        const entries = dataProp ? Array.from(element.querySelectorAll('.resume-a4-entry')) : []

        if (!entries.length) {
          if (currentPage.length && currentHeight + sectionHeight > availableHeight) finishPage()
          currentPage.push(describe(section))
          currentHeight += sectionHeight
          return
        }

        const entryCount = entries.length
        const heading = element.querySelector('.resume-a4-section-heading')
        const firstEntry = entries[0].getBoundingClientRect()
        const lastEntry = entries[entries.length - 1].getBoundingClientRect()
        const entryFlowHeight = lastEntry.bottom - firstEntry.top
        const sectionOverhead = Math.max(0, sectionHeight - entryFlowHeight)
        const headingStyle = heading ? getComputedStyle(heading) : null
        const headingHeight = heading
          ? heading.getBoundingClientRect().height
            + parseFloat(headingStyle.marginTop)
            + parseFloat(headingStyle.marginBottom)
          : 0
        const continuationOverhead = Math.max(0, sectionOverhead - headingHeight)
        const fitsCurrentPage = currentHeight + sectionHeight <= availableHeight

        if (fitsCurrentPage) {
          currentPage.push(describe(section, 0, entryCount, true))
          currentHeight += sectionHeight
          return
        }

        let start = 0
        let showHeading = true
        let overhead = sectionOverhead

        while (start < entries.length) {
          let firstRect = entries[start].getBoundingClientRect()
          let end = start + 1
          const remainingHeight = availableHeight - currentHeight
          const requiredHeight = overhead + firstRect.height

          if (currentPage.length && requiredHeight > remainingHeight) {
            finishPage()
            continue
          }

          const pageCapacity = Math.max(0, availableHeight - currentHeight - overhead)
          while (end < entries.length) {
            const endRect = entries[end].getBoundingClientRect()
            const flowHeight = endRect.bottom - firstRect.top
            if (flowHeight > pageCapacity) break
            end += 1
          }

          currentPage.push(describe(section, start, end, showHeading))
          const lastRect = entries[end - 1].getBoundingClientRect()
          currentHeight += overhead + lastRect.bottom - firstRect.top
          start = end

          if (start < entries.length) {
            finishPage()
            showHeading = false
            overhead = continuationOverhead
          }
        }
      })

      finishPage()

      setPages((current) => {
        const signature = (pageList) => pageList.map((page) => page.map((section) => `${section.key}:${section.pageStart}-${section.pageEnd ?? ''}:${section.showHeading}`).join(',')).join('|')
        return signature(current) === signature(nextPages) ? current : nextPages
      })
    }

    let frameId = 0
    const scheduleMeasure = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(measureAndPaginate)
    }
    scheduleMeasure()
    const observer = new ResizeObserver(scheduleMeasure)
    observer.observe(measurementRef.current)
    const observedList = isSidebar ? measureMainRef.current : measurementRef.current
    if (observedList) Array.from(observedList.children).forEach((child) => observer.observe(child))
    if (isSidebar && measureAsideRef.current) observer.observe(measureAsideRef.current)
    const fonts = document.fonts
    fonts?.ready.then(scheduleMeasure)
    fonts?.addEventListener?.('loadingdone', scheduleMeasure)
    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
      fonts?.removeEventListener?.('loadingdone', scheduleMeasure)
    }
  }, [isMobileViewport, isSidebar, mainSections, previewMode, sidebarKeySignature, sidebarSections, template.id])

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const updateViewport = () => setIsMobileViewport(mobileQuery.matches)
    updateViewport()
    mobileQuery.addEventListener('change', updateViewport)
    return () => mobileQuery.removeEventListener('change', updateViewport)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const viewport = mobileViewportRef.current
    if (!viewport) return undefined

    const updateScale = (width = viewport.clientWidth) => {
      if (!mobileQuery.matches || width <= 0) {
        setMobileScale(0)
        return
      }
      const nextScale = Math.min(1, width / A4_PAGE_WIDTH)
      setMobileScale((current) => Math.abs(current - nextScale) < 0.001 ? current : nextScale)
    }

    const observer = new ResizeObserver((entries) => {
      updateScale(entries[0]?.contentRect.width || 0)
    })
    observer.observe(viewport)
    const handleBreakpointChange = () => updateScale()
    mobileQuery.addEventListener('change', handleBreakpointChange)
    window.addEventListener('resize', handleBreakpointChange)
    const styles = window.getComputedStyle(viewport)
    const horizontalPadding = Number.parseFloat(styles.paddingLeft) + Number.parseFloat(styles.paddingRight)
    updateScale(viewport.clientWidth - horizontalPadding)

    return () => {
      observer.disconnect()
      mobileQuery.removeEventListener('change', handleBreakpointChange)
      window.removeEventListener('resize', handleBreakpointChange)
    }
  }, [isMobileViewport, previewMode])

  const activeStepKey = FORM_STEP_SECTION_KEYS[activeFormStep]
  const sidebarHasActiveStep = sidebarSections.some((section) => section.key === activeStepKey)
  let automaticPageIndex = sidebarHasActiveStep ? 0 : pages.findIndex((page) => page.some((section) => section.key === activeStepKey))
  if (automaticPageIndex < 0 && pages.length) {
    const targetOrder = FORM_STEP_SECTION_KEYS.indexOf(activeStepKey)
    let nearestDistance = Infinity
    pages.forEach((page, candidateIndex) => {
      page.forEach((section) => {
        const sectionOrder = FORM_STEP_SECTION_KEYS.indexOf(section.key)
        const distance = Math.abs(sectionOrder - targetOrder)
        if (distance < nearestDistance) {
          nearestDistance = distance
          automaticPageIndex = candidateIndex
        }
      })
    })
  }
  if (automaticPageIndex < 0) automaticPageIndex = 0

  const manualPageIndex = manualPage?.formStep === activeFormStep
    ? pages.findIndex((page) => page.some((section) => (
      section.key === manualPage.sectionKey
      && section.pageStart === manualPage.pageStart
    )))
    : -1
  const pageIndex = manualPageIndex >= 0 ? manualPageIndex : automaticPageIndex

  function navigateToPage(nextIndex) {
    const boundedIndex = Math.max(0, Math.min(nextIndex, pages.length - 1))
    if (boundedIndex === pageIndex) return
    const sectionKey = pages[boundedIndex]?.[0]?.key
    if (sectionKey) {
      setManualPage({
        formStep: activeFormStep,
        sectionKey,
        pageStart: pages[boundedIndex][0].pageStart,
      })
    }
  }

  const sectionByKey = new Map(sections.map((section) => [section.key, section]))
  const allPageDescriptors = pages.length
    ? pages
    : [mainSections.map((section) => ({ key: section.key, pageStart: 0, pageEnd: undefined, showHeading: true }))]
  const renderPageSections = (page) => page.map((descriptor) => {
    const section = sectionByKey.get(descriptor.key)
    if (!section) return null
    const currentSection = cloneElement(section, {
      pageStart: descriptor.pageStart,
      pageEnd: descriptor.pageEnd,
      showHeading: descriptor.showHeading,
    })
    return <div className={`resume-a4-section${descriptor.showHeading === false ? ' resume-a4-section--continuation' : ''}`} key={`${descriptor.key}-${descriptor.pageStart}`}>{currentSection}</div>
  })

  const sidebarNodes = wrapSections(sidebarSections, 'sidebar-')
  const renderPageBody = (page, index) => (isSidebar
    ? <TemplateColumns template={template} sidebar={index === 0 ? sidebarNodes : null} main={renderPageSections(page)} />
    : renderPageSections(page))
  const pageClass = `resume-a4-page${isSidebar ? ' resume-a4-page--sidebar' : ''}`
  const flowContent = (prefix) => (isSidebar
    ? <TemplateColumns template={template} sidebar={wrapSections(sidebarSections, `${prefix}sidebar-`)} main={wrapSections(mainSections, prefix)} />
    : wrapSections(sections, prefix))

  if (previewMode === 'continuous' && !isMobileViewport) {
    return (
      <div id="resume-preview" className={`${templateClass}${isSidebar ? ' resume-template--sidebar' : ''} resume-document resume-continuous-preview min-h-[480px] min-w-0 max-w-full break-words bg-white px-4 py-6 shadow-lg sm:min-h-[700px] sm:px-12 sm:py-10 lg:px-14 print:min-h-0 print:p-14 print:shadow-none`} style={templateStyle}>
        {!hasContent
          ? <p className="flex min-h-[560px] items-center justify-center text-xl print:min-h-0">Resume Preview</p>
          : isSidebar ? flowContent('screen-') : sections}
        <div className="resume-print-content resume-document" aria-label="Printable resume">
          {!hasContent
            ? <p className="resume-a4-empty">Resume Preview</p>
            : flowContent('print-')}
        </div>
      </div>
    )
  }

  return (
    <div id="resume-preview" className={`${templateClass}${isSidebar ? ' resume-template--sidebar' : ''} resume-page-preview`} style={templateStyle}>
      <div ref={measurementRef} className={`resume-a4-measurement${isSidebar ? ' resume-a4-measurement--sidebar' : ''}`} aria-hidden="true" inert>
        {isSidebar
          ? <TemplateColumns template={template} sidebar={wrapSections(sidebarSections)} main={wrapSections(mainSections)} asideRef={measureAsideRef} mainRef={measureMainRef} />
          : wrapSections(sections)}
      </div>
      <div className="resume-a4-stage">
        {showAllPages ? (
          <div className="resume-a4-stack">
            <div className="resume-a4-public-pages">
              {allPageDescriptors.map((page, index) => (
                <article className={`${pageClass} resume-document`} key={`public-page-${index + 1}`} aria-label={`Resume page ${index + 1}`}>
                  {!hasContent ? <p className="resume-a4-empty">Resume Preview</p> : renderPageBody(page, index)}
                </article>
              ))}
            </div>
          </div>
        ) : <>
        {showControls && pages.length > 1 && (
          <div className="resume-a4-controls print:hidden">
            <button
              type="button"
              onClick={() => navigateToPage(pageIndex - 1)}
              disabled={pageIndex === 0}
              aria-label="Show previous resume page"
              className="resume-a4-control"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
            </button>
            <span className="resume-a4-page-count" aria-live="polite">Page {pageIndex + 1} of {pages.length}</span>
            <button
              type="button"
              onClick={() => navigateToPage(pageIndex + 1)}
              disabled={pageIndex === pages.length - 1}
              aria-label="Show next resume page"
              className="resume-a4-control"
            >
              Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="resume-a4-stack">
          {pages.length > 1 && <span className="resume-a4-stack-sheet resume-a4-stack-sheet--back" aria-hidden="true" />}
          {pages.length > 1 && <span className="resume-a4-stack-sheet resume-a4-stack-sheet--front" aria-hidden="true" />}
          <article
            className={`${pageClass} resume-document`}
            key={`screen-page-${pageIndex}`}
            aria-label={`Resume page ${pageIndex + 1} of ${pages.length || 1}`}
          >
            {!hasContent
              ? <p className="resume-a4-empty">Resume Preview</p>
              : renderPageBody(pages[pageIndex] || allPageDescriptors[0], pageIndex)}
            <span className="resume-a4-page-number" aria-hidden="true">{pageIndex + 1}</span>
          </article>
        </div>
        </>}
      </div>
      <div className="resume-mobile-preview" ref={mobileViewportRef} aria-label="Resume pages">
        {allPageDescriptors.map((page, index) => (
          <div className="resume-mobile-page-frame" key={`mobile-frame-${index + 1}`} style={{ height: `${A4_PAGE_HEIGHT * mobileScale}px` }}>
            <article
              className={`${pageClass} resume-document resume-mobile-page`}
              aria-label={`Resume page ${index + 1} of ${allPageDescriptors.length}`}
              style={{ '--resume-mobile-scale': mobileScale, width: `${A4_PAGE_WIDTH}px`, height: `${A4_PAGE_HEIGHT}px` }}
            >
              {!hasContent ? <p className="resume-a4-empty">Resume Preview</p> : renderPageBody(page, index)}
            </article>
          </div>
        ))}
      </div>
      <div className="resume-a4-print-pages">
        {allPageDescriptors.map((page, index) => (
          <article className={pageClass} key={`print-page-${index + 1}`} aria-label={`Resume page ${index + 1}`}>
            {!hasContent
              ? <p className="resume-a4-empty">Resume Preview</p>
              : renderPageBody(page, index)}
            <span className="resume-a4-page-number" aria-hidden="true">{index + 1}</span>
          </article>
        ))}
      </div>
      <div className="resume-print-content resume-document" aria-label="Printable resume">
        {!hasContent
          ? <p className="resume-a4-empty">Resume Preview</p>
          : flowContent('print-')}
      </div>
    </div>
  )
}

export default ResumePreview
