<template>
  <section id="home" class="hero">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-main">
          <p class="hero-eyebrow fade-up">
            <span class="dot-live" aria-hidden="true"></span>
            <span class="mono">{{ hero.badge }}</span>
            <span class="hero-loc mono">{{ hero.eyebrowLocation }}</span>
          </p>

          <h1 class="hero-name fade-up" style="animation-delay: 70ms">
            {{ profile.firstName }}
          </h1>

          <p class="hero-lead fade-up" style="animation-delay: 140ms">
            {{ hero.tagline }}
          </p>

          <p class="hero-desc fade-up" style="animation-delay: 210ms">
            {{ hero.description }}
          </p>

          <div class="hero-actions fade-up" style="animation-delay: 280ms">
            <a :href="hero.primaryCta.href" class="btn btn-solid">
              <span>{{ hero.primaryCta.label }}</span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
            </a>
            <a :href="hero.secondaryCta.href" class="btn btn-line">{{ hero.secondaryCta.label }}</a>
            <a href="#terminal-section" class="hero-terminal mono">
              <span aria-hidden="true">&gt;_</span> {{ hero.terminalLabel }}
            </a>
          </div>
        </div>

        <figure class="hero-portrait fade-in" style="animation-delay: 180ms">
          <div class="portrait-frame">
            <img
              :src="hero.portrait"
              :alt="hero.portraitAlt"
              width="800"
              height="1000"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <figcaption class="portrait-caption mono">
            <span>Fig. 01 — {{ hero.portraitTag }}</span>
            <span>Chennai · IN</span>
          </figcaption>
        </figure>
      </div>

      <div class="hero-facts fade-up" style="animation-delay: 360ms">
        <div v-for="(item, i) in hero.facts" :key="item.value" class="fact">
          <span class="fact-index mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="fact-body">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { hero, profile } from '../data/content';

export default {
  name: 'HeroSection',
  data() {
    return { hero, profile };
  },
};
</script>

<style scoped>
.hero {
  padding-block: clamp(3rem, 6.5vw, 5.5rem) clamp(3rem, 6vw, 4.5rem);
  min-height: calc(100svh - var(--header-h));
  display: flex;
  align-items: center;
}

/* Reduce hero container width for a more focused center look */
.hero .container {
  max-width: 75%;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: clamp(2rem, 5.5vw, 5rem);
  align-items: center;
}

.hero-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

/* -------------------------------------------------------------- Eyebrow -- */

.hero-eyebrow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.7rem;
  font-size: 0.64rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-2);
  margin-bottom: clamp(1.5rem, 3vw, 2.4rem);
}

.hero-eyebrow .mono {
  color: var(--ink-2);
}

.hero-loc {
  color: var(--muted);
  padding-left: 0.7rem;
  border-left: 1px solid var(--line-2);
}

/* ----------------------------------------------------------------- Name -- */

.hero-name {
  font-size: clamp(3.5rem, 8.4vw, 7rem);
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: -0.045em;
  color: var(--ink);
  margin-bottom: clamp(1.25rem, 2.4vw, 1.75rem);
}

.hero-name em {
  color: var(--accent);
  font-style: italic;
  font-weight: 300;
}

.hero-lead {
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.3vw, 1.8rem);
  font-weight: 300;
  line-height: 1.38;
  letter-spacing: -0.015em;
  color: var(--ink);
  max-width: 30ch;
  margin-bottom: 1.1rem;
}

.hero-desc {
  font-size: 0.98rem;
  line-height: 1.75;
  color: var(--muted);
  max-width: 54ch;
  margin-bottom: clamp(1.75rem, 3vw, 2.4rem);
}

/* -------------------------------------------------------------- Actions -- */

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.85rem 1.25rem;
}

.hero-terminal {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  color: var(--muted);
  text-decoration: none;
  border-bottom: 1px dashed var(--line-2);
  padding-bottom: 0.25rem;
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.hero-terminal span {
  color: var(--accent);
}

.hero-terminal:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* -------------------------------------------------------------- Portrait -- */

.hero-portrait {
  margin: 0;
  width: 100%;
  max-width: 400px;
  justify-self: end;
}

.portrait-frame {
  position: relative;
  padding: 0;
}

.portrait-frame::before {
  content: "";
  position: absolute;
  inset: 16px -16px -16px 16px;
  border: 1px solid var(--line-2);
  border-radius: var(--radius-xs);
  z-index: 0;
  transition: transform var(--transition-slow), border-color var(--transition-base);
}

.hero-portrait:hover .portrait-frame::before {
  transform: translate(6px, 6px);
  border-color: var(--accent);
}

.portrait-frame img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: top center;
  border: 1px solid var(--line);
  border-radius: var(--radius-xs);
  background: var(--bg-3);
  filter: saturate(0.92) contrast(1.02);
  transition: filter var(--transition-slow), transform var(--transition-slow);
}

.hero-portrait:hover .portrait-frame img {
  filter: saturate(1) contrast(1.03);
}

.portrait-caption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.75rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--line);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ----------------------------------------------------------------- Facts -- */

.hero-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: clamp(3rem, 6vw, 5rem);
  border-top: 1px solid var(--line);
}

.fact {
  display: flex;
  gap: 1rem;
  padding: 1.5rem 1.5rem 0 0;
  border-right: 1px solid var(--line);
}

.fact:last-child {
  border-right: 0;
  padding-right: 0;
}

.fact + .fact {
  padding-left: 1.5rem;
}

.fact-index {
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  color: var(--accent);
  padding-top: 0.25rem;
}

.fact-body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.fact-body strong {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.fact-body span {
  font-size: 0.78rem;
  line-height: 1.55;
  color: var(--muted);
}

/* ------------------------------------------------------------ Responsive -- */

@media (max-width: 1024px) {
  .hero {
    min-height: auto;
    padding-block: clamp(2.5rem, 6vw, 4rem);
  }

  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(2.5rem, 6vw, 3.5rem);
  }

  .hero-portrait {
    justify-self: start;
    max-width: 360px;
  }
}

@media (max-width: 720px) {
  .hero-facts {
    grid-template-columns: 1fr;
  }

  .fact,
  .fact + .fact {
    padding: 1.1rem 0;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .fact:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .hero-lead {
    max-width: 34ch;
  }
}

@media (max-width: 520px) {
  .hero-actions {
    align-items: stretch;
    flex-direction: column;
    width: 100%;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .hero-terminal {
    align-self: flex-start;
  }

  .portrait-caption {
    flex-direction: column;
    gap: 0.25rem;
  }

  .hero-portrait {
    max-width: 100%;
  }
}
</style>
