// CV templates. Each one restyles the same resume content through a
// `resume-template-<id>` class on the preview root (see index.css).
// `layout.columns` is 'single', 'left' (sidebar on the left) or 'right'.
// `layout.sidebar` lists the section keys that sit in the sidebar on page 1.

const single = { columns: 'single', sidebar: [] }

export const TEMPLATE_GROUPS = [
  { id: 'two-column', label: 'Two-column designs' },
  { id: 'modern', label: 'Modern single column' },
  { id: 'academic', label: 'Classic academic' },
]

export const RESUME_TEMPLATES = [
  // ---------- Two-column designs ----------
  {
    id: 'charcoal',
    samplePhoto: true,
    group: 'two-column',
    name: 'Charcoal Sidebar',
    description: 'Dark sidebar with gold name, contact, skills and education.',
    tag: 'Management',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#d6a84a',
    layout: { columns: 'left', sidebar: ['personal', 'skills', 'education', 'certifications'] },
  },
  {
    id: 'midnight',
    group: 'two-column',
    name: 'Midnight Rail',
    description: 'Right-hand dark rail with lime highlighted section labels.',
    tag: 'Executive',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#c8ef4a',
    layout: { columns: 'right', sidebar: ['personal', 'skills', 'certifications', 'references'] },
  },
  {
    id: 'blush',
    group: 'two-column',
    name: 'Blush Competencies',
    description: 'Soft tinted sidebar for competencies, certifications and referees.',
    tag: 'HR · Admin',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#b4536a',
    layout: { columns: 'left', sidebar: ['skills', 'certifications', 'references'] },
  },
  {
    id: 'tech',
    group: 'two-column',
    name: 'Tech Sidebar',
    description: 'Light grey info column with skills and certifications on the left.',
    tag: 'IT',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#111827',
    layout: { columns: 'left', sidebar: ['skills', 'certifications', 'references'] },
  },
  {
    id: 'rail',
    group: 'two-column',
    name: 'Corporate Right Rail',
    description: 'Main story on the left, key skills and achievements on a side rail.',
    tag: 'Operations',
    font: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    accent: '#1d5fbf',
    layout: { columns: 'right', sidebar: ['skills', 'achievements', 'certifications'] },
  },
  {
    id: 'timeline',
    samplePhoto: true,
    group: 'two-column',
    name: 'Teal Timeline',
    description: 'Contact sidebar plus a timeline running down your experience.',
    tag: 'Professor',
    font: 'Georgia, Cambria, "Times New Roman", serif',
    accent: '#0f766e',
    layout: { columns: 'left', sidebar: ['personal', 'skills', 'certifications'] },
  },
  {
    id: 'portrait',
    samplePhoto: true,
    group: 'two-column',
    name: 'Portrait Sidebar',
    description: 'Large round photo and spaced name in a warm sidebar.',
    tag: 'Photo',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#8c7b6b',
    layout: { columns: 'left', sidebar: ['personal', 'skills', 'references'] },
  },

  // ---------- Modern single column ----------
  {
    id: 'stripe',
    group: 'modern',
    name: 'Accent Stripe',
    description: 'Bold coloured stripe down the left edge, compact and ATS friendly.',
    tag: 'Entry level',
    font: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    accent: '#e4572e',
    layout: single,
  },
  {
    id: 'chips',
    group: 'modern',
    name: 'Signature Chips',
    description: 'Italic serif name, title badge and boxed skill chips.',
    tag: 'Chief officer',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#3b6fd8',
    layout: single,
  },
  {
    id: 'crimson',
    group: 'modern',
    name: 'Executive Crimson',
    description: 'Serif name with red pill headings and competency tags.',
    tag: 'Executive',
    font: 'Georgia, Cambria, "Times New Roman", serif',
    accent: '#c0262d',
    layout: single,
  },
  {
    id: 'band',
    group: 'modern',
    name: 'Sage Header Band',
    description: 'Full-width coloured header block with large friendly headings.',
    tag: 'Finance',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    accent: '#5f8f4e',
    layout: single,
  },
  {
    id: 'topbar',
    group: 'modern',
    name: 'Top Accent Bar',
    description: 'Thin red bar across the top with spaced capitals.',
    tag: 'Engineering',
    font: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    accent: '#c0392b',
    layout: single,
  },
  {
    id: 'scholar',
    samplePhoto: true,
    group: 'modern',
    name: 'Academic Profile',
    description: 'Left header with photo on the right, blue headings. Built for PhDs.',
    tag: 'Academic',
    font: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
    accent: '#1e4fa3',
    layout: single,
  },
  {
    id: 'policy',
    group: 'modern',
    name: 'Shaded Serif',
    description: 'Centred serif with grey shaded section bands.',
    tag: 'Policy · Law',
    font: 'Georgia, "Times New Roman", serif',
    accent: '#3f3f46',
    layout: single,
  },

  // ---------- Classic academic ----------
  { id: 'classic', group: 'academic', name: 'Classic Academic', description: 'Centred header, ruled section bars. The traditional university CV.', tag: 'Default', font: '"Times New Roman", Times, serif', accent: '#111111', layout: single },
  { id: 'harvard', group: 'academic', name: 'Harvard', description: 'Garamond type, small-caps name and crimson rules.', tag: 'Ivy League', font: 'Garamond, "EB Garamond", "Times New Roman", serif', accent: '#8b1c2c', layout: single },
  { id: 'oxford', group: 'academic', name: 'Oxford', description: 'Palatino type with navy small-caps headings and hairline rules.', tag: 'UK', font: 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif', accent: '#1f3a5f', layout: single },
  { id: 'latex', group: 'academic', name: 'LaTeX Article', description: 'Computer Modern feel, bold headings with a single underline.', tag: 'Overleaf', font: '"Latin Modern Roman", "CMU Serif", "Computer Modern", Georgia, serif', accent: '#111111', layout: single },
  { id: 'moderncv', group: 'academic', name: 'ModernCV', description: 'Left-aligned sans-serif with a blue accent bar on each heading.', tag: 'Modern', font: '"Helvetica Neue", Helvetica, Arial, sans-serif', accent: '#2563a8', layout: single },
  { id: 'europass', group: 'academic', name: 'Europass', description: 'European format with shaded section bands and a left header.', tag: 'EU', font: 'Arial, "Helvetica Neue", Helvetica, sans-serif', accent: '#0e4c92', layout: single },
  { id: 'research', group: 'academic', name: 'Research Scholar', description: 'Cambria type, green accents and double-ruled headings.', tag: 'Research', font: 'Cambria, Georgia, "Times New Roman", serif', accent: '#2c6e49', layout: single },
  { id: 'executive', group: 'academic', name: 'Faculty Executive', description: 'Dark header band for senior lecturer and leadership roles.', tag: 'Senior', font: 'Georgia, Cambria, "Times New Roman", serif', accent: '#1e293b', layout: single },
  { id: 'minimal', group: 'academic', name: 'Minimal', description: 'Lots of white space, letter-spaced headings and no rules.', tag: 'Clean', font: '"Helvetica Neue", Helvetica, Arial, sans-serif', accent: '#4b5563', layout: single },
  { id: 'elegant', group: 'academic', name: 'Elegant Serif', description: 'Book Antiqua with gold centred headings framed by lines.', tag: 'Humanities', font: '"Book Antiqua", Palatino, "Palatino Linotype", Georgia, serif', accent: '#8a6d1f', layout: single },
]

export const DEFAULT_TEMPLATE_ID = 'classic'

export function getResumeTemplate(id) {
  return RESUME_TEMPLATES.find((template) => template.id === id)
    || RESUME_TEMPLATES.find((template) => template.id === DEFAULT_TEMPLATE_ID)
}
