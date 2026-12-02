// Academic CV templates. Each one restyles the same resume content through a
// `resume-template-<id>` class on the preview root (see index.css).
export const RESUME_TEMPLATES = [
  {
    id: 'classic',
    layout: { align: 'center', heading: 'bars' },
    name: 'Classic Academic',
    description: 'Centred header, ruled section bars. The traditional university CV.',
    tag: 'Default',
    font: '"Times New Roman", Times, serif',
    accent: '#111111',
  },
  {
    id: 'harvard',
    layout: { align: 'center', heading: 'underline' },
    name: 'Harvard',
    description: 'Garamond type, small-caps name and crimson rules.',
    tag: 'Ivy League',
    font: 'Garamond, "EB Garamond", "Times New Roman", serif',
    accent: '#8b1c2c',
  },
  {
    id: 'oxford',
    layout: { align: 'center', heading: 'hairline' },
    name: 'Oxford',
    description: 'Palatino type with navy small-caps headings and hairline rules.',
    tag: 'UK',
    font: 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif',
    accent: '#1f3a5f',
  },
  {
    id: 'latex',
    layout: { align: 'center', heading: 'underline' },
    name: 'LaTeX Article',
    description: 'Computer Modern feel, bold headings with a single underline.',
    tag: 'Overleaf',
    font: '"Latin Modern Roman", "CMU Serif", "Computer Modern", Georgia, serif',
    accent: '#111111',
  },
  {
    id: 'moderncv',
    layout: { align: 'left', heading: 'leftbar' },
    name: 'ModernCV',
    description: 'Left-aligned sans-serif with a blue accent bar on each heading.',
    tag: 'Modern',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#2563a8',
  },
  {
    id: 'europass',
    layout: { align: 'left', heading: 'band' },
    name: 'Europass',
    description: 'European format with shaded section bands and a left header.',
    tag: 'EU',
    font: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    accent: '#0e4c92',
  },
  {
    id: 'research',
    layout: { align: 'center', heading: 'double' },
    name: 'Research Scholar',
    description: 'Cambria type, green accents and double-ruled headings.',
    tag: 'Research',
    font: 'Cambria, Georgia, "Times New Roman", serif',
    accent: '#2c6e49',
  },
  {
    id: 'executive',
    layout: { align: 'center', heading: 'darkhead' },
    name: 'Faculty Executive',
    description: 'Dark header band for senior lecturer and leadership roles.',
    tag: 'Senior',
    font: 'Georgia, Cambria, "Times New Roman", serif',
    accent: '#1e293b',
  },
  {
    id: 'minimal',
    layout: { align: 'left', heading: 'none' },
    name: 'Minimal',
    description: 'Lots of white space, letter-spaced headings and no rules.',
    tag: 'Clean',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#4b5563',
  },
  {
    id: 'elegant',
    layout: { align: 'center', heading: 'lines' },
    name: 'Elegant Serif',
    description: 'Book Antiqua with gold centred headings framed by lines.',
    tag: 'Humanities',
    font: '"Book Antiqua", Palatino, "Palatino Linotype", Georgia, serif',
    accent: '#8a6d1f',
  },
]

export const DEFAULT_TEMPLATE_ID = 'classic'

export function getResumeTemplate(id) {
  return RESUME_TEMPLATES.find((template) => template.id === id) || RESUME_TEMPLATES[0]
}
