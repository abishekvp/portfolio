<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'menu-open': menuOpen }">
    <div class="header-inner container">
      <a href="#home" class="wordmark" aria-label="Abishek — back to top" @click="closeMenu">
        <span class="monogram" aria-hidden="true">A</span>
        <span class="wordmark-text">
          <span class="wordmark-name">{{ brandFirst }}</span>
          <span class="wordmark-role">Backend &amp; Security</span>
        </span>
      </a>

      <nav class="primary-nav" aria-label="Primary">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ 'is-active': activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'location' : undefined"
        >
          <span class="nav-index" aria-hidden="true">{{ item.index }}</span>
          <span>{{ item.label }}</span>
        </a>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="icon-btn"
          aria-label="Open terminal"
          title="Open terminal (Ctrl + `)"
          @click="$emit('toggle-terminal')"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 6h16v12H4z"></path>
            <path d="M8 10l2.5 2L8 14M13 14h4"></path>
          </svg>
        </button>

        <button
          type="button"
          class="icon-btn"
          :aria-label="mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="mode === 'dark' ? 'Light mode' : 'Dark mode'"
          @click="switchMode"
        >
          <svg v-if="mode === 'dark'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2"></circle>
            <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"></path>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.5 14.3A8.6 8.6 0 1 1 9.7 3.5a6.9 6.9 0 0 0 10.8 10.8z"></path>
          </svg>
        </button>

        <a :href="emailHref" class="btn btn-line btn-sm header-cta">Email me</a>

        <button
          type="button"
          class="menu-btn"
          :class="{ 'is-open': menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <span class="menu-line"></span>
          <span class="menu-line"></span>
        </button>
      </div>
    </div>

    <transition name="menu">
      <div
        v-if="menuOpen"
        id="mobile-menu"
        ref="menuPanel"
        class="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div class="mobile-menu-inner container">
          <p class="mobile-menu-label mono">Index</p>

          <nav class="mobile-nav" aria-label="Sections">
            <a
              v-for="(item, i) in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              class="mobile-link"
              :style="{ animationDelay: `${60 + i * 45}ms` }"
              @click="closeMenu"
            >
              <span class="mobile-index mono">{{ item.index }}</span>
              <span class="mobile-label">{{ item.label }}</span>
              <span class="mobile-arrow" aria-hidden="true">↗</span>
            </a>
          </nav>

          <div class="mobile-menu-foot">
            <a :href="emailHref" class="btn btn-solid">Email me</a>
            <div class="mobile-socials mono">
              <a href="https://github.com/abishekvp" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/abishek-v-p/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script>
import { profile } from '../data/content';
import { applyMode, getCurrentMode, getStoredMode } from '../utils/mode';

const NAV_ITEMS = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'projects', label: 'Work', index: '03' },
  { id: 'talks', label: 'Community', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export default {
  name: 'SiteHeader',
  emits: ['toggle-terminal'],
  data() {
    return {
      navItems: NAV_ITEMS,
      activeSection: '',
      scrolled: false,
      menuOpen: false,
      mode: 'light',
      observer: null,
      previousBodyOverflow: '',
    };
  },
  computed: {
    brandFirst() {
      return profile.firstName;
    },
    emailHref() {
      return `mailto:${profile.email}`;
    },
  },
  mounted() {
    this.mode = getStoredMode() || getCurrentMode();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.onKeydown);
    window.addEventListener('resize', this.onResize);
    this.onScroll();
    this.$nextTick(this.initScrollSpy);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKeydown);
    window.removeEventListener('resize', this.onResize);
    if (this.observer) this.observer.disconnect();
    document.body.style.overflow = this.previousBodyOverflow;
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 6;
    },
    switchMode() {
      this.mode = applyMode(this.mode === 'dark' ? 'light' : 'dark');
    },
    toggleMenu() {
      this.menuOpen ? this.closeMenu() : this.openMenu();
    },
    openMenu() {
      this.menuOpen = true;
      this.previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => {
        const first = this.$refs.menuPanel?.querySelector('a');
        if (first) first.focus();
      });
    },
    closeMenu() {
      if (!this.menuOpen) return;
      this.menuOpen = false;
      document.body.style.overflow = this.previousBodyOverflow;
    },
    onResize() {
      if (this.menuOpen && window.innerWidth > 1080) this.closeMenu();
    },
    onKeydown(event) {
      if (!this.menuOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        this.closeMenu();
        return;
      }
      if (event.key !== 'Tab' || !this.$refs.menuPanel) return;
      const focusables = Array.from(
        this.$el.querySelectorAll('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !this.$el.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !this.$el.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    },
    initScrollSpy() {
      const sections = this.navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);
      if (!sections.length || !('IntersectionObserver' in window)) return;

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) this.activeSection = entry.target.id;
          });
        },
        { rootMargin: '-38% 0px -56% 0px', threshold: 0 }
      );
      sections.forEach((section) => this.observer.observe(section));
    },
  },
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(14px) saturate(1.1);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-base), background-color var(--transition-base);
}

