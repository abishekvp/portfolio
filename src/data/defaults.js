// Default copy and configuration for sections.
import heroImage from '../assets/img/abi.jpg';

export const hero = {
  badge: '// SOFTWARE ENGINEER · PRODUCT BUILDER · MENTOR',
  nameFirst: 'Abishek',
  nameAccent: '',
  tagline: 'I build web products and automate the work that slows teams down.',
  description:
    'I help founders launch their first product and teams improve the software they already use. From customer portals to secure sign-in and API integrations, I can help you decide what to build and take it live.',
  highlights: [
    { icon: '🛡️', value: 'Identity & PAM', label: 'Password self-service, JIT access APIs, directory sync' },
    { icon: '⚙️', value: 'DevOps Secrets Plugins', label: 'Terraform · Puppet · Chef · Jenkins · Ansible' },
    { icon: '🚀', value: 'Products', label: 'Portfolio Manager · Family Finance' },
  ],
  primaryCta: { label: 'Discuss a project', href: '#contact' },
  secondaryCta: { label: 'Explore my work', href: '#projects' },
  terminalLabel: 'Launch Terminal CLI',
  portrait: heroImage,
  portraitTag: 'Software Engineer · Backend & Security',
  floatingBadges: [
    { icon: '🛡️', title: 'Identity & PAM', text: 'SSPR · JIT Access · Entra Delta Sync' },
    { icon: '⚙️', title: '3,900+ Downloads', text: 'Terraform · Puppet · Chef Plugins' },
  ],
};

/** Stat strip under the About bio (replaces FOCUS / SHIPPING SINCE / BASE) */
export const aboutFacts = [
  { label: 'EXPERIENCE', value: '2.5+ yrs full-time · Securden' },
  { label: 'EDUCATION', value: 'B.E. CSE · RIT · 2024' },
  { label: 'PLUGIN DOWNLOADS', value: '3,900+' },
  { label: 'BASE', value: 'Chennai · Open to relocation' },
];

export const testimonials = {
  badge: '// ENDORSEMENTS',
  sectionTitle: 'What People <span class="gradient-text">Say</span>',
  sectionSubtitle: 'Colleagues and collaborators.',
  items: [],
  visible: false,
};
