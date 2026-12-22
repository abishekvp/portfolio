<template>
  <div class="app">
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <SiteHeader @toggle-terminal="toggleTerminalModal" />

    <main id="main-content" class="main-content" tabindex="-1">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <EventsSection />
      <EducationSection />
      <ContactSection />
      <TerminalSection />
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <a href="#home" class="footer-name">{{ profile.name }}</a>
            <p class="footer-role mono">{{ profile.role }} · {{ profile.discipline }}</p>
            <p class="footer-loc mono">{{ profile.location }}</p>
          </div>

          <nav class="footer-nav" aria-label="Footer">
            <a v-for="item in footerNav" :key="item.id" :href="`#${item.id}`" class="footer-link">
              <span class="mono">{{ item.index }}</span>
              {{ item.label }}
            </a>
          </nav>

          <div class="footer-connect">
            <a :href="`mailto:${profile.email}`" class="footer-link footer-email">{{ profile.email }}</a>
            <div class="footer-socials">
              <a :href="profile.links.github" target="_blank" rel="noopener noreferrer" class="link-arrow">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a :href="profile.links.linkedin" target="_blank" rel="noopener noreferrer" class="link-arrow">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="mono">© {{ year }} {{ profile.name }}</p>
          <p class="mono">{{ site.footerNote }}</p>
          <a href="#home" class="mono footer-top-link">Back to top ↑</a>
        </div>
      </div>
    </footer>

    <!-- Terminal modal -->
    <div
      v-if="isTerminalModalOpen"
      class="terminal-modal-overlay"
      @click.self="closeTerminalModal"
    >
      <div
        ref="terminalModal"
        class="terminal-modal-wrapper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="terminal-modal-title"
      >
        <h2 id="terminal-modal-title" class="sr-only">Interactive developer terminal</h2>
        <div class="modal-control-bar">
          <span class="hint-text mono">Press Esc or click outside to dismiss</span>
          <button
            ref="terminalCloseBtn"
            type="button"
            class="modal-close"
            aria-label="Close terminal"
            @click="closeTerminalModal"
          >
            &times;
          </button>
        </div>
        <InteractiveTerminal :is-modal="true" @close="closeTerminalModal" />
      </div>
    </div>
  </div>
</template>

<script>
import SiteHeader from './components/SiteHeader.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import EventsSection from './components/EventsSection.vue';
import EducationSection from './components/EducationSection.vue';
import ContactSection from './components/ContactSection.vue';
import TerminalSection from './components/TerminalSection.vue';
import InteractiveTerminal from './components/InteractiveTerminal.vue';
import { profile, site } from './data/content';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const FOOTER_NAV = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'projects', label: 'Work', index: '03' },
  { id: 'talks', label: 'Community', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export default {
  name: 'App',
  components: {
    SiteHeader,
    HeroSection,
    AboutSection,
    ExperienceSection,
    ProjectsSection,
    EventsSection,
    EducationSection,
    ContactSection,
    TerminalSection,
    InteractiveTerminal,
  },
  data() {
    return {
      profile,
      site,
      footerNav: FOOTER_NAV,
      year: new Date().getFullYear(),
      isTerminalModalOpen: false,
      lastFocusedEl: null,
      previousBodyOverflow: '',
    };
  },
  watch: {
    isTerminalModalOpen(open) {
      if (open) {
        this.lastFocusedEl = document.activeElement;
        this.previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        this.$nextTick(() => {
          this.$refs.terminalCloseBtn?.focus();
        });
      } else {
        document.body.style.overflow = this.previousBodyOverflow;
        this.restoreFocus();
      }
    },
  },
  mounted() {
    window.addEventListener('keydown', this.handleGlobalKeyDown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleGlobalKeyDown);
    document.body.style.overflow = this.previousBodyOverflow;
  },
  methods: {
    toggleTerminalModal() {
      this.isTerminalModalOpen = !this.isTerminalModalOpen;
    },
    closeTerminalModal() {
      this.isTerminalModalOpen = false;
    },
    restoreFocus() {
      const target = this.lastFocusedEl;
      this.lastFocusedEl = null;
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        this.$nextTick(() => target.focus());
      }
    },
    trapFocus(e) {
      if (e.key !== 'Tab' || !this.isTerminalModalOpen || !this.$refs.terminalModal) return;
      const focusables = Array.from(
        this.$refs.terminalModal.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || !this.$refs.terminalModal.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !this.$refs.terminalModal.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    },
    handleGlobalKeyDown(e) {
      if (this.isTerminalModalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.closeTerminalModal();
          return;
        }
        this.trapFocus(e);
      }
      if (e.ctrlKey && (e.key === '`' || e.key === '~') && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        this.toggleTerminalModal();
      }
    },
  },
};
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
}

.main-content {
  flex: 1;
}

.main-content:focus {
  outline: none;
}

.main-content:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -4px;
}

/* --------------------------------------------------------------- Footer -- */

.site-footer {
  border-top: 1px solid var(--line);
  background: var(--bg);
  padding-block: clamp(2.5rem, 5vw, 3.5rem) 1.5rem;
}

.footer-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 4vw, 3rem);
  padding-bottom: clamp(2rem, 4vw, 3rem);
  border-bottom: 1px solid var(--line);
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.footer-name {
  font-family: var(--font-display);
  font-size: 1.5rem;
  letter-spacing: -0.02em;
  color: var(--ink);
  text-decoration: none;
  width: fit-content;
}

.footer-name:hover {
  color: var(--accent);
}

.footer-role,
.footer-loc {
  font-size: 0.6rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.footer-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  gap: 0.55rem 2rem;
  align-content: start;
}

.footer-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--ink-2);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-link .mono {
  font-size: 0.56rem;
  color: var(--muted);
}

.footer-link:hover {
  color: var(--accent);
}

.footer-connect {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}

.footer-email {
  font-family: var(--font-display);
  font-size: 1.05rem;
  color: var(--ink);
  border-bottom: 1px solid var(--line-2);
  padding-bottom: 0.15rem;
}

.footer-socials {
  display: flex;
  gap: 1.25rem;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  padding-top: 1.25rem;
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.footer-top-link {
  color: var(--ink-2);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-top-link:hover {
  color: var(--accent);
}

/* -------------------------------------------------------- Terminal modal -- */

.terminal-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 2500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(10, 9, 7, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.terminal-modal-wrapper {
  width: 100%;
  max-width: 960px;
  animation: modalPop 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-control-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0 0.25rem;
}

.hint-text {
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(239, 233, 219, 0.72);
}

.modal-close {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  background: transparent;
  border: 1px solid rgba(239, 233, 219, 0.3);
  border-radius: var(--radius-xs);
  color: #efe9db;
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.modal-close:hover {
  background: rgba(239, 233, 219, 0.1);
  border-color: rgba(239, 233, 219, 0.55);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 820px) {
  .footer-top {
    grid-template-columns: 1fr 1fr;
  }

  .footer-connect {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
  }
}

@media (max-width: 560px) {
  .footer-top {
    grid-template-columns: 1fr;
  }

  .footer-connect {
    flex-direction: column;
    align-items: flex-start;
  }

  .terminal-modal-overlay {
    align-items: flex-start;
    padding: 0.75rem;
    padding-top: 4.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-modal-wrapper {
    animation: none;
  }
}
</style>