.site-header.is-scrolled {
  border-bottom-color: var(--line);
  background: color-mix(in srgb, var(--bg) 94%, transparent);
}

.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* ------------------------------------------------------------- Wordmark -- */

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  flex-shrink: 0;
}

.monogram {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--ink);
  border-radius: var(--radius-xs);
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--ink);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.wordmark:hover .monogram {
  background: var(--ink);
  color: var(--bg);
}

.wordmark-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.wordmark-name {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.wordmark-role {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ----------------------------------------------------------------- Nav --- */

.primary-nav {
  display: flex;
  align-items: center;
  gap: clamp(0.4rem, 1.6vw, 1.4rem);
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  padding: 0.4rem 0.15rem;
  font-size: 0.83rem;
  font-weight: 500;
  color: var(--ink-2);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.nav-index {
  font-family: var(--font-mono);
  font-size: 0.54rem;
  color: var(--muted);
  letter-spacing: 0.06em;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition-base);
}

.nav-link:hover {
  color: var(--ink);
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

.nav-link.is-active {
  color: var(--ink);
}

.nav-link.is-active .nav-index {
  color: var(--accent);
}

/* ------------------------------------------------------------- Actions --- */

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
}

.icon-btn {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  color: var(--ink-2);
  cursor: pointer;
  transition: color var(--transition-fast), border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.icon-btn:hover {
  color: var(--ink);
  border-color: var(--line-2);
  background: var(--bg-2);
}

.header-cta {
  padding-block: 0.62rem;
}

.menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 38px;
  height: 38px;
  padding: 0 9px;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  cursor: pointer;
}

.menu-line {
  display: block;
  width: 100%;
  height: 1.5px;
  background: var(--ink);
  transition: transform var(--transition-base), opacity var(--transition-fast);
}

.menu-btn.is-open .menu-line:first-child {
  transform: translateY(3.25px) rotate(45deg);
}

.menu-btn.is-open .menu-line:last-child {
  transform: translateY(-3.25px) rotate(-45deg);
}

/* ----------------------------------------------------------- Mobile menu -- */

.mobile-menu {
  position: fixed;
  inset: var(--header-h) 0 0;
  z-index: 99;
  background: var(--bg);
  border-top: 1px solid var(--line);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.mobile-menu-inner {
  padding-block: 2rem 2.5rem;
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.mobile-menu-label {
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--line);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  margin-top: 0.5rem;
}

.mobile-link {
  display: grid;
  grid-template-columns: 2.5rem 1fr auto;
  align-items: baseline;
  gap: 0.75rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--ink);
  animation: menuItem 0.5s var(--ease) both;
}

.mobile-index {
  font-size: 0.62rem;
  color: var(--muted);
}

.mobile-label {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 8vw, 2.2rem);
  line-height: 1;
  letter-spacing: -0.02em;
}

.mobile-arrow {
  font-size: 0.95rem;
  color: var(--muted);
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.mobile-link:hover .mobile-arrow {
  transform: translate(2px, -2px);
  color: var(--accent);
}

@keyframes menuItem {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-menu-foot {
  margin-top: auto;
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.mobile-socials {
  display: flex;
  gap: 1.5rem;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.mobile-socials a {
  color: var(--muted);
  text-decoration: none;
}

.mobile-socials a:hover {
  color: var(--accent);
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.24s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 1080px) {
  .primary-nav {
    display: none;
  }

  .menu-btn {
    display: flex;
  }
}

@media (max-width: 560px) {
  .header-cta {
    display: none;
  }

  .wordmark-role {
    display: none;
  }
}
</style>
