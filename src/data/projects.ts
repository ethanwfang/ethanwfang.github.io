export interface Project {
  title: string;
  blurb: string;
  blurbHtml?: string;
  href?: string;
  year: string;
  blogPost?: string;
  demoVideo?: string;
}

export const projects: Project[] = [
  {
    title: 'Vantura',
    year: '2026',
    blurb:
      'Personalized morning briefings delivered over iMessage.',
    href: 'https://vantura.ai',
    demoVideo: 'https://www.youtube.com/watch?v=65I2Y5r55YQ',
  },
  {
    title: 'iLiterate',
    year: '2026',
    blurb:
      "As a second generation immigrant, I speak my native language (Mandarin) but struggle to read fluently. I built iLiterate as an easy way for other second gen immigrants to develop their reading skills.",
    href: 'https://iliterate.org',
    demoVideo: 'https://www.youtube.com/watch?v=vsknqVU_fII',
  },
  {
    title: 'XRDimage',
    year: '2023',
    blurb:
      'Python package that identifies alpha and beta rings in noisy X-ray diffraction images so researchers can run downstream analysis. Published to PyPI.',
    href: 'https://pypi.org/project/XRDimage/',
  },
];
